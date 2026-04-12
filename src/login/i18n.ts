/**
 * This file has been claimed for ownership from @oussemasahbeni/keycloakify-login-shadcn version 250004.0.17.
 * To relinquish ownership and restore this file to its original content, run the following command:
 *
 * $ npx keycloakify own --path "login/i18n.ts" --revert
 */

import { i18nBuilder } from '@keycloakify/login-ui/i18n';
import type { ThemeName } from '../kc.gen';

/** @see: https://docs.keycloakify.dev/features/i18n */
const { I18nProvider, useI18n } = i18nBuilder
    .withThemeName<ThemeName>()
    .withCustomTranslations({
        en: {
            welcomeMessage:
                'Welcome to Social Rivals! Please login to your account to continue.',
            loginAccountTitle: 'Login to your account',
            registerTitle: 'Register a new account',
            email: 'Email',
            rememberMe: 'Stay signed in on this device (Trusted)',
            noAccount: "Don't have an account?",
            doRegister: 'Sign up',
            'organization.selectTitle': 'Choose Your Organization',
            'organization.pickPlaceholder': 'Pick an organization to continue',
            'identity-provider-login-last-used': 'Last used',
            emailOtpForm: 'Enter the code sent to your email',
            resendCode: 'Resend code',
        }
    })
    .build();

export { I18nProvider, useI18n };
