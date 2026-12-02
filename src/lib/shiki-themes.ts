/**
 * Code highlighting themes built from the design system's syntax tokens
 * (--synKw, --synStr, --synNum, --synFn, --synCom). Shiki needs real colours,
 * so the hex values are repeated here; keep them in sync with src/styles/global.css.
 */

type Palette = { fg: string; bg: string; kw: string; str: string; num: string; fn: string; com: string };

function theme(name: string, type: 'light' | 'dark', p: Palette) {
	return {
		name,
		type,
		colors: { 'editor.background': p.bg, 'editor.foreground': p.fg },
		fg: p.fg,
		bg: p.bg,
		tokenColors: [
			{ settings: { foreground: p.fg } },
			{
				scope: ['comment', 'punctuation.definition.comment', 'string.comment'],
				settings: { foreground: p.com, fontStyle: 'italic' },
			},
			{
				scope: [
					'keyword',
					'storage',
					'storage.type',
					'storage.modifier',
					'keyword.control',
					'keyword.operator.new',
					'keyword.operator.expression',
					'keyword.operator.logical.python',
					'constant.language',
					'support.type.primitive',
				],
				settings: { foreground: p.kw },
			},
			{
				scope: ['string', 'string.quoted', 'string.template', 'punctuation.definition.string', 'constant.character'],
				settings: { foreground: p.str },
			},
			{ scope: ['constant.numeric', 'constant.other.number'], settings: { foreground: p.num } },
			{
				scope: ['entity.name.function', 'support.function', 'meta.function-call.generic', 'variable.function'],
				settings: { foreground: p.fn },
			},
			{ scope: ['entity.name.type', 'support.class', 'entity.name.class'], settings: { foreground: p.kw } },
		],
	};
}

export const lightTheme = theme('sebastian-light', 'light', {
	fg: '#1A1C25',
	bg: '#F1F2EE',
	kw: '#1F4FB0',
	str: '#2F6B3C',
	num: '#9A5517',
	fn: '#7A3FB0',
	com: '#62676F',
});

export const darkTheme = theme('sebastian-dark', 'dark', {
	fg: '#E4E6EE',
	bg: '#1A1D26',
	kw: '#8DB6FF',
	str: '#8CC28F',
	num: '#E3A566',
	fn: '#C9A6F2',
	com: '#8A91A0',
});
