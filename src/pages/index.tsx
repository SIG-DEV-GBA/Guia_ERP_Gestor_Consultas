import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <div className={styles.iconWrapper}>
          <span className={styles.headerIcon}>📧</span>
        </div>
        <Heading as="h1" className={styles.title}>
          Sistema de Gestión de Consultas
        </Heading>
        <Heading as="h2" className={styles.subtitle}>
          Solidaridad Intergeneracional
        </Heading>
        <p className={styles.description}>
          Manual completo para gestionar consultas ciudadanas de forma eficiente.
          Aprende a usar todas las funcionalidades del sistema en minutos.
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/intro">
            <span className={styles.buttonIcon}>🚀</span>
            Comenzar Ahora
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Inicio"
      description="Manual de usuario del Sistema de Gestión de Consultas por Email">
      <HomepageHeader />
    </Layout>
  );
}
