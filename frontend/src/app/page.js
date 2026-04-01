"use client";

import Link from 'next/link';
import styles from "./page.module.css";
import ChatWidget from "../components/ChatWidget";

export default function Home() {
  const triggerChat = () => {
    document.querySelector('button[aria-label="Open Chat"]')?.click();
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={styles.page} suppressHydrationWarning>

      {/* ── NAV ──────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.logo} suppressHydrationWarning>
          <span className={styles.icon}>✦</span>
          <span>UX Optimize</span>
        </div>
        <nav className={styles.nav}>
          <button className={styles.navLink} onClick={() => scrollTo('features')}>Features</button>
          <button className={styles.navLink} onClick={() => scrollTo('how-it-works')}>How it works</button>
          <Link href="/admin" className={styles.loginBtn}>Admin Dashboard</Link>
        </nav>
      </header>

      <main className={styles.main}>

        {/* ── BACKGROUND EFFECTS ───────────────── */}
        <div className={styles.bgGlow1} suppressHydrationWarning />
        <div className={styles.bgGlow2} suppressHydrationWarning />
        <div className={styles.grid} suppressHydrationWarning />

        {/* ── HERO ─────────────────────────────── */}
        <section className={styles.hero}>
          <div className={styles.badge} suppressHydrationWarning>
            <span className={styles.badgeDot} />
            Powered by Gemini 2.5 Flash AI
          </div>

          <h1 className={styles.title}>
            Answer every question.<br />
            <span className={styles.highlight}>Before they ask it.</span>
          </h1>

          <p className={styles.subtitle}>
            Deploy an AI-powered assistant that resolves customer queries instantly
            using your own knowledge base — zero wait times, infinite scale.
          </p>

          <div className={styles.ctaGroup} suppressHydrationWarning>
            <button className={styles.primaryBtn} onClick={triggerChat}>
              <span>✦</span> Try the Assistant
            </button>
            <button className={styles.secondaryBtn} onClick={() => scrollTo('how-it-works')}>
              How it works →
            </button>
          </div>

          <div className={styles.stats} suppressHydrationWarning>
            <div className={styles.stat} suppressHydrationWarning>
              <span className={styles.statNum}>99%</span>
              <span className={styles.statLabel}>Faster responses</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat} suppressHydrationWarning>
              <span className={styles.statNum}>24/7</span>
              <span className={styles.statLabel}>Always available</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat} suppressHydrationWarning>
              <span className={styles.statNum}>∞</span>
              <span className={styles.statLabel}>Scalable</span>
            </div>
          </div>
        </section>

        {/* ── FEATURES ─────────────────────────── */}
        <section id="features" className={styles.features}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Features</span>
            <h2 className={styles.sectionTitle}>Built for modern customer support</h2>
            <p className={styles.sectionSubtitle}>
              Everything you need to deploy a world-class AI assistant — in minutes.
            </p>
          </div>

          <div className={styles.featureGrid} suppressHydrationWarning>
            <div className={styles.featureCard} suppressHydrationWarning>
              <div className={styles.featureIcon} suppressHydrationWarning>⚡</div>
              <h3>Instant Resolution</h3>
              <p>Users get immediate, accurate answers to complex queries in natural language — no waiting.</p>
            </div>
            <div className={styles.featureCard} suppressHydrationWarning>
              <div className={styles.featureIcon} suppressHydrationWarning>🧠</div>
              <h3>Vector Intelligence</h3>
              <p>Uses semantic vector embeddings to find the most relevant answer from your knowledge base.</p>
            </div>
            <div className={styles.featureCard} suppressHydrationWarning>
              <div className={styles.featureIcon} suppressHydrationWarning>🛡️</div>
              <h3>Brand Safe</h3>
              <p>Responses are grounded in your verified FAQ data — no hallucinations, no surprises.</p>
            </div>
            <div className={styles.featureCard} suppressHydrationWarning>
              <div className={styles.featureIcon} suppressHydrationWarning>📊</div>
              <h3>Easy Management</h3>
              <p>Add, update, and remove FAQs through the admin dashboard — changes go live instantly.</p>
            </div>
            <div className={styles.featureCard} suppressHydrationWarning>
              <div className={styles.featureIcon} suppressHydrationWarning>🔌</div>
              <h3>API-First Design</h3>
              <p>Built on Next.js App Router with clean REST APIs — easy to integrate anywhere.</p>
            </div>
            <div className={styles.featureCard} suppressHydrationWarning>
              <div className={styles.featureIcon} suppressHydrationWarning>🌐</div>
              <h3>Always Available</h3>
              <p>24/7 support without the cost of a support team. Scale to millions of queries.</p>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ─────────────────────── */}
        <section id="how-it-works" className={styles.howItWorks}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Process</span>
            <h2 className={styles.sectionTitle}>How it works</h2>
            <p className={styles.sectionSubtitle}>
              Three simple steps to deploy your AI assistant.
            </p>
          </div>

          <div className={styles.steps} suppressHydrationWarning>
            <div className={styles.step} suppressHydrationWarning>
              <div className={styles.stepNum} suppressHydrationWarning>01</div>
              <h3>Add your FAQs</h3>
              <p>Use the Admin Dashboard to add questions and answers to your knowledge base.</p>
            </div>
            <div className={styles.stepArrow}>→</div>
            <div className={styles.step} suppressHydrationWarning>
              <div className={styles.stepNum} suppressHydrationWarning>02</div>
              <h3>AI embeds the knowledge</h3>
              <p>Gemini automatically converts your FAQs into vector embeddings stored in Supabase.</p>
            </div>
            <div className={styles.stepArrow}>→</div>
            <div className={styles.step} suppressHydrationWarning>
              <div className={styles.stepNum} suppressHydrationWarning>03</div>
              <h3>Users get instant answers</h3>
              <p>The chat widget retrieves the best match and Gemini crafts a natural, helpful response.</p>
            </div>
          </div>
        </section>

        {/* ── CTA FOOTER ───────────────────────── */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaCard} suppressHydrationWarning>
            <h2>Ready to transform your support?</h2>
            <p>Start by adding your first FAQ to the knowledge base.</p>
            <div className={styles.ctaButtons} suppressHydrationWarning>
              <button className={styles.primaryBtn} onClick={triggerChat}>
                <span>✦</span> Chat with the AI
              </button>
              <Link href="/admin" className={styles.secondaryBtn} style={{display:'inline-flex', alignItems:'center', justifyContent:'center'}}>
                Open Admin Dashboard
              </Link>
            </div>
          </div>
        </section>

      </main>

      <footer className={styles.footer}>
        <p>© 2025 UX Optimize · Powered by Gemini AI & Supabase</p>
      </footer>

      <ChatWidget />
    </div>
  );
}
