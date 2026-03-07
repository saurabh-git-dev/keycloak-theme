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

export const previewProps: TemplateProps = {
    locale: 'en',
    themeName: 'socialrivals-theme',
};

export const templateName = 'Email Verification';

const { exp } = createVariablesHelper('email-verification.ftl');

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout preview={`Here is a preview`} locale={locale}>
        <Text style={paragraph}>
            <p>
                Hi {exp('user.firstName')},
            </p>
            <p>
                You are receiving this email because a request to verify your email address for your {exp('realmName')} account was received. You can verify your email address by clicking the link below:
            </p>
            <p>
                <a href={exp('link')}>Verify email address</a>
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
