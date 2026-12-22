/*
 * Stands in for the classic theme's client module lib/prism-include-languages, which loaded the code highlighter on every
 * page at start-up. It loads nothing: src/theme/CodeBlock registers the extra languages where code is shown. The swap is
 * made by src/plugins/prism-on-demand.ts.
 */
export {};
