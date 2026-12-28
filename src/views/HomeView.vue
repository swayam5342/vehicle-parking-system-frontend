<template>
  <main class="landing">
    <section class="hero">
      <div class="hero-inner">
        <h1 class="title">A simple landing page for your project</h1>
        <p class="tag">Build fast, be autiful pages with a minimal Vue setup. Ready in seconds.</p>
        <div class="cta">
          <button class="btn primary" @click="onGetStarted">Get started</button>
          <button class="btn ghost" @click="onLearnMore">Learn more</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true"></div>
    </section>

    <section id="features" class="features">
      <h2 class="section-title">Features</h2>
      <div class="cards">
        <article class="card">
          <h3>Fast</h3>
          <p>Small, focused and fast to load — ideal for prototypes and demos.</p>
        </article>
        <article class="card">
          <h3>Responsive</h3>
          <p>Looks great on phones, tablets and larger screens with minimal CSS.</p>
        </article>
        <article class="card">
          <h3>Extensible</h3>
          <p>Drop in your components and routes — the app scaffolding is already there.</p>
        </article>
      </div>
    </section>

    <footer class="site-footer">
      <div>© {{ year }} Mad2 — Built with Vue</div>
    </footer>
  </main>
</template>

<script setup>
const year = new Date().getFullYear()

function onGetStarted() {
  const el = document.getElementById('features')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

function onLearnMore() {
  window.open('#features', '_self')
}
</script>

<style scoped>
:root {
  --bg: #0f172a;
  --card: #0b1220;
  --muted: #94a3b8;
  --accent: #7c3aed;
  --glass: rgba(255, 255, 255, 0.03);
}
.landing {
  min-height: 100vh;
  background: linear-gradient(180deg, #071029 0%, #071729 100%);
  color: #e6eef8;
  font-family:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    Arial;
}
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
}
.brand {
  font-weight: 700;
  letter-spacing: 0.4px;
}
.links a {
  color: var(--muted);
  margin-left: 1.2rem;
  text-decoration: none;
}
.links a.login {
  background: var(--glass);
  padding: 0.35rem 0.6rem;
  border-radius: 6px;
  color: #e6eef8;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3rem 2rem;
  gap: 2rem;
}
.hero-inner {
  max-width: 640px;
}
.title {
  font-size: clamp(1.6rem, 3.6vw, 2.6rem);
  margin: 0 0 0.6rem;
}
.tag {
  color: var(--muted);
  margin: 0 0 1.2rem;
}
.cta {
  display: flex;
  gap: 0.6rem;
}
.btn {
  border: 0;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  cursor: pointer;
}
.btn.primary {
  background: linear-gradient(90deg, var(--accent), #5b21b6);
  color: white;
}
.btn.ghost {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: var(--muted);
}
.hero-art {
  flex: 1;
  height: 200px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.18), rgba(59, 130, 246, 0.08));
  box-shadow: 0 8px 30px rgba(2, 6, 23, 0.6);
}

.features {
  padding: 2rem;
  max-width: 1100px;
  margin: 0 auto;
}
.section-title {
  color: #dbeafe;
  margin-bottom: 1rem;
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}
.card {
  background: var(--card);
  padding: 1.2rem;
  border-radius: 10px;
  color: var(--muted);
  box-shadow: 0 6px 18px rgba(2, 6, 23, 0.5);
}
.card h3 {
  color: #fff;
  margin-top: 0;
}

.site-footer {
  padding: 1.2rem;
  text-align: center;
  color: var(--muted);
  border-top: 1px solid rgba(255, 255, 255, 0.02);
  margin-top: 2rem;
}

@media (max-width: 700px) {
  .hero {
    flex-direction: column;
    padding: 2rem;
  }
  .hero-art {
    width: 100%;
    height: 160px;
  }
  .nav {
    padding: 0.8rem 1rem;
  }
}
</style>
