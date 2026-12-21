import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import Translate, { translate } from '@docusaurus/Translate';
import { COMPARISONS, HOME_CHANGED } from '@site/src/data/home';
import { platformHref } from '@site/src/data/platforms';
import { HomeGuideReference, HomeGuideStart } from '@site/src/components/HomeGuide';
import type { DirectoryGroup } from '@site/src/plugins/docs-directory';
import styles from './styles.module.css';

/*
 * The docs home under its hero: what these pages are and who each one is for, five linked first steps, then setting up,
 * the first week and five ideas (HomeGuide), twelve guides (each titled as its own page titles itself), what to do when
 * something isn't working and the guides' words (HomeGuide), and five questions, with a FAQPage block for exactly those
 * five. The app's home page sells AChat; this one sends a reader to the right guide, so it repeats none of the app's copy.
 */

interface Guide {
  to: string;
  line: string;
  title?: string;
}

const GUIDES = (): Guide[] => [
  {
    to: '/features/devices-and-recovery',
    line: translate({ id: 'home.guides.devices', message: "Link a laptop, remove a lost phone, and see what the key can't bring back." }),
  },
  {
    to: '/concepts/security-and-encryption',
    line: translate({ id: 'home.guides.security', message: "Which chats are end-to-end encrypted, which aren't, and what no app can stop." }),
  },
  {
    to: '/features/anonymous-chats',
    line: translate({ id: 'home.guides.anonymous', message: "Room links, passwords, and the day each message goes." }),
  },
  {
    to: '/features/keep-chats-and-accounts',
    line: translate({ id: 'home.guides.keep', message: "Keep a room past its default days, or delete your account." }),
  },
  {
    to: '/features/groups-and-communities',
    line: translate({ id: 'home.guides.groups', message: "When to make a private group, and when you want a community with moderators." }),
  },
  {
    to: '/features/notifications-and-email',
    line: translate({ id: 'home.guides.notifications', message: "Alerts are off until you turn them on, and they never show the message." }),
  },
  {
    to: '/features/file-sharing',
    line: translate({ id: 'home.guides.files', message: "Photos, voice notes and any type of file, up to your plan's size." }),
  },
  {
    to: '/features/privacy-on-this-device',
    line: translate({ id: 'home.guides.shared', message: "For a borrowed laptop: a privacy screen, a neutral tab title and a full wipe." }),
  },
  {
    to: '/features/embeddable-widget',
    line: translate({ id: 'home.guides.widget', message: "Put a room or a community channel on your own website." }),
  },
  {
    to: '/features/plans-and-pricing',
    line: translate({ id: 'home.guides.plans', message: "The four allowances a paid plan raises, and how paying works." }),
  },
  {
    to: '/compare',
    title: translate({ id: 'home.guides.compare.title', message: "Moving to AChat from another app" }),
    line: translate({ id: 'home.guides.compare', message: "Other chat apps beside AChat, with prices, sources and the day we checked." }),
  },
  {
    to: '/developers',
    line: translate({ id: 'home.guides.developers', message: "Access keys, the API, webhooks and connecting an assistant." }),
  },
];

/** The first steps; `to` is a guide, or null for the app itself. */
const STEPS = (): { to: string | null; title: string; body: string }[] => [
  {
    to: null,
    title: translate({ id: 'home.start.1.title', message: "Open AChat and pick a username" }),
    body: translate({ id: 'home.start.1.body', message: "Sign in with Google. Nobody asks for your phone number; friends look for the username." }),
  },
  {
    to: '/features/devices-and-recovery',
    title: translate({ id: 'home.start.2.title', message: "Write down your recovery key" }),
    body: translate({ id: 'home.start.2.body', message: "It's shown once. If you lose every device, it's what brings your messages back." }),
  },
  {
    to: '/features/personal-chats-and-contacts',
    title: translate({ id: 'home.start.3.title', message: "Add one person" }),
    body: translate({ id: 'home.start.3.body', message: "By username, invite link or QR code. The chat opens once they accept." }),
  },
  {
    to: '/getting-started/quick-start',
    title: translate({ id: 'home.start.4.title', message: "Send a hello" }),
    body: translate({ id: 'home.start.4.body', message: "The label under it changes from Sending to Sent when it has arrived." }),
  },
  {
    to: '/features/anonymous-chats',
    title: translate({ id: 'home.start.5.title', message: "No account? Make a room" }),
    body: translate({ id: 'home.start.5.body', message: "Choose a display name, create the room and share its link." }),
  },
];

const QUESTIONS = (): { q: string; a: string }[] => [
  {
    q: translate({ id: 'home.faq.1.q', message: "A friend sent me a room link. What do I need?" }),
    a: translate({ id: 'home.faq.1.a', message: "Only a display name. Open the link, type one and join. You need nothing else unless the room has a password." }),
  },
  {
    q: translate({ id: 'home.faq.2.q', message: "Is there an iPhone app?" }),
    a: translate({ id: 'home.faq.2.a', message: "No. On an iPhone or iPad, AChat runs in the browser. Android has an app on Google Play." }),
  },
  {
    q: translate({ id: 'home.faq.3.q', message: "I lost my phone. What should I do first?" }),
    a: translate({ id: 'home.faq.3.a', message: "If another device is linked, open Account, then Devices, and remove the lost one. If it was your only device, sign in on a new one and enter your recovery key. Without the key, recovery help can restore your history after a seven-day wait, unless you turned it off." }),
  },
  {
    q: translate({ id: 'home.faq.4.q', message: "How do I know a guide is current?" }),
    a: translate({ id: 'home.faq.4.a', message: "The date it last changed is at the bottom of each guide, and the changelog lists what changed in AChat." }),
  },
  {
    q: translate({ id: 'home.faq.5.q', message: "Something here is wrong. Who do I tell?" }),
    a: translate({ id: 'home.faq.5.a', message: "Write to the AChat team through the contact page. The edit link under each guide also opens its source on GitHub." }),
  },
];

export default function HomeHub(): ReactNode {
  const { i18n } = useDocusaurusContext();
  const locale = i18n.currentLocale;
  const appPage = (path: string) => `${platformHref('web')}${locale === i18n.defaultLocale ? '' : `/${locale}`}${path}`;
  const pages = (usePluginData('docs-directory') as DirectoryGroup[]).flatMap((group) => group.pages);
  const titleOf = ({ to, title }: Guide): string => {
    const found = title ?? pages.find((page) => page.path.replace(/\/$/, '') === to)?.title;
    if (!found) throw new Error(`docs home: no page at ${to}`);
    return found;
  };
  const questions = QUESTIONS();
  const faq = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  });
  const changed = new Intl.DateTimeFormat(`${locale}-u-nu-latn`, { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${HOME_CHANGED}T00:00:00Z`)
  );

  return (
    <div className={`container ${styles.hub}`}>
      <Head>
        <script type="application/ld+json">{faq}</script>
      </Head>
      <section className={styles.about} aria-labelledby="about">
        <h2 id="about">{translate({ id: 'home.about.title', message: "What you'll find here" })}</h2>
        <div className={styles.aboutText}>
          <p>{translate({ id: 'home.about.p1', message: "The AChat team writes these pages for people who've just arrived and for people who are stuck. If someone sent you a room link, you need one of them: how a room works and how long its messages stay. If you're moving your family or a study group here, read about devices and the recovery key before anyone signs out, because AChat shows that key once." })}</p>
          <p>
            <Translate
              id="home.about.p2"
              values={{
                pricing: (
                  <Link href={appPage('/pricing')}>
                    {translate({ id: 'home.about.pricing', message: "pricing page" })}
                  </Link>
                ),
              }}
            >
              {"Each guide gives the answer first and then the steps, using the names you see on the buttons. Where AChat doesn't do something, the page says so: there are no voice or video calls, no iPhone app, and anonymous doesn't mean untraceable. If the AChat team can change a number, like the days a room keeps its messages, you get the default. Prices are on the {pricing}, so you never read an old one here."}
            </Translate>
          </p>
          <p>
            <Translate id="home.about.p3" values={{ count: COMPARISONS }}>
              {"Developers have their own section, with access keys, the API and webhooks. If you're choosing between chat apps, {count} comparisons say what the other one does better before they say what AChat does."}
            </Translate>
          </p>
          <p className={styles.updated}>
            <Translate id="home.updated" values={{ date: <time dateTime={HOME_CHANGED}>{changed}</time> }}>
              {"Last updated {date}."}
            </Translate>
          </p>
        </div>
      </section>
      <section aria-labelledby="start">
        <h2 id="start">{translate({ id: 'home.start.title', message: "Start here" })}</h2>
        <ol className={styles.steps}>
          {STEPS().map(({ to, title, body }) => (
            <li key={title}>
              <h3>{to ? <Link to={to}>{title}</Link> : <Link href={appPage('')}>{title}</Link>}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>
      <HomeGuideStart appPage={appPage} />
      <section aria-labelledby="guides">
        <h2 id="guides">{translate({ id: 'home.guides.title', message: "Popular guides" })}</h2>
        <ul className={styles.guides}>
          {GUIDES().map((guide) => (
            <li key={guide.to}>
              <Link to={guide.to}>{titleOf(guide)}</Link>
              <span>{guide.line}</span>
            </li>
          ))}
        </ul>
      </section>
      <HomeGuideReference />
      <section aria-labelledby="questions">
        <h2 id="questions">{translate({ id: 'home.faq.title', message: "Before you read further" })}</h2>
        <div className={styles.faq}>
          {questions.map(({ q, a }) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
        <p className={styles.contact}>
          <Link href={appPage('/contact')}>{translate({ id: 'home.faq.5.link', message: "Contact AChat" })}</Link>
        </p>
      </section>
    </div>
  );
}
