import type { ThemeRegistration } from 'shiki';

/**
 * Vague (github.com/vague2k/vague.nvim) as a Shiki theme. Shiki doesn't bundle one, so the
 * TextMate scopes below follow the plugin's own syntax and treesitter groups: keywords in
 * `keyword`, calls in `func`, members in `builtin`, and so on.
 */
const c = {
	// Black, not Vague's #141415, to match the page (app.css).
	bg: '#000000',
	fg: '#cdcdcd',
	comment: '#606079',
	builtin: '#b4d4cf',
	func: '#c48282',
	string: '#e8b589',
	number: '#e0a363',
	property: '#c3c3d5',
	constant: '#aeaed1',
	parameter: '#bb9dbd',
	visual: '#333738',
	error: '#d8647e',
	warning: '#f3be7c',
	operator: '#90a0b5',
	keyword: '#6e94b2',
	type: '#9bb4bc',
	plus: '#7fa563'
};

export const vague: ThemeRegistration = {
	name: 'vague',
	type: 'dark',
	colors: {
		'editor.background': c.bg,
		'editor.foreground': c.fg,
		'editor.selectionBackground': c.visual
	},
	tokenColors: [
		{ settings: { foreground: c.fg } },
		{ scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.comment, fontStyle: 'italic' } },
		{ scope: ['string', 'punctuation.definition.string'], settings: { foreground: c.string, fontStyle: 'italic' } },
		{ scope: ['constant.character.escape', 'string.regexp'], settings: { foreground: c.keyword } },
		{ scope: ['constant.numeric', 'constant.language'], settings: { foreground: c.number } },
		{ scope: ['constant', 'variable.other.constant', 'variable.other.enummember'], settings: { foreground: c.constant } },
		{ scope: ['keyword', 'storage', 'storage.type', 'storage.modifier'], settings: { foreground: c.keyword } },
		{ scope: ['keyword.control.flow', 'keyword.control.return'], settings: { foreground: c.keyword, fontStyle: 'italic' } },
		{ scope: ['keyword.operator', 'punctuation.accessor'], settings: { foreground: c.operator } },
		{ scope: ['entity.name.function', 'support.function', 'meta.function-call.generic'], settings: { foreground: c.func } },
		{ scope: ['entity.name.type', 'entity.name.class', 'support.class', 'entity.other.inherited-class'], settings: { foreground: c.type } },
		{ scope: ['support.type', 'support.type.builtin', 'entity.name.type.primitive'], settings: { foreground: c.builtin } },
		{ scope: ['variable.parameter', 'meta.parameter'], settings: { foreground: c.parameter } },
		{ scope: ['variable.language', 'support.variable'], settings: { foreground: c.builtin } },
		{
			scope: ['variable.other.property', 'variable.other.object.property', 'meta.object-literal.key', 'support.type.property-name', 'entity.name.tag.yaml', 'support.type.property-name.toml'],
			settings: { foreground: c.property }
		},
		{ scope: ['entity.name.tag', 'meta.tag.sgml'], settings: { foreground: c.builtin } },
		{ scope: ['entity.other.attribute-name'], settings: { foreground: c.constant } },
		{ scope: ['punctuation.definition.tag'], settings: { foreground: c.fg } },
		{ scope: ['entity.name.namespace', 'entity.name.module'], settings: { foreground: c.constant } },
		{ scope: ['meta.decorator', 'entity.name.function.decorator', 'meta.attribute'], settings: { foreground: c.builtin } },
		{ scope: ['markup.heading', 'entity.name.section'], settings: { foreground: c.keyword, fontStyle: 'bold' } },
		{ scope: ['markup.bold'], settings: { fontStyle: 'bold' } },
		{ scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
		{ scope: ['markup.underline.link', 'string.other.link'], settings: { foreground: c.func } },
		{ scope: ['markup.inline.raw', 'markup.raw'], settings: { foreground: c.constant } },
		{ scope: ['markup.inserted', 'punctuation.definition.inserted'], settings: { foreground: c.plus } },
		{ scope: ['markup.deleted', 'punctuation.definition.deleted'], settings: { foreground: c.error } },
		{ scope: ['markup.changed', 'punctuation.definition.changed'], settings: { foreground: c.warning } },
		{ scope: ['invalid', 'invalid.illegal'], settings: { foreground: c.error } }
	]
};
