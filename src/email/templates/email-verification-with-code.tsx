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

export const previewProps: TemplateProps = {
    locale: 'en',
    themeName: 'socialrivals-theme',
};

export const templateName = 'Email Code Verification';

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout preview={`Your otp code to verify your email address is ${"${code}"}`} locale={locale}>
        <Text style={paragraph}>
            <p>Hi {"${user.firstName}"},</p>
            <p>
                Your otp code to verify your email address is <strong>{"${code}"}</strong>.
            </p>
            <p>
                <strong>{"${code}"}</strong>
            </p>
            <p>Otp will expire within {"${linkExpirationFormatter(ttl)}"}.</p>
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
