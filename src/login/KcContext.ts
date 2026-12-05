/**
 * WARNING: Before modifying this file, run the following command:
 *
 * $ npx keycloakify own --path "login/KcContext.ts"
 *
 * This file is provided by @oussemasahbeni/keycloakify-login-shadcn version 250004.0.17.
 * It was copied into your repository by the postinstall script: `keycloakify sync-extensions`.
 */

/* eslint-disable */

import { type ExtendKcContext, createUseKcContext } from '@keycloakify/login-ui/KcContext';
import type { KcEnvName, ThemeName } from '../kc.gen';

export type KcContextExtension = {
    themeName: ThemeName;
    properties: Record<KcEnvName, string> & {};
    // NOTE: Here you can declare more properties to extend the KcContext
    // See: https://docs.keycloakify.dev/faq-and-help/some-values-you-need-are-missing-from-in-kccontext
    client: {
        baseUrl?: string;
    };
    darkMode?: boolean;
};

export type KcContextExtensionPerPage = {
    // Email OTP step (keycloak-email-2fa). Attributes set by the authenticator.
    'email-code-form.ftl'?: {
        maxAttemptsReached?: boolean;
        codeLength?: number;
        resendAvailableInSeconds?: number;
        maskedEmail?: string;
    };
};

// Used by Keycloakify to generate extra FTL pages during build.
export const extraPageIds = {
    'email-code-form.ftl': true,
} as const;

export type KcContext = ExtendKcContext<KcContextExtension, KcContextExtensionPerPage>;

export const { useKcContext, KcContextProvider } = createUseKcContext<KcContext>();
