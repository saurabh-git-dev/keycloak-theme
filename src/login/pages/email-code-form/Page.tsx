/**
 * NOTE: Custom page for the email OTP login step (keycloak-email-2fa, email-code-form.ftl).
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

    assert(kcContext.pageId === 'email-code-form.ftl');

    const { msg, msgStr } = useI18n();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const maxAttemptsReached = kcContext.maxAttemptsReached === true;

    // Resend/Cancel must NOT be submit buttons: pressing Enter in the code field submits the
    // form with its first submit button, which used to be "Resend code". That silently issued
    // a new code and discarded the one the user typed. Sign In is the only submit button; these
    // two submit a hidden field named "resend" / "cancel", which is what the authenticator
    // checks for.
    const submitWithAction = (action: 'resend' | 'cancel') => {
        const form = document.getElementById('kc-otp-login-form') as HTMLFormElement;
        const actionInput = document.getElementById('kc-otp-action') as HTMLInputElement;
        actionInput.name = action;
        actionInput.value = 'true';
        form.requestSubmit();
    };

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
                            {msg('emailOtpForm', String(kcContext.codeLength ?? 6))}
                            {kcContext.maskedEmail && (
                                <>
                                    {' '}
                                    <strong>{kcContext.maskedEmail}</strong>
                                </>
                            )}
                        </FieldLabel>
                        <Button
                            type="button"
                            variant="link"
                            size="sm"
                            disabled={isSubmitting}
                            onClick={() => submitWithAction('resend')}
                        >
                            {msgStr('resendCode')}
                        </Button>
                    </div>
                    <Input
                        id="emailCode"
                        name="emailCode"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        autoFocus
                        disabled={maxAttemptsReached}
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
                    {/* name is set by submitWithAction; nameless inputs are not submitted. */}
                    <input type="hidden" id="kc-otp-action" />
                </Field>

                <div className="flex gap-3">
                    <Button
                        className="flex-1"
                        type="button"
                        variant="outline"
                        disabled={isSubmitting}
                        onClick={() => submitWithAction('cancel')}
                    >
                        {msgStr('doCancel')}
                    </Button>
                    <Button
                        className="flex-1"
                        name="login"
                        id="kc-login"
                        type="submit"
                        disabled={isSubmitting || maxAttemptsReached}
                    >
                        {msgStr('doLogIn')}
                    </Button>
                </div>
            </form>
        </Template>
    );
}
