import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Translate, { translate } from '@docusaurus/Translate';

import { OTHER_PLATFORMS, PRIMARY_PLATFORM } from '@site/src/data/platforms';
import styles from './index.module.css';

type Feature = {
  title: string;
  body: string;
};

/** Card copy follows the app's approved public wording, each limit beside its claim. */
const FEATURES = (): Feature[] => [
  {
    title: translate({ id: 'home.feature.chats.title', message: 'Chats with the people you know' }),
    body: translate({
      id: 'home.feature.chats.body',
      message:
        'Friends find you by username, invite link or QR code, never a phone number. Personal chats, private groups and their files are end-to-end encrypted, so each message can be read only on those people\'s devices.',
    }),
  },
  {
    title: translate({ id: 'home.feature.rooms.title', message: 'Anonymous rooms' }),
    body: translate({
      id: 'home.feature.rooms.body',
      message:
        'No account: pick a display name and share the room\'s link. Each message is kept for a set number of days, and someone with an account can keep the room longer. Anonymous doesn\'t mean untraceable.',
    }),
  },
  {
    title: translate({ id: 'home.feature.groups.title', message: 'Groups and communities' }),
    body: translate({
      id: 'home.feature.groups.body',
      message:
        'Groups are for people who already know each other. Communities have channels and threads, and each one says whether you need an account or can join anonymously. Communities aren\'t end-to-end encrypted.',
    }),
  },
  {
    title: translate({ id: 'home.feature.devices.title', message: 'Your history on every device' }),
    body: translate({
      id: 'home.feature.devices.body',
      message:
        'Link the devices you approve, and keep a recovery key. If you lose every device, the key brings your history back; Google sign-in alone can\'t. Recovery help, on unless you turn it off, can restore it after a seven-day wait.',
    }),
  },
  {
    title: translate({ id: 'home.feature.offline.title', message: 'When the connection drops' }),
    body: translate({
      id: 'home.feature.offline.body',
      message:
        'Messages you write wait on this device and send the moment you\'re back. Everything else needs a connection. A message says "Sent" only once it has arrived.',
    }),
  },
  {
    title: translate({ id: 'home.feature.plans.title', message: 'Plans' }),
    body: translate({
      id: 'home.feature.plans.body',
      message:
        'Free has no end date and covers personal chats, groups, communities and anonymous rooms. Pro and Team / Family raise the file and kept-room allowances.',
    }),
  },
];

function HomepageHeader(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
        <p className={styles.heroTagline}>
          {translate({ id: 'site.tagline', message: siteConfig.tagline })}
        </p>
        <p className={styles.heroLead}>
          <Translate
            id="home.lead"
            values={{
              chat: (
                <Link to="/features/personal-chats-and-contacts/">
                  {translate({ id: 'home.lead.chat', message: 'start a personal chat' })}
                </Link>
              ),
              room: (
                <Link to="/features/anonymous-chats/">
                  {translate({ id: 'home.lead.room', message: 'create an anonymous room' })}
                </Link>
              ),
              devices: (
                <Link to="/features/devices-and-recovery/">
                  {translate({ id: 'home.lead.devices', message: 'link another device and keep your history' })}
                </Link>
              ),
              plans: (
                <Link to="/features/plans-and-pricing/">
                  {translate({ id: 'home.lead.plans', message: 'what each plan allows' })}
                </Link>
              ),
              encrypted: (
                <Link to="/concepts/security-and-encryption/">
                  {translate({ id: 'home.lead.encrypted', message: 'end-to-end encrypted' })}
                </Link>
              ),
            }}
          >
            {
              "Guides from the AChat team for every part of the app: how to {chat}, {room}, {devices}, and {plans}. Each page names the limit beside the feature: personal chats, private groups and passworded rooms are {encrypted}; communities, open rooms and statuses aren't."
            }
          </Translate>
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/getting-started/quick-start"
          >
            {translate({ id: 'home.cta.quickStart', message: 'Quick Start' })}
          </Link>
          <Link className="button button--secondary button--lg" to="/intro">
            {translate({ id: 'home.cta.intro', message: 'What is AChat?' })}
          </Link>
          <Link className="button button--secondary button--lg" href={PRIMARY_PLATFORM.href}>
            {translate({ id: 'home.cta.app', message: 'Open the app' })}
          </Link>
        </div>
        <p className={styles.also}>
          <span>{translate({ id: 'home.alsoOn', message: 'Also on' })}</span>
          {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
            <Link key={platform.id} href={platform.href}>{platform.name}</Link>
          ))}
          <Link to="/apps">{translate({ id: 'home.allApps', message: 'All apps →' })}</Link>
        </p>
      </div>
    </header>
  );
}

function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.featuresWrap}>
      <div className="container">
        <div className="row">
          {FEATURES().map((feature) => (
            <div key={feature.title} className="col col--4 margin-bottom--lg">
              <div className={styles.featureCard}>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={translate(
        { id: 'home.meta.title', message: '{title}: personal chats, groups, communities and anonymous rooms' },
        { title: siteConfig.title }
      )}
      description={translate({
        id: 'home.meta.description',
        message:
          'Documentation for AChat, a messaging app for personal chats, groups, communities and anonymous rooms on the web and Android. What it does, with each limit beside it.',
      })}
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
