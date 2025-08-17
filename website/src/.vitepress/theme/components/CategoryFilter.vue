<template>
  <div class="category-filter">
    <div class="filter-tabs">
      <button 
        v-for="category in categories" 
        :key="category.id"
        :class="['filter-tab', { active: activeCategory === category.id }]"
        @click="setActiveCategory(category.id)"
      >
        <span class="category-icon">{{ category.icon }}</span>
        <span class="category-name">{{ category.name }}</span>
        <span class="category-count">({{ category.count }})</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, emit } from 'vue'

const emit = defineEmits(['categoryChange'])

const activeCategory = ref('all')

const categories = ref([
  { id: 'all', name: 'All Cakes', icon: '🍰', count: 15 },
  { id: 'birthday', name: 'Birthday', icon: '🎂', count: 6 },
  { id: 'wedding', name: 'Wedding', icon: '💒', count: 4 },
  { id: 'anniversary', name: 'Anniversary', icon: '💕', count: 2 },
  { id: 'cupcakes', name: 'Cupcakes', icon: '🧁', count: 8 },
  { id: 'specialty', name: 'Specialty', icon: '✨', count: 5 }
])

const setActiveCategory = (categoryId) => {
  activeCategory.value = categoryId
  emit('categoryChange', categoryId)
}
</script>

<style scoped>
.category-filter {
  margin: 2rem 0;
  padding: 1rem 0;
  border-bottom: 1px solid var(--vp-c-border);
}

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
}

.filter-tab {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border: 2px solid var(--vp-c-border);
  border-radius: 25px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
  font-size: 0.9rem;
}

.filter-tab:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.filter-tab.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: white;
}

.category-icon {
  font-size: 1.2rem;
}

.category-name {
  font-weight: 600;
}

.category-count {
  opacity: 0.7;
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .filter-tabs {
    justify-content: flex-start;
    overflow-x: auto;
    padding-bottom: 0.5rem;
  }
  
  .filter-tab {
    flex-shrink: 0;
    padding: 0.5rem 1rem;
    font-size: 0.8rem;
  }
}
</style>