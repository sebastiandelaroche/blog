/**
 * Small rehype plugin for the design system's post components. No dependencies.
 *
 * 1. Callouts. A blockquote whose first line is [!NOTE], [!WARNING] (or [!CAREFUL]) or [!KEY]
 *    becomes a tinted callout box. Optional custom label after the marker:
 *
 *      > [!KEY] Key idea
 *      > Standard deviation is the typical distance from the mean.
 *
 * 2. Tables are wrapped in <div class="tbl-wrap"> so wide tables scroll inside their frame.
 */

type Node = {
	type: string;
	tagName?: string;
	value?: string;
	properties?: Record<string, unknown>;
	children?: Node[];
};

const KINDS: Record<string, { cls: string; label: string }> = {
	NOTE: { cls: 'note', label: 'Note' },
	WARNING: { cls: 'warn', label: 'Careful' },
	CAREFUL: { cls: 'warn', label: 'Careful' },
	KEY: { cls: 'key', label: 'Key idea' },
};

const MARKER = /^\s*\[!(NOTE|WARNING|CAREFUL|KEY)\][ \t]*([^\n]*)\n?/i;

function el(tagName: string, className: string, children: Node[]): Node {
	return { type: 'element', tagName, properties: { className: [className] }, children };
}

function toCallout(node: Node): Node | undefined {
	const first = node.children?.find((c) => c.type === 'element');
	if (!first || first.tagName !== 'p') return;
	const text = first.children?.[0];
	if (!text || text.type !== 'text' || !text.value) return;
	const m = text.value.match(MARKER);
	if (!m) return;

	const kind = KINDS[m[1].toUpperCase()];
	const label = m[2].trim() || kind.label;
	text.value = text.value.slice(m[0].length);

	// Remove what is left of the marker line, then drop the paragraph if it is now empty
	const kids = first.children!;
	if (text.value === '') kids.shift();
	if (kids[0]?.type === 'element' && kids[0].tagName === 'br') kids.shift();
	const firstEmpty = kids.every((c) => c.type === 'text' && !c.value?.trim());
	const body = (node.children ?? []).filter(
		(c) => !(c === first && firstEmpty) && !(c.type === 'text' && !c.value?.trim()),
	);

	const box = el('div', 'callout', [
		{ type: 'element', tagName: 'p', properties: { className: ['lbl'] }, children: [{ type: 'text', value: label }] },
		...body,
	]);
	(box.properties!.className as string[]).push(kind.cls);
	box.properties!.role = 'note';
	return box;
}

function walk(node: Node) {
	if (!node.children) return;
	node.children = node.children.map((child) => {
		if (child.type === 'element' && child.tagName === 'blockquote') {
			const callout = toCallout(child);
			if (callout) {
				walk(callout);
				return callout;
			}
		}
		if (child.type === 'element' && child.tagName === 'table') {
			return el('div', 'tbl-wrap', [child]);
		}
		walk(child);
		return child;
	});
}

export default function rehypeProse() {
	return (tree: Node) => {
		walk(tree);
	};
}
