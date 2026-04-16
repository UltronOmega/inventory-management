import { ref, computed, watch } from 'vue'

// Load saved theme from localStorage, default to 'light'
const savedTheme = localStorage.getItem('app-theme') || 'light'
const currentTheme = ref(savedTheme)

export function useTheme() {
  const isDark = computed(() => currentTheme.value === 'dark')

  const toggleTheme = () => {
    currentTheme.value = isDark.value ? 'light' : 'dark'
  }

  const setTheme = (theme) => {
    if (['light', 'dark'].includes(theme)) {
      currentTheme.value = theme
    }
  }

  // Watch for changes and persist to localStorage and DOM
  watch(
    currentTheme,
    (newTheme) => {
      localStorage.setItem('app-theme', newTheme)
      // Apply theme to document root for CSS
      document.documentElement.setAttribute('data-theme', newTheme)
      document.body.className = newTheme === 'dark' ? 'dark-mode' : 'light-mode'
    },
    { immediate: true }
  )

  return {
    currentTheme: computed(() => currentTheme.value),
    isDark,
    toggleTheme,
    setTheme
  }
}
