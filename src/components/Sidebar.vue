<template>
  <aside class="sidebar">
    <div class="sidebar__content">
      <div class="sidebar__logo">
        <img class="sidebar__logo-pic" :src="logo" alt="" aria-hidden="true" />
        <span class="sidebar__logo-text">ENTERTAIN ME MORE</span>
      </div>

      <p class="sidebar__title">
        How much fun <br />
        do you want in your life?
      </p>
      <div class="sidebar__main">
        <a class="sidebar__email" href="mailto:harry.simon@yahoo.com"> harry.simon@yahoo.com </a>

        <div class="sidebar__progress" aria-labelledby="fun-title">
          <p id="fun-title" class="sidebar__progress-title">FUN YOU GET</p>

          <div class="sidebar__progress-row">
            <div
              class="sidebar__progress-bar"
              role="progressbar"
              :aria-valuenow="subscriptionStore.funPercent"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                class="sidebar__progress-fill"
                :style="{ width: `${subscriptionStore.funPercent}%` }"
              />
            </div>

            <div class="sidebar__progress-percent">
              <span class="sidebar__progress-value"> {{ subscriptionStore.funPercent }}% </span>
            </div>
          </div>
        </div>

        <p class="sidebar__progress-description">
          <span class="sidebar__progress-accent">Subscribe</span> to all our fun sites to upgrade
          your fun progress
        </p>
      </div>
    </div>

    <footer class="sidebar__footer">
      <address class="sidebar__address">
        <div>EntertainMeMore</div>
        <div>11807 Westheimer 550 PMB617</div>
        <div>Houston, TX 77077</div>
      </address>

      <a class="sidebar__link" href="mailto:contact@entertainmemore.com"
        >contact@entertainmemore.com</a
      >
      <a class="sidebar__link" href="/privace-policy">Privace Policy</a>
    </footer>
  </aside>
</template>

<script setup lang="ts">
import logo from '../assets/logo.png'
import { useSubscriptionStore } from '../store/subscriptionStore'

const subscriptionStore = useSubscriptionStore()
</script>

<style scoped lang="scss">
.sidebar {
  width: var(--sidebar-width);
  min-height: 100vh;
  padding: 128px 48px 48px;
  box-sizing: border-box;
  background: var(--color-surface);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
}

.sidebar__logo {
  width: 224px;
  margin-bottom: 64px;
}

.sidebar__logo-pic {
  display: block;
  width: 161px;
  height: auto;
  margin: 0 auto 15px;
}

.sidebar__logo-text {
  color: var(--color-brand-dark);
  font-size: 21px;
  font-weight: 700;
  letter-spacing: 0.7px;
  white-space: nowrap;
}

.sidebar__title {
  margin: 0 0 64px;
  color: var(--color-text);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
}

.sidebar__email {
  color: var(--color-text);
  text-decoration: none;
  font-size: var(--font-size-sm);
}

.sidebar__progress-row {
  display: grid;
  grid-template-columns: 176px 32px;
  gap: var(--space-gap-sm);
  align-items: center;
}

.sidebar__progress-title {
  margin: 16px 0 0;
  font-size: var(--font-size-xs);
  color: var(--color-text-light);
  text-transform: uppercase;
  font-weight: 400;
}

.sidebar__progress-percent {
  font-size: var(--font-size-md);
  color: var(--color-accent);
  width: 32px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.sidebar__progress-bar {
  height: 16px;
  overflow: hidden;
  background: var(--color-text);
  border-radius: var(--radius-progress);
}

.sidebar__progress-fill {
  height: 100%;
  background: var(--color-accent);
  border-radius: var(--radius-progress) 0 0 var(--radius-progress);
}

.sidebar__progress-description {
  margin: 16px 0 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-light);
}

.sidebar__progress-accent {
  color: var(--color-primary);
}

.sidebar__footer {
  display: flex;
  flex-direction: column;
  gap: var(--space-gap);
  font-size: var(--font-size-xs);
  line-height: var(--line-height-xs);
  color: var(--color-text-muted);
}

.sidebar__address {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-style: normal;
}

.sidebar__link {
  color: inherit;
  text-decoration: underline;
}

@media (max-width: 900px) {
  .sidebar {
    display: contents;
  }

  .sidebar__main {
    width: min(100%, 350px);
    margin: 0 auto;
  }

  .sidebar__progress-row {
    grid-template-columns: minmax(0, 1fr) 40px;
  }

  .sidebar__progress-percent {
    width: 40px;
  }

  .sidebar__content {
    order: 1;
    padding: 32px 20px;
    background: var(--color-surface);
    text-align: center;
  }

  .sidebar__footer {
    order: 3;
    padding: 32px 20px;
    background: var(--color-surface);
    gap: 12px;
    text-align: center;
  }

  .sidebar__logo {
    margin: 0 auto 32px;
  }
}
</style>
