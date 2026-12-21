import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import { translate } from '@docusaurus/Translate';
import type { DirectoryGroup } from '@site/src/plugins/docs-directory';
import { FIRST_WEEK, IDEAS, MOVING, NOT_HERE, SETUP, type Entry } from './entries';
import { TERMS, WHEN_STUCK } from './reference';
import styles from './styles.module.css';

/*
 * The docs home's long sections, split so HomeHub places them: HomeGuideStart (set up, the first week, five ideas,
 * bringing people over) after "Start here", and HomeGuideReference (when something isn't working, what AChat doesn't
 * do, the words the guides use) after the popular guides. Each entry links to the guide that holds its steps, titled as that page titles itself.
 */

/** A docs path's own page title; throws at build time when a link points at no page, so a dead link can't ship. */
function useTitleOf(): (to: string) => string {
  const pages = (usePluginData('docs-directory') as DirectoryGroup[]).flatMap((group) => group.pages);
  return (to) => {
    const path = to.split('#')[0];
    const found = pages.find((page) => page.path.replace(/\/$/, '') === path)?.title;
    if (!found) throw new Error(`docs home: no page at ${path}`);
    return found;
  };
}

interface EntryListProps {
  entries: Entry[];
  prefix: string;
  numbered?: boolean;
}

/** A list of titled entries, each ending in a link to its guide. */
function EntryList({ entries, prefix, numbered = false }: EntryListProps): ReactNode {
  const titleOf = useTitleOf();
  const items = entries.map(({ key, title, body, to, linkTitle }) => (
    <li key={key}>
      <h3 id={`${prefix}-${key}`}>{title}</h3>
      <p>{body}</p>
      <Link className={styles.more} to={to}>{linkTitle ?? titleOf(to)}</Link>
    </li>
  ));
  return numbered ? <ol className={styles.numbered}>{items}</ol> : <ul className={styles.entries}>{items}</ul>;
}

interface SectionProps {
  id: string;
  heading: string;
  intro: string;
  children: ReactNode;
}

/** One home section: an h2 with an anchor, its answer-first intro, then its entries. */
function Section({ id, heading, intro, children }: SectionProps): ReactNode {
  return (
    <section aria-labelledby={id} className={styles.section}>
      <h2 id={id}>{heading}</h2>
      <p className={styles.intro}>{intro}</p>
      {children}
    </section>
  );
}

interface StartProps {
  /** The app's own address for a path, in the reader's language. */
  appPage: (path: string) => string;
}

/** Setting up, the first week, the five ideas and bringing people over. */
export function HomeGuideStart({ appPage }: StartProps): ReactNode {
  return (
    <>
      <Section
        id="setup"
        heading={translate({ id: 'home.setup.title', message: "Set up AChat on the devices you use" })}
        intro={translate({ id: 'home.setup.intro', message: "AChat is the same app in a browser and on Android, so set it up wherever you already read messages. None of it asks for a phone number." })}
      >
        <EntryList entries={SETUP()} prefix="setup" />
        <p className={styles.aside}>
          {translate({ id: 'home.setup.demo', message: "Not ready to sign up? The demo walks through four short tasks with made-up people, and nothing you type there leaves the page." })}{' '}
          <Link href={appPage('/demo')}>{translate({ id: 'home.setup.demo.link', message: "Try the demo" })}</Link>
        </p>
      </Section>
      <Section
        id="first-week"
        heading={translate({ id: 'home.week.title', message: "Your first week, one task at a time" })}
        intro={translate({ id: 'home.week.intro', message: "Quick Start gets you to a first message. These seven tasks are what the AChat team would do next, in the order that saves you trouble later." })}
      >
        <EntryList entries={FIRST_WEEK()} prefix="week" numbered />
      </Section>
      <Section
        id="ideas"
        heading={translate({ id: 'home.ideas.title', message: "Five ideas every guide leans on" })}
        intro={translate({ id: 'home.ideas.intro', message: "Most questions about AChat come back to one of these. Read them once and the rest of the guides get shorter." })}
      >
        <EntryList entries={IDEAS()} prefix="idea" />
      </Section>
      <Section
        id="moving"
        heading={translate({ id: 'home.moving.title', message: "Bringing the people you know" })}
        intro={translate({ id: 'home.moving.intro', message: "Which kind of chat to start depends on who's coming. These are the four the AChat team hears about most." })}
      >
        <EntryList entries={MOVING()} prefix="moving" />
      </Section>
    </>
  );
}

/** When something isn't working, what AChat doesn't do, and the words the guides use. */
export function HomeGuideReference(): ReactNode {
  return (
    <>
      <Section
        id="when-stuck"
        heading={translate({ id: 'home.stuck.title', message: "When something isn't working" })}
        intro={translate({ id: 'home.stuck.intro', message: "Find what you're seeing, read the likely reason, then open the guide with the fix. Each answer comes from the guide it links to." })}
      >
        <EntryList entries={WHEN_STUCK()} prefix="stuck" />
      </Section>
      <Section
        id="not-here"
        heading={translate({ id: 'home.notHere.title', message: "What you won't find in AChat" })}
        intro={translate({ id: 'home.notHere.intro', message: "The guides say where AChat stops. Here are the limits people most often go looking for." })}
      >
        <EntryList entries={NOT_HERE()} prefix="not" />
      </Section>
      <Section
        id="glossary"
        heading={translate({ id: 'home.terms.title', message: "Words the guides use" })}
        intro={translate({ id: 'home.terms.intro', message: "Button names appear in the guides exactly as the app shows them. These are the other words worth knowing before you read." })}
      >
        <dl className={styles.terms}>
          {TERMS().map(({ key, term, def }) => (
            <div key={key}>
              <dt>{term}</dt>
              <dd>{def}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
