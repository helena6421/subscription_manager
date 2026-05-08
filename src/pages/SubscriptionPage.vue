//здесь подключаем все компоненты
<template>
  <div class="subscription-page">
    <Sidebar />
    <main class="subscription-page__main">
      <SubscriptionGrid />
    </main>
    <ConfirmModal v-if="subscriptionStore.isModalOpen" />
  </div>
</template>

<script setup lang="ts">
import Sidebar from '../components/Sidebar.vue'
import SubscriptionGrid from '../components/SubscriptionGrid.vue'
import ConfirmModal from '../components/ConfirmModal.vue'
import { useSubscriptionStore } from '../store/subscriptionStore'

const subscriptionStore = useSubscriptionStore()
</script>

<style scoped lang="scss">
.subscription-page {
  display: grid;
  grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
  min-height: 100vh;
  background: var(--color-page);
}

.subscription-page__main {
  padding: 128px clamp(24px, 6.6vw, 128px) 80px;
  min-width: 0;
}

@media (max-width: 900px) {
  .subscription-page {
    display: flex;
    flex-direction: column;
  }

  .subscription-page__main {
    order: 2;
    padding: 32px 20px 48px;
  }
}
</style>
