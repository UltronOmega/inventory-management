<template>
  <button
    class="theme-toggle"
    @click="toggleTheme"
    :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    aria-label="Toggle dark/light mode"
  >
    <svg v-if="isDark" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="theme-icon sun-icon">
      <!-- Sun icon for dark mode (showing you can switch to light) -->
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
    <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="theme-icon moon-icon">
      <!-- Moon icon for light mode (showing you can switch to dark) -->
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  </button>
</template>

<script>
import { computed } from 'vue'
import { useTheme } from '../composables/useTheme'

export default {
  name: 'ThemeToggle',
  setup() {
    const { isDark, toggleTheme } = useTheme()

    return {
      isDark: computed(() => isDark.value),
      toggleTheme
    }
  }
}
</script>

<style scoped>
.theme-toggle {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid rgba(71, 85, 105, 0.3);
  background: rgba(71, 85, 105, 0.1);
  color: #94a3b8;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  position: relative;
}

.theme-toggle:hover {
  background: rgba(71, 85, 105, 0.2);
  color: #cbd5e1;
  border-color: rgba(71, 85, 105, 0.5);
}

.theme-toggle:active {
  transform: scale(0.95);
}

.theme-icon {
  width: 18px;
  height: 18px;
  stroke: currentColor;
  stroke-width: 2;
  fill: none;
  transition: all 0.3s ease;
}

.sun-icon {
  animation: rotate-in 0.3s ease-out;
}

.moon-icon {
  animation: rotate-in 0.3s ease-out;
}

@keyframes rotate-in {
  from {
    transform: rotate(-180deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
</style>
