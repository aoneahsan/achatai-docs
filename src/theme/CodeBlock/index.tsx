import { Prism } from 'prism-react-renderer';
import prismIncludeLanguages from '@theme/prism-include-languages';

/*
 * The site's extra Prism languages (themeConfig.prism.additionalLanguages) are registered here, in the one component
 * that highlights code, so the highlighter arrives with the pages that show code and no others. The classic theme
 * registers them in a client module that every page loads at start-up; src/plugins/prism-on-demand.ts replaces that
 * module, and its build check fails if the highlighter returns to the start-up script.
 */
prismIncludeLanguages(Prism);

export { default } from '@theme-original/CodeBlock';
