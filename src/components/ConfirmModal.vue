<template>
  <div class="modal-overlay">
    <div
      class="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      aria-describedby="confirm-modal-description"
    >
      <div class="modal__header">
        <h2 id="confirm-modal-title" class="modal__title">Are you sure?</h2>
        <button
          class="modal__close"
          type="button"
          aria-label="Close modal"
          @click="subscriptionStore.closeModal"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6.4 5 5 6.4l5.6 5.6L5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6 6.4 5Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>

      <p class="modal__text" id="confirm-modal-description">
        Please confirm that you want to unsubscribe from all and lose
        {{ subscriptionStore.funDifference }}% fun.
      </p>
      <button
        class="modal__confirm"
        type="button"
        @click="subscriptionStore.confirmUnsubscribeFromAll"
      >
        Affirmative
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSubscriptionStore } from '../store/subscriptionStore'
const subscriptionStore = useSubscriptionStore()
</script>

<style scoped lang="scss">
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.modal {
  width: 512px;
  background-color: var(--color-surface);
  border-radius: var(--radius-card);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.2);
  overflow: hidden;
}

.modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
}

.modal__title {
  margin: 0;
  color: var(--color-brand-dark);
  font-size: 20px;
  line-height: 28px;
  font-weight: 400;
}

.modal__close {
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.modal__close svg {
  width: 20px;
  height: 20px;
}

.modal__text {
  padding: 0 24px 20px;
  color: var(--color-text-muted);
  font-size: var(--font-size-md);
  line-height: var(--line-height-md);
}

.modal__confirm {
  margin: 16px 24px 24px auto;
  display: block;
  padding: 10px 16px;
  border: 0;
  background-color: var(--color-primary);
  color: var(--color-surface);
  border-radius: var(--radius-button);
  font: inherit;
  cursor: pointer;
}
</style>
