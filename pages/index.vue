<template>
  <div>
    <section class="hero-section">
      <div class="hero-overlay" />
      <v-container class="hero-content">
        <p class="hero-kicker">NO EXCUSES. JUST RESULTS.</p>
        <h1 class="hero-title">Build Strength, Burn Limits, Own Every Rep</h1>
        <p class="hero-subtitle">
          Titan Forge combines elite coaching, smart programming, and an electric community to help
          you transform your body and mindset.
        </p>

        <div class="hero-actions">
          <v-btn color="primary" size="x-large" class="text-none" @click="scrollToSection('pricing')">
            Start Your Journey
          </v-btn>
          <v-btn variant="outlined" color="primary" size="x-large" class="text-none" to="/#classes">
            Explore Classes
          </v-btn>
        </div>
      </v-container>
    </section>

    <section id="classes" class="section-spacing">
      <v-container>
        <h2 class="section-title">Training Classes</h2>
        <p class="section-intro">Pick your challenge and train with coaches who push with purpose.</p>

        <v-row>
          <v-col
            v-for="gymClass in classes"
            :key="gymClass.name"
            cols="12"
            sm="6"
            md="3"
          >
            <v-card class="class-card" rounded="xl" height="100%">
              <v-card-title>{{ gymClass.name }}</v-card-title>
              <v-card-text>{{ gymClass.description }}</v-card-text>
              <v-card-actions>
                <v-chip color="primary" variant="tonal">{{ gymClass.level }}</v-chip>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <section id="pricing" class="section-spacing pricing-wrap">
      <v-container>
        <h2 class="section-title">Membership Plans</h2>
        <p class="section-intro">Simple, transparent pricing that scales with your goals.</p>

        <v-row>
          <v-col v-for="plan in plans" :key="plan.name" cols="12" md="4">
            <v-card class="pricing-card" rounded="xl" :class="{ featured: plan.featured }">
              <v-card-title class="d-flex align-center justify-space-between ga-2">
                {{ plan.name }}
                <v-chip v-if="plan.featured" color="primary" size="small">Popular</v-chip>
              </v-card-title>
              <v-card-text>
                <p class="plan-price">{{ plan.price }}</p>
                <p class="plan-description">{{ plan.description }}</p>
                <ul class="plan-features">
                  <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
                </ul>
              </v-card-text>
              <v-card-actions>
                <v-btn block color="primary" class="text-none" to="/#contact">Get Started</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <footer id="contact" class="gym-footer">
      <v-container class="d-flex flex-column flex-md-row justify-space-between align-center ga-4">
        <div>
          <p class="mb-1 text-h6">Titan Forge Gym</p>
          <p class="text-medium-emphasis">contact@titanforge.fit | +1 (555) 321-8899</p>
        </div>

        <div class="social-links">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
        </div>
      </v-container>
    </footer>
  </div>
</template>

<script setup lang="ts">
const classes = [
  {
    name: 'Yoga',
    description: 'Mobility, breathing, and restorative strength for better recovery and balance.',
    level: 'All levels'
  },
  {
    name: 'CrossFit',
    description: 'High-intensity functional workouts with measurable progress every week.',
    level: 'Intermediate+'
  },
  {
    name: 'Cardio',
    description: 'Heart-pumping intervals designed to improve endurance and athletic stamina.',
    level: 'Beginner+'
  },
  {
    name: 'Spinning',
    description: 'Power rides with immersive playlists and coach-led motivation.',
    level: 'All levels'
  }
]

const plans = [
  {
    name: 'Starter',
    price: '$39/mo',
    description: 'Perfect for building consistency.',
    features: ['Gym Floor Access', '2 Group Classes / Week', 'Fitness Assessment'],
    featured: false
  },
  {
    name: 'Monthly',
    price: '$69/mo',
    description: 'Our most popular complete plan.',
    features: ['Unlimited Classes', 'Nutrition Guidance', 'Priority Booking'],
    featured: true
  },
  {
    name: 'Elite',
    price: '$99/mo',
    description: 'High-performance coaching experience.',
    features: ['Everything in Monthly', '1 PT Session / Week', 'Recovery Zone Access'],
    featured: false
  }
]

const scrollToSection = (sectionId: string) => {
  if (!import.meta.client) {
    return
  }

  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: 86vh;
  display: flex;
  align-items: center;
  background-image: url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, rgb(10 10 10 / 89%) 20%, rgb(10 10 10 / 40%) 100%);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 740px;
  animation: rise-up 0.8s ease;
}

.hero-kicker {
  color: var(--gym-primary);
  letter-spacing: 0.22em;
  font-weight: 700;
}

.hero-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.4rem, 6vw, 5rem);
  line-height: 1;
  letter-spacing: 0.03em;
  margin: 0;
}

.hero-subtitle {
  margin-top: 1rem;
  color: rgb(255 255 255 / 0.84);
  font-size: clamp(1rem, 2vw, 1.25rem);
  max-width: 640px;
}

.hero-actions {
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

.section-spacing {
  padding: clamp(3.25rem, 7vw, 5.25rem) 0;
}

.section-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2rem, 5vw, 3.2rem);
  letter-spacing: 0.04em;
  margin-bottom: 0.4rem;
}

.section-intro {
  color: rgb(255 255 255 / 0.72);
  margin-bottom: 1.5rem;
}

.class-card,
.pricing-card {
  background: linear-gradient(145deg, #151515 5%, #0f0f0f 90%);
  border: 1px solid rgb(255 107 0 / 0.18);
}

.pricing-wrap {
  background: radial-gradient(circle at 80% -10%, rgb(255 107 0 / 0.13), transparent 42%);
}

.pricing-card.featured {
  border-color: rgb(255 107 0 / 0.74);
  box-shadow: 0 18px 35px rgb(0 0 0 / 0.45);
}

.plan-price {
  color: var(--gym-primary);
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
}

.plan-description {
  color: rgb(255 255 255 / 0.8);
}

.plan-features {
  margin: 1rem 0 0;
  padding-left: 1.1rem;
  color: rgb(255 255 255 / 0.72);
  display: grid;
  gap: 0.35rem;
}

.gym-footer {
  border-top: 1px solid rgb(255 255 255 / 0.08);
  padding: 1.5rem 0 2.5rem;
  background: #090909;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.social-links a {
  color: rgb(255 255 255 / 0.88);
  text-decoration: none;
  transition: color 0.2s ease;
}

.social-links a:hover {
  color: var(--gym-primary);
}

@media (max-width: 960px) {
  .hero-section {
    background-attachment: scroll;
  }
}
</style>
