<template>
  <div class="subscription">
    <div class="subscription__header">
      <h1 class="subscription__title">Ok, let’s change your preferences</h1>
      <button
        class="subscription__button"
        type="button"
        @click="subscriptionStore.requestUnsubscribeFromAll"
      >
        Unsubscribe from all
      </button>
    </div>
    <p class="subscription__description">To unsubscribe, please uncheck the appropriate box(es).</p>
    <section class="subscription-grid">
      <SubscriptionCard v-for="card in cards" :key="card.site" :subscription="card" />
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSubscriptionStore } from '../store/subscriptionStore'
import { Meta } from '../data/meta'
import SubscriptionCard from './SubscriptionCard.vue'

const subscriptionStore = useSubscriptionStore()

const cards = computed(() =>
  subscriptionStore.subscriptions.map((subscription) => ({
    ...subscription,
    ...Meta[subscription.site],
  })),
)
</script>

<style scoped lang="scss">
.subscription__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.subscription__title {
  margin: 0;
  color: var(--color-black);
  min-width: 0;
  font-size: var(--font-size-lg);
  line-height: var(--line-height-lg);
  font-weight: 400;
  letter-spacing: 0;
}

.subscription__button {
  flex-shrink: 0;
  background-color: transparent;
  color: #246df1;
  padding: 10px 16px;
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.subscription__description {
  color: var(--color-text-muted);
  margin-bottom: 24px;
}
.subscription-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, var(--card-width)));
  gap: var(--space-gap);
  justify-content: start;
}

@media (max-width: 900px) {
  .subscription__title {
    font-size: 20px;
    line-height: 26px;
  }
  .subscription__button {
    width: min(100%, var(--card-width));
  }

  .subscription-grid {
    justify-content: center;
  }

  .subscription-card {
    width: 100%;
  }
}

@media (max-width: 600px) {
  .subscription__header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  .subscription__description {
    text-align: center;
  }
}
</style>
