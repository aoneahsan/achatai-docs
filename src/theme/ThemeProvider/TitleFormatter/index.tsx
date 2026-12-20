import type { ComponentProps, ReactNode } from 'react';
import { TitleFormatterProvider } from '@docusaurus/theme-common/internal';

/*
 * One length rule for every page title: search results cut a title at about 70 characters, so a title that would pass
 * it goes without " | AChat Docs" rather than lose its own last words.
 */

const TITLE_LIMIT = 70;

const formatter: ComponentProps<typeof TitleFormatterProvider>['formatter'] = (params) => {
  const full = params.defaultFormatter(params);
  return full.length <= TITLE_LIMIT ? full : params.title;
};

export default function ThemeProviderTitleFormatter({ children }: { children: ReactNode }): ReactNode {
  return <TitleFormatterProvider formatter={formatter}>{children}</TitleFormatterProvider>;
}
