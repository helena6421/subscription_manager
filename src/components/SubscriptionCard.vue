<template>
  <article class="subscription-card">
    <div class="subscription-card__image">
      <img :src="subscription.image" :alt="subscription.title" />
    </div>

    <p class="subscription-card__title">
      {{ subscription.title }}
    </p>

    <button
      class="subscription-card__button"
      :class="{
        'subscription-card__button--active': subscription.subscribed,
      }"
      type="button"
      @click="subscriptionStore.toggleSubscription(subscription.site)"
      :aria-label="
        subscription.subscribed
          ? `Unsubscribe from ${subscription.site}`
          : `Subscribe to ${subscription.site}`
      "
    >
      <span
        v-if="subscription.subscribed"
        class="subscription-card__button-icon"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="currentColor" />
          <path
            d="M7 12.2L10.4 15.6L17.2 8.8"
            fill="none"
            stroke="#ffffff"
            stroke-width="2.8"
            stroke-linecap="square"
            stroke-linejoin="round"
          />
        </svg>
      </span>

      {{ subscription.subscribed ? 'Subscribed' : 'Subscribe' }}
    </button>
  </article>
</template>

<script setup lang="ts">
import { useSubscriptionStore } from '../store/subscriptionStore'

const subscriptionStore = useSubscriptionStore()

type SubscriptionCard = {
  site: string
  title: string
  image: string
  subscribed: boolean
}

defineProps<{
  subscription: SubscriptionCard
}>()
</script>

<style scoped lang="scss">
.subscription-card {
  width: 100%;
  max-width: var(--card-width);
  height: 327px;
  padding: var(--space-gap);
  box-sizing: border-box;
  background: var(--color-surface);
  border-radius: var(--radius-card);
  display: flex;
  flex-direction: column;
  gap: var(--space-gap-sm);
  overflow: hidden;
}

.subscription-card__image {
  width: 100%;
  height: 168px;
  border: 1px solid var(--color-page);
  box-sizing: border-box;
  overflow: hidden;
}

.subscription-card__image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.subscription-card__title {
  margin: 0;
  flex: 1;
  color: var(--color-text);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  font-weight: 400;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  max-height: 48px;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.subscription-card__button {
  align-self: flex-start;
  min-height: 32px;
  padding: 4px 12px;
  border: 0;
  border-radius: var(--radius-pill);
  background: var(--color-primary);
  color: var(--color-page);
  font: inherit;
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.subscription-card__button--active {
  background: var(--color-primary-soft);
  color: var(--color-primary);
  padding: 0 12px 0 0;
}

.subscription-card__button-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--color-primary);
  flex-shrink: 0;
}

.subscription-card__button-icon svg {
  width: 30px;
  height: 30px;
  display: block;
}
</style>
