import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	FORMSPREE_ENDPOINT: { schema: (value) => value?.trim() || undefined }
});
