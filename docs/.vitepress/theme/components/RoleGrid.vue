<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const props = defineProps<{ dir: string }>()
const { theme } = useData()

type Item = { text: string; link?: string; items?: Item[] }

function find(items: Item[] | undefined, dir: string): Item | undefined {
  for (const item of items ?? []) {
    if (item.link === dir) return item
    const found = find(item.items, dir)
    if (found) return found
  }
}

const cards = computed(() => {
  const sidebar = (theme.value.sidebar ?? {}) as Record<string, Item[]>
  const all = Object.values(sidebar).flat()
  const group = find(all, props.dir)
  return (group?.items ?? []).filter((i) => i.link)
})
</script>

<template>
  <div class="role-grid">
    <a v-for="card in cards" :key="card.link" class="role-card" :href="withBase(card.link!)">
      <span class="role-card__name">{{ card.text }}</span>
      <span class="role-card__arrow">→</span>
    </a>
  </div>
</template>
