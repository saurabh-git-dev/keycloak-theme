import React from 'react';
import { Text, render } from 'jsx-email';
import { EmailLayout } from '../layout';
import type { GetSubject, GetTemplate, GetTemplateProps } from 'keycloakify-emails';
import { createVariablesHelper } from 'keycloakify-emails/variables';

void React;

interface TemplateProps extends Omit<GetTemplateProps, 'plainText'> { }

const paragraph = {
    color: '#777',
    fontSize: '16px',
    lineHeight: '24px',
    textAlign: 'left' as const,
};

const button = {
    display: 'inline-block',
    backgroundColor: '#1D4ED8',
    color: '#FFFFFF',
    padding: '10px 20px',
    borderRadius: '4px',
    textDecoration: 'none',
}

export const previewProps: TemplateProps = {
    locale: 'en',
    themeName: 'socialrivals-theme',
};

export const templateName = 'Org Invite';

const { exp } = createVariablesHelper('org-invite.ftl');

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout
        preview={`You were invited to join the ${exp('organization.name')} organization`}
        locale={locale}
        resourcesPath={exp('url.resourcesPath')}
    >
        <Text style={paragraph}>
            <p>
                Hi, {exp('firstName')}
            </p>
            <p>
                You were invited to join the <strong>{exp('organization.name')}</strong> organization. Click the link
                below to join.{' '}
            </p>
            <p style={{ textAlign: 'center' }}>
                <a href={exp('link')} style={button}>Join the organization</a>
            </p>
            <p>This link will expire within {exp('linkExpirationFormatter(linkExpiration)')}.</p>
            <p>If you don&apos;t want to join the organization, just ignore this message.</p>
        </Text>
    </EmailLayout>
);

export const getTemplate: GetTemplate = async (props) => {
    return await render(<Template {...props} />, { plainText: props.plainText });
};

export const getSubject: GetSubject = async (_props) => {
    return 'Invitation to join the {0} organization';
};
