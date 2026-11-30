import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import CampBadge from './components/CampBadge.vue'
import RoleGrid from './components/RoleGrid.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('CampBadge', CampBadge)
    app.component('RoleGrid', RoleGrid)
  }
} satisfies Theme
