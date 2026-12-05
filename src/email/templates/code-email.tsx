import React from 'react';
import { Text, render } from 'jsx-email';
import { EmailLayout } from '../layout';
import type { GetSubject, GetTemplate, GetTemplateProps } from 'keycloakify-emails';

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

// Sent by the email OTP login step (keycloak-email-2fa, template code-email.ftl).
// The plugin passes `ttl` in seconds.
export const templateName = 'Email Login Code';

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout
        preview={`Your otp code is ${"${code}"} to verify your email address`}
        locale={locale}
            resourcesUrl={"${url.resourcesUrl}"}
    >
        <Text style={paragraph}>
            <p>Hi {"${user.firstName}"},</p>
            <p>
                Your otp code to verify your email address is <strong>{"${code}"}</strong>.
            </p>
            <p style={{ textAlign: 'center' }}>
                <strong style={button}>{"${code}"}</strong>
            </p>
            <p>Otp is valid for {"${(ttl / 60)?floor}"} minutes.</p>
            <p>If you didn&apos;t request this, just ignore this message.</p>
        </Text>
    </EmailLayout>
);

export const getTemplate: GetTemplate = async (props) => {
    return await render(<Template {...props} />, { plainText: props.plainText });
};

export const getSubject: GetSubject = async (_props) => {
    return 'Verify your email address';
};
