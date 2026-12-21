import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Translate, { translate } from '@docusaurus/Translate';

import { OTHER_PLATFORMS, PRIMARY_PLATFORM } from '@site/src/data/platforms';
import HomeHub from '@site/src/components/HomeHub';
import facts from '@site/seo/project.seo.json';
import styles from './index.module.css';

function HomepageHeader(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
        <p className={styles.heroTagline}>
          {translate({ id: 'home.definition', message: facts.definition })}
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

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({ id: 'home.meta.title', message: 'Guides to chats, rooms, devices and plans' })}
      description={translate({
        id: 'home.meta.description',
        message:
          'Documentation for AChat, a messaging app for personal chats, groups, communities and anonymous rooms on the web and Android, with each limit beside the feature.',
      })}
    >
      <HomepageHeader />
      <main>
        <HomeHub />
      </main>
    </Layout>
  );
}
