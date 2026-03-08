import React from 'react';
import { render, Text } from 'jsx-email';
import { EmailLayout } from '../layout';
import { createVariablesHelper } from 'keycloakify-emails/variables';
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

export const templateName = 'Email Test';

const { exp } = createVariablesHelper('email-test.ftl');

export const Template = ({ locale }: TemplateProps) => (
    <EmailLayout
        preview={'This is a preview of the email test template'}
        locale={locale}
            resourcesUrl={exp('url.resourcesUrl')}
    >
        <Text style={paragraph}>This is a test message from {exp('realmName')}</Text>
    </EmailLayout>
);

export const getTemplate: GetTemplate = async (props) => {
    return await render(<Template {...props} />, { plainText: props.plainText });
};

export const getSubject: GetSubject = async (_props) => {
    return '[KEYCLOAK] - SMTP test message';
};
