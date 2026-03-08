import React from 'react';
import { Body, Container, Head, Html, Img, Preview, Section } from 'jsx-email';
import type { PropsWithChildren, ReactNode } from 'react';

void React;

const main = {
    backgroundColor: '#f6f9fc',
    fontFamily:
        '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
};

const container = {
    margin: '0 auto',
    marginBottom: '64px',
    padding: '20px 0 24px',
};

const box = {
    padding: '0 24px',
};

const footerBox = {
    backgroundColor: '#e9e9e9',
    fontSize: '14px',
    color: '#777',
    textAlign: 'center' as const,
    margin: '0 auto',
    padding: '20px 24px',
};

export const EmailLayout = ({
    locale,
    children,
    preview,
    resourcesPath,
}: PropsWithChildren<{ preview: ReactNode; locale: string; resourcesPath: string }>) => {
    return (
        <Html lang={locale}>
            <Head />
            <Preview>{preview}</Preview>
            <Body style={main}>
                <Container style={container}>
                    <Img
                        src={`${resourcesPath}/img/logo.png`}
                        alt="Social Rivals Logo"
                        width="75"
                        height="75"
                    />
                    <Section style={box}>{children}</Section>
                    <Section style={footerBox}>
                        <p>
                            &copy; {new Date().getFullYear()} Social Rivals. All rights reserved.
                        </p>
                        <a href="https://www.socialrivals.com">
                            www.socialrivals.com
                        </a>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
};
