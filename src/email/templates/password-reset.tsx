import React from 'react';
import { Text, render } from 'jsx-email';
import { EmailLayout } from '../layout';
import type { GetSubject, GetTemplate, GetTemplateProps } from 'keycloakify-emails';
import { createVariablesHelper } from 'keycloakify-emails/variables';

void React;

interface TemplateProps extends Omit<GetTemplateProps, 'plainText'> {}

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

export const templateName = 'Password Reset';

const { exp } = createVariablesHelper('password-reset.ftl');

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout
        preview={`We received a request to reset the password for your ${exp('realmName')} account`}
        locale={locale}
            resourcesUrl={exp('url.resourcesUrl')}
    >
        <Text style={paragraph}>
            <p>Hi {exp("user.firstName")},</p>
            <p>
                We received a request to reset the password for your {exp('realmName')} account. You can reset your
                password by clicking the link below:
            </p>
            <p style={{ textAlign: 'center' }}>
                <a href={exp('link')} style={button}>Reset your password</a>
            </p>
            <p>This link will expire within {exp('linkExpirationFormatter(linkExpiration)')}.</p>
            <p>
                If you don&apos;t want to reset your password, just ignore this message and
                nothing will be changed.
            </p>
        </Text>
    </EmailLayout>
);
export const getTemplate: GetTemplate = async (props) => {
    return await render(<Template {...props} />, { plainText: props.plainText });
};

export const getSubject: GetSubject = async (_props) => {
    return 'Reset password';
};
