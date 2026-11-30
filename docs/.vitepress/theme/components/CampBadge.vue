<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ camp: string }>()

const camps: Record<string, { label: string; icon: string }> = {
  justice: { label: 'Justice League', icon: '🛡️' },
  villains: { label: 'Villains', icon: '💀' },
  legion: { label: 'Legion of Doom', icon: '⚡' },
  neutre: { label: 'Neutre', icon: '⚖️' },
  lyoko: { label: 'Lyoko Guerriers', icon: '🌐' },
  solo: { label: 'Solo', icon: '🎭' },
  xana: { label: 'XANA', icon: '👁️' }
}

const info = computed(() => camps[props.camp] ?? { label: props.camp, icon: '❔' })
</script>

<template>
  <span class="camp-pill" :class="camp">{{ info.icon }} {{ info.label }}</span>
</template>
