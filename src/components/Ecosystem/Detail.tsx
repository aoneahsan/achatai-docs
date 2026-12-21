import React from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useLocale from './use-locale';
import { PRODUCTS, productLd, useW } from './data';
import { relFor } from '../../data/link-policy';
import en from '../../data/ecosystem-detail/en.json';
import zhHans from '../../data/ecosystem-detail/zh-Hans.json';
import hi from '../../data/ecosystem-detail/hi.json';
import es from '../../data/ecosystem-detail/es.json';
import ar from '../../data/ecosystem-detail/ar.json';
import fr from '../../data/ecosystem-detail/fr.json';
import ptBR from '../../data/ecosystem-detail/pt-BR.json';
import ru from '../../data/ecosystem-detail/ru.json';
import ja from '../../data/ecosystem-detail/ja.json';
import ur from '../../data/ecosystem-detail/ur.json';
import de from '../../data/ecosystem-detail/de.json';
import styles from './detail.module.css';

/** One product's page copy. `description` is the English page's meta description; other languages use the card line. */
type DetailCopy = {
  title: string;
  description?: string;
  bridge: string;
  intro: string;
  qa: { question: string; answer: string }[];
};
const COPY: Record<string, Record<string, DetailCopy>> = {
  en, 'zh-Hans': zhHans, hi, es, ar, fr, 'pt-BR': ptBR, ru, ja, ur, de,
};

/** A docs-specific page for one product in AChat's showcase. */
export default function Detail({ id }: { id: string }): React.ReactElement {
  const { locale } = useLocale();
  const w = useW();
  const product = PRODUCTS.find((p) => p.id === id);
  const copy = COPY[locale]?.[id];
  if (!product || !copy) throw new Error(`Missing ecosystem detail: ${locale}/${id}`);
  const faq = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: copy.qa.map(({ question, answer }) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  });

  const about = JSON.stringify({ '@context': 'https://schema.org', ...productLd(product) });

  return (
    <Layout title={copy.title} description={copy.description ?? w(`eco.p.${id}.card`)}>
      <Head>
        <script type="application/ld+json">{about}</script>
        <script type="application/ld+json">{faq}</script>
      </Head>
      <main className={styles.layout} data-layout-narrow="prose">
        <nav className={styles.nav} aria-label={w('eco.h1')}>
          <Link className={styles.back} to="/ecosystem">{w('eco.back')}</Link>
          <div className={styles.navLinks}>
            {PRODUCTS.map((other) => (
              <Link key={other.id} className={styles.navLink} aria-current={other.id === id ? 'page' : undefined} to={`/ecosystem/${other.id}`}>
                {other.name}
              </Link>
            ))}
          </div>
        </nav>
        <article className={styles.detail}>
          <div className={styles.hero}>
            <img className={styles.mark} src={`/img/ecosystem/${id}.svg`} width={64} height={64} alt="" />
            <h1>{copy.title}</h1>
          </div>
          <p className={styles.bridge}>{copy.bridge}</p>
          <p className={styles.intro}>{copy.intro}</p>
          <div className={styles.questions}>
            {copy.qa.map(({ question, answer }) => (
              <section key={question} className={styles.question}>
                <h2>{question}</h2>
                <p>{answer}</p>
              </section>
            ))}
          </div>
          <div className={styles.actions}>
            <Link to="/ecosystem">{w('eco.back')}</Link>
            <a className="button button--primary" href={product.url} target="_blank" rel={relFor(product.url)}>
              {w('eco.visit', { name: product.visitName })}
            </a>
          </div>
        </article>
      </main>
    </Layout>
  );
}
