import { SOCIAL } from '../consts';
import type { IconName } from '../components/Icon.astro';

export type SocialLink = { href: string; label: string; icon: IconName };

/** Social links that have a value in SOCIAL, in display order. */
export function socialLinks(): SocialLink[] {
	const links: (SocialLink | null)[] = [
		SOCIAL.linkedin ? { href: SOCIAL.linkedin, label: 'LinkedIn', icon: 'linkedin' } : null,
		SOCIAL.x ? { href: SOCIAL.x, label: 'X', icon: 'x' } : null,
		SOCIAL.github ? { href: SOCIAL.github, label: 'GitHub', icon: 'github' } : null,
		SOCIAL.email ? { href: `mailto:${SOCIAL.email}`, label: 'Email', icon: 'mail' } : null,
	];
	return links.filter((l): l is SocialLink => l !== null);
}
