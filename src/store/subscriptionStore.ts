//вся логика
// src/stores/subscriptionStore.ts
import { defineStore } from 'pinia'
import subscribeData from '../data/subscribe.json'

export type Subscription = {
  site: string
  subscribed: boolean
}

export const useSubscriptionStore = defineStore('subscription', {
  state: () => ({
    subscriptions: subscribeData as Subscription[],
    isModalOpen: false,
    previousFunPercent: 0,
    currentFunPercent: 0,
  }),

  getters: {
    totalCount: (state) => state.subscriptions.length,

    subscribedCount: (state) => state.subscriptions.filter((item) => item.subscribed).length,

    funPercent(): number {
      if (this.totalCount === 0) {
        return 0
      }

      return Math.round((this.subscribedCount / this.totalCount) * 100)
    },

    consoleJson: (state) =>
      state.subscriptions.map(({ site, subscribed }) => ({
        site,
        subscribed,
      })),

    funDifference(): number {
      return this.previousFunPercent - this.currentFunPercent
    },
  },

  actions: {
    toggleSubscription(site: string) {
      const previousFun = this.funPercent

      const subscription = this.subscriptions.find((item) => item.site === site)

      if (!subscription) {
        return
      }

      subscription.subscribed = !subscription.subscribed

      this.previousFunPercent = previousFun
      this.currentFunPercent = this.funPercent

      this.logCurrentState()
    },

    requestUnsubscribeFromAll() {
      this.previousFunPercent = this.funPercent
      this.currentFunPercent = 0
      this.openModal()
    },

    confirmUnsubscribeFromAll() {
      this.subscriptions.forEach((item) => {
        item.subscribed = false
      })

      this.currentFunPercent = this.funPercent

      this.logCurrentState()
      this.closeModal()
    },

    openModal() {
      this.isModalOpen = true
    },

    closeModal() {
      this.isModalOpen = false
    },

    logCurrentState() {
      console.log(JSON.stringify(this.consoleJson, null, 2))
    },
  },
})
