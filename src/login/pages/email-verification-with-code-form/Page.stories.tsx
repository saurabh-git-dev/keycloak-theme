/**
 * WARNING: Before modifying this file, run the following command:
 *
 * $ npx keycloakify own --path "login/pages/email-verification-with-code-form/Page.stories.tsx"
 */

/* eslint-disable */

import { createKcPageStory, type Meta, type StoryObj } from '../../mocks/KcPageStory';

const { KcPageStory } = createKcPageStory({ pageId: 'email-verification-with-code-form.ftl' });

const meta = {
    title: 'login/email-verification-with-code-form.ftl',
    component: KcPageStory,
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        kcContext: {
            maxAttemptsReached: false,
        },
    },
};

export const WithMultipleDevices: Story = {
    args: {
        kcContext: {
            maxAttemptsReached: false,
        },
    },
};

export const WithError: Story = {
    args: {
        kcContext: {
            maxAttemptsReached: false,
            messagesPerField: {
                existsError: (fieldName: string) => fieldName === 'emailCode',
                get: (fieldName: string) =>
                    fieldName === 'emailCode'
                        ? 'Invalid code, please try again.'
                        : '',
            },
        },
    },
};

export const MaxAttemptsReached: Story = {
    args: {
        kcContext: {
            maxAttemptsReached: true,
        },
    },
};
