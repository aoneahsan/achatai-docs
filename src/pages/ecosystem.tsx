import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useHistory, useLocation } from '@docusaurus/router';
import roster from '../data/ecosystem.json';
import { relFor } from '../data/link-policy';
import { PRODUCTS, productLd, useW, type Words } from '../components/Ecosystem/data';
import styles from './ecosystem.module.css';

/*
 * /ecosystem on the docs site (approved dummy ecosystem.html, OD-31): every other Zaions product as a grid (default),
 * list or table, held in `?view=`. "Details" opens the docs' own product page.
 */

const VIEWS = ['grid', 'list', 'table'] as const;
type View = (typeof VIEWS)[number];

const PLACE: Record<string, string> = {
  playStore: 'eco.plat.playStore',
  chromeWebStore: 'eco.plat.chromeWebStore',
  npm: 'eco.plat.npm',
  desktop: 'eco.plat.desktop',
  github: 'eco.plat.github',
  pubDev: 'eco.plat.pubDev',
  npmReactNative: 'eco.plat.npmReactNative',
  web: 'eco.plat.web',
};

function where(id: string, url: string, w: Words): string {
  const row = roster.products.find((p) => p.id === id);
  const home = /npmjs\.com\//.test(url) ? 'npm' : /github\.com\//.test(url) ? 'github' : 'web';
  const rest = Object.entries((row?.platforms ?? {}) as Record<string, string | undefined>)
    .filter(([k, v]) => v && k !== home && k !== 'docs' && v !== url && PLACE[k])
    .map(([k]) => k);
  const kind = PRODUCTS.find((p) => p.id === id)?.kind === 'developer' ? [w('eco.kind.developer')] : [];
  return [...kind, ...[home, ...rest].map((k) => w(PLACE[k] ?? 'eco.plat.web'))].join(' · ');
}

export default function Ecosystem(): React.ReactElement {
  const w = useW();
  const { search, pathname } = useLocation();
  const history = useHistory();
  const asked = new URLSearchParams(search).get('view');
  const view: View = VIEWS.includes(asked as View) ? (asked as View) : 'grid';
  const setView = (next: View) => history.replace(next === 'grid' ? pathname : `${pathname}?view=${next}`);
  return (
    <Layout title={w('eco.meta.title')} description={w('eco.meta.description')}>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: w('eco.h1'),
            itemListElement: PRODUCTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: productLd(p) })),
          })}
        </script>
      </Head>
      <main className={styles.main}>
        <h1>{w('eco.h1')}</h1>
        <p className={styles.intro}>{w('eco.intro')}</p>
        <div role="radiogroup" aria-label={w('eco.view.label')} className={styles.views}>
          {VIEWS.map((v) => (
            <button key={v} type="button" role="radio" aria-checked={v === view} className={styles.view} onClick={() => setView(v)}>
              {w(`eco.view.${v}`)}
            </button>
          ))}
        </div>
        {view === 'table' ? (
          <div className={styles.tableWrap} role="region" aria-label={w('eco.h1')} tabIndex={0}>
            <table>
              <thead>
                <tr>
                  {(['product', 'what', 'where', 'links'] as const).map((k) => (
                    <th key={k} scope="col">
                      {w(`eco.th.${k}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((p) => (
                  <tr key={p.id}>
                    <th scope="row">{p.name}</th>
                    <td>{w(`eco.p.${p.id}.card`)}</td>
                    <td>{where(p.id, p.url, w)}</td>
                    <td>
                      <a href={p.url} target="_blank" rel={relFor(p.url)}>
                        {w('eco.visit', { name: p.visitName })}
                      </a>{' '}
                      ·{' '}
                      <Link to={`/ecosystem/${p.id}`}>
                        {w('eco.details')}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <ul className={view === 'list' ? styles.list : styles.grid}>
            {PRODUCTS.map((p) => (
              <li key={p.id} className={styles.item}>
                <div className={styles.head}>
                  <img src={`/img/ecosystem/${p.id}.svg`} alt="" width={48} height={48} loading="lazy" />
                  <h2 className={styles.name}>{p.name}</h2>
                </div>
                <p className={styles.card}>{w(`eco.p.${p.id}.card`)}</p>
                <p className={styles.where}>{where(p.id, p.url, w)}</p>
                <div className={styles.actions}>
                  <a className="button button--primary" href={p.url} target="_blank" rel={relFor(p.url)}>
                    {w('eco.visit', { name: p.visitName })}
                  </a>
                  <Link className="button button--secondary" to={`/ecosystem/${p.id}`}>
                    {w('eco.details')}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </Layout>
  );
}
