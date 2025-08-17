<template>
  <div class="cake-grid">
    <div class="grid-container">
      <ProductCard 
        v-for="product in filteredProducts" 
        :key="product.id" 
        :product="product" 
      />
    </div>
    
    <div v-if="filteredProducts.length === 0" class="no-results">
      <h3>No cakes found</h3>
      <p>Try adjusting your filters or browse all categories.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ProductCard from './ProductCard.vue'

const props = defineProps({
  category: {
    type: String,
    default: 'all'
  }
})

const products = ref([
  {
    id: 'birthday-classic-chocolate',
    name: 'Classic Chocolate Birthday Cake',
    price: 35.99,
    image: '/cakes/birthday-chocolate.jpg',
    description: 'Rich chocolate cake with smooth chocolate buttercream frosting',
    category: 'birthday',
    sizes: ['6 inch', '8 inch', '10 inch'],
    flavors: ['Chocolate', 'Vanilla', 'Strawberry'],
    featured: true
  },
  {
    id: 'birthday-rainbow',
    name: 'Rainbow Layer Birthday Cake',
    price: 42.99,
    image: '/cakes/birthday-rainbow.jpg',
    description: 'Colorful layers of vanilla cake with rainbow buttercream',
    category: 'birthday',
    sizes: ['6 inch', '8 inch', '10 inch'],
    flavors: ['Vanilla', 'Funfetti', 'Strawberry'],
    featured: false
  },
  {
    id: 'wedding-classic-tiered',
    name: 'Classic Tiered Wedding Cake',
    price: 125.99,
    image: '/cakes/wedding-classic.jpg',
    description: 'Elegant three-tier cake with buttercream flowers and pearl details',
    category: 'wedding',
    sizes: ['2-tier', '3-tier', '4-tier'],
    flavors: ['Vanilla', 'Chocolate', 'Red Velvet', 'Lemon'],
    featured: true
  },
  {
    id: 'cupcakes-assorted',
    name: 'Assorted Cupcake Box',
    price: 24.99,
    image: '/cakes/cupcakes-assorted.jpg',
    description: 'Dozen assorted cupcakes with various flavors and decorations',
    category: 'cupcakes',
    sizes: ['6 pack', '12 pack', '24 pack'],
    flavors: ['Mixed', 'Chocolate Only', 'Vanilla Only'],
    featured: false
  },
  {
    id: 'cheesecake-classic',
    name: 'New York Style Cheesecake',
    price: 32.99,
    image: '/cakes/cheesecake-classic.jpg',
    description: 'Rich and creamy classic cheesecake with graham cracker crust',
    category: 'specialty',
    sizes: ['6 inch', '8 inch', '10 inch'],
    flavors: ['Plain', 'Strawberry', 'Blueberry', 'Chocolate'],
    featured: true
  },
  {
    id: 'anniversary-elegant',
    name: 'Elegant Anniversary Cake',
    price: 89.99,
    image: '/cakes/anniversary-elegant.jpg',
    description: 'Sophisticated two-tier cake with gold accents and fresh flowers',
    category: 'anniversary',
    sizes: ['2-tier', '3-tier'],
    flavors: ['Vanilla', 'Chocolate', 'Red Velvet', 'Champagne'],
    featured: false
  }
])

const filteredProducts = computed(() => {
  if (props.category === 'all' || !props.category) {
    return products.value
  }
  return products.value.filter(product => product.category === props.category)
})
</script>

<style scoped>
.cake-grid {
  margin: 2rem 0;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  padding: 1rem 0;
}

@media (max-width: 768px) {
  .grid-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

.no-results {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--vp-c-text-2);
}

.no-results h3 {
  margin: 0 0 1rem 0;
  color: var(--vp-c-text-1);
}

.no-results p {
  margin: 0;
}
</style>