/**
 * NOTE: Custom page for keycloak-2fa-email-authenticator (email-verification-with-code-form.ftl).
 */

/* eslint-disable */

import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useI18n } from '@/login/i18n';
import { useKcContext } from '@/login/KcContext';
import { kcSanitize } from 'keycloakify/lib/kcSanitize';
import { useState } from 'react';
import { assert } from 'tsafe/assert';
import { Template } from '../../components/Template';

export function Page() {
    const { kcContext } = useKcContext();

    assert(kcContext.pageId === 'email-verification-with-code-form.ftl');

    const { msg, msgStr } = useI18n();

    const [isSubmitting, setIsSubmitting] = useState(false);
    return (
        <Template
            displayMessage={!kcContext.messagesPerField.existsError('emailCode')}
            headerNode={msg('doLogIn')}
        >
            <form
                id="kc-otp-login-form"
                className="space-y-6"
                action={kcContext.url.loginAction}
                onSubmit={() => {
                    setIsSubmitting(true);
                    return true;
                }}
                method="post"
            >
                <Field>
                    <div className="flex items-center justify-between gap-2">
                        <FieldLabel htmlFor="emailCode" className="mb-0">
                            {msg('emailOtpForm')}
                        </FieldLabel>
                        <Button
                            name="resend"
                            type="submit"
                            variant="link"
                            size="sm"
                            disabled={kcContext.maxAttemptsReached || isSubmitting}
                            onClick={() => {
                                (document.getElementById('action') as HTMLInputElement).value = 'resend';
                            }}
                        >
                            {msgStr('resendCode')}
                        </Button>
                    </div>
                    <Input
                        id="emailCode"
                        name="emailCode"
                        type="text"
                        autoComplete="off"
                        autoFocus
                        disabled={kcContext.maxAttemptsReached}
                        aria-invalid={kcContext.messagesPerField.existsError('emailCode')}
                    />
                    {kcContext.messagesPerField.existsError('emailCode') && (
                        <FieldError id="input-error-otp-code">
                            <span
                                dangerouslySetInnerHTML={{
                                    __html: kcSanitize(
                                        kcContext.messagesPerField.get('emailCode'),
                                    ),
                                }}
                            />
                        </FieldError>
                    )}
                    <input type="hidden" id="action" name="action" />
                </Field>

                <div className="flex gap-3">
                    <Button
                        className="flex-1"
                        name="cancel"
                        type="submit"
                        variant="outline"
                        disabled={isSubmitting}
                        onClick={() => {
                            (document.getElementById('action') as HTMLInputElement).value = 'cancel';
                        }}
                    >
                        {msgStr('doCancel')}
                    </Button>
                    <Button
                        className="flex-1"
                        name="login"
                        id="kc-login"
                        type="submit"
                        disabled={isSubmitting || kcContext.maxAttemptsReached}
                    >
                        {msgStr('doLogIn')}
                    </Button>
                </div>
            </form>
        </Template>
    );
}
