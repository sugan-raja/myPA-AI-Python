import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

const guides = [
  {
    label: 'Installation',
    to: '/docs/getting-started/installation',
    description: 'Set up Python and Vosk. Check your first voice command.',
  },
  {
    label: 'Configuration',
    to: '/docs/getting-started/configuration/#precautions',
    description: 'Check the precautions before you start the app.',
  },
  {
    label: 'Command reference',
    to: '/docs/using-mypa/commands',
    description: 'See the exact keywords, their order, and the actions they select.',
  },
  {
    label: 'Architecture',
    to: '/docs/technical-guides/architecture',
    description: 'Follow microphone input through the dispatcher and voice output.',
  },
];

export default function Home() {
  return (
    <Layout
      title="Documentation"
      description="Install Taskmate AI, learn its voice commands, and inspect its Python architecture.">
      <main>
        <header className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <p className={styles.kicker}>Python desktop assistant</p>
              <Heading as="h1" className={styles.title}>Taskmate AI</Heading>
              <p className={styles.lead}>
                Use your microphone to request the time, save a note, or ask a question through local Ollama.
              </p>
              <div className={styles.actions}>
                <Link className="button button--primary button--lg" to="/docs/intro">
                  Read the docs
                </Link>
                <Link className="button button--outline button--primary button--lg" to="/docs/demo">
                  See the demo
                </Link>
              </div>
            </div>
            <div className={styles.signal}>
              <p className={styles.signalLabel}>Voice input and output</p>
              <ol>
                <li><span>01</span> Vosk recognizes the phrase.</li>
                <li><span>02</span> The dispatcher selects a handler or Ollama.</li>
                <li><span>03</span> The voice engine speaks the reply.</li>
              </ol>
            </div>
          </div>
        </header>
        <section className={`container ${styles.library}`} aria-labelledby="guides">
          <Heading as="h2" id="guides">Documentation guides</Heading>
          <div className={styles.cards}>
            {guides.map(({label, to, description}) => (
              <Link className={styles.card} key={to} to={to}>
                <Heading as="h3">{label}</Heading>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
