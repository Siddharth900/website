<template>
  <div class="product-card">
    <div class="product-image">
      <img :src="product.image" :alt="product.name" />
      <div class="product-overlay">
        <button class="quick-view-btn" @click="showQuickView = true">
          Quick View
        </button>
      </div>
    </div>
    
    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-description">{{ product.description }}</p>
      
      <div class="product-options">
        <div class="option-group">
          <label>Size:</label>
          <select v-model="selectedSize">
            <option v-for="size in product.sizes" :key="size" :value="size">
              {{ size }}
            </option>
          </select>
        </div>
        
        <div class="option-group">
          <label>Flavor:</label>
          <select v-model="selectedFlavor">
            <option v-for="flavor in product.flavors" :key="flavor" :value="flavor">
              {{ flavor }}
            </option>
          </select>
        </div>
      </div>
      
      <div class="product-pricing">
        <span class="price">${{ product.price }}</span>
        <span class="price-note">Starting price</span>
      </div>
      
      <div class="product-actions">
        <button class="add-to-cart-btn" @click="addToCart">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
          </svg>
          Add to Cart
        </button>
        <button class="customize-btn" @click="customize">
          Customize
        </button>
      </div>
    </div>
    
    <!-- Quick View Modal -->
    <div v-if="showQuickView" class="modal-overlay" @click="showQuickView = false">
      <div class="modal-content" @click.stop>
        <button class="modal-close" @click="showQuickView = false">&times;</button>
        <img :src="product.image" :alt="product.name" class="modal-image" />
        <div class="modal-info">
          <h2>{{ product.name }}</h2>
          <p>{{ product.description }}</p>
          <div class="modal-price">${{ product.price }}</div>
          <button class="modal-customize-btn" @click="customize">
            Customize This Cake
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCart } from '../composables/useCart'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const { addItem } = useCart()
const showQuickView = ref(false)
const selectedSize = ref(props.product.sizes[0])
const selectedFlavor = ref(props.product.flavors[0])

const addToCart = () => {
  addItem({
    ...props.product,
    selectedSize: selectedSize.value,
    selectedFlavor: selectedFlavor.value,
    quantity: 1
  })
}

const customize = () => {
  // Navigate to customization page with product as base
  window.location.href = `/customize/?base=${props.product.id}`
}
</script>

<style scoped>
.product-card {
  background: var(--vp-c-bg);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.product-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.product-card:hover .product-overlay {
  opacity: 1;
}

.quick-view-btn {
  background: white;
  color: var(--vp-c-brand-1);
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
}

.product-info {
  padding: 1.5rem;
}

.product-name {
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.product-description {
  margin: 0 0 1rem 0;
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  line-height: 1.4;
}

.product-options {
  margin-bottom: 1rem;
}

.option-group {
  margin-bottom: 0.75rem;
}

.option-group label {
  display: block;
  margin-bottom: 0.25rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--vp-c-text-1);
}

.option-group select {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid var(--vp-c-border);
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}

.product-pricing {
  margin-bottom: 1rem;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.price-note {
  display: block;
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  margin-top: 0.25rem;
}

.product-actions {
  display: flex;
  gap: 0.75rem;
}

.add-to-cart-btn, .customize-btn {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.add-to-cart-btn {
  background: var(--vp-c-brand-1);
  color: white;
}

.add-to-cart-btn:hover {
  background: var(--vp-c-brand-2);
}

.customize-btn {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  border: 2px solid var(--vp-c-border);
}

.customize-btn:hover {
  background: var(--vp-c-bg-elv);
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: var(--vp-c-bg);
  border-radius: 12px;
  max-width: 600px;
  max-height: 80vh;
  overflow: auto;
  position: relative;
  display: flex;
  flex-direction: column;
}

.modal-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: var(--vp-c-text-1);
  z-index: 1;
}

.modal-image {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.modal-info {
  padding: 2rem;
}

.modal-info h2 {
  margin: 0 0 1rem 0;
  color: var(--vp-c-text-1);
}

.modal-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  margin: 1rem 0;
}

.modal-customize-btn {
  background: var(--vp-c-brand-1);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
}

.modal-customize-btn:hover {
  background: var(--vp-c-brand-2);
}
</style>