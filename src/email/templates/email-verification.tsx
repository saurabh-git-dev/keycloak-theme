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

export const templateName = 'Email Verification';

const { exp } = createVariablesHelper('email-verification.ftl');

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout
        preview={`Your email verification link is ${"${link}"} to verify your email address`}
        locale={locale}
            resourcesUrl={exp('url.resourcesUrl')}
    >
        <Text style={paragraph}>
            <p>
                Hi {exp('user.firstName')},
            </p>
            <p>
                You are receiving this email because a request to verify your email address for your {exp('realmName')} account was received. You can verify your email address by clicking the link below:
            </p>
            <p style={{ textAlign: 'center' }}>
                <a href={exp('link')} style={button}>Verify email address</a>
            </p>
            <p>This link will expire within {exp('linkExpirationFormatter(linkExpiration)')}.</p>
            <p>If you didn&apos;t create this account, just ignore this message.</p>
        </Text>
    </EmailLayout>
);

export const getTemplate: GetTemplate = async (props) => {
    return await render(<Template {...props} />, { plainText: props.plainText });
};

export const getSubject: GetSubject = async (_props) => {
    return 'Verify email';
};
