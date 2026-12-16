export const fields = [
	{ name: 'name', label: 'Name', max: 100, autocomplete: 'name', required: true },
	{ name: 'email', label: 'Email', type: 'email', max: 254, autocomplete: 'email', required: true },
	{ name: 'subject', label: 'Subject (optional)', max: 160 },
	{ name: 'message', label: 'Message', max: 5000, required: true }
];

const emailPattern = /^[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]+$/u;
const controlCharacter = /\p{Cc}/u;
export const honeypot = '_gotcha';

export function validateContact(values) {
	const data = {};
	const errors = {};

	for (const { name, label, max, required } of fields) {
		const value = values[name];
		if (typeof value !== 'string') {
			errors[name] = `Enter a valid ${name}.`;
			continue;
		}

		const text = value.trim();
		const invalidControls = controlCharacter.test(
			name === 'message' ? value.replace(/[\r\n\t]/g, '') : value
		);
		if (required && !text) errors[name] = `${label} is required.`;
		else if (value.length > max) errors[name] = `${name === 'subject' ? 'Subject' : label} must be ${max.toLocaleString('en-US')} characters or fewer.`;
		else if (invalidControls) errors[name] = `Remove unsupported characters from the ${name}.`;
		else if (name === 'email' && !emailPattern.test(text)) errors.email = 'Enter a valid email address.';
		else data[name] = text;
	}

	return { data, errors };
}
