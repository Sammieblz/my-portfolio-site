const configuredUrl = import.meta.env.VITE_SITE_URL?.trim();
const productionUrl = new URL(configuredUrl || 'https://sndubuisi.vercel.app');

if (productionUrl.protocol !== 'https:' || productionUrl.href !== `${productionUrl.origin}/`) {
	throw new Error('VITE_SITE_URL must be an HTTPS origin, such as https://sndubuisi.vercel.app.');
}

export const siteOrigin = productionUrl.origin;

export function absoluteUrl(path) {
	return new URL(path, siteOrigin).href;
}

export function projectPath(id) {
	return `/work/${id}`;
}

export const homeTitle = 'Samuel Ndubuisi | Software Engineer in Greater Cleveland';
export const homeDescription =
	'Samuel Ndubuisi is a software engineer in Greater Cleveland. Explore his full-stack applications, AI tools, and computer vision projects.';
