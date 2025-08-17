<template>
  <div class="cake-customizer" id="cake-customizer">
    <div class="customizer-container">
      <!-- Cake Preview -->
      <div class="cake-preview">
        <div class="preview-image">
          <img :src="previewImage" :alt="cakeConfig.name" />
          <div class="customization-overlay">
            <div v-if="cakeConfig.message" class="custom-message">
              {{ cakeConfig.message }}
            </div>
          </div>
        </div>
        <div class="preview-info">
          <h3>{{ cakeConfig.name }}</h3>
          <div class="price-breakdown">
            <div class="price-item">
              <span>Base Price ({{ cakeConfig.size }}):</span>
              <span>${{ basePrice.toFixed(2) }}</span>
            </div>
            <div v-for="addon in selectedAddons" :key="addon.id" class="price-item">
              <span>{{ addon.name }}:</span>
              <span>+${{ addon.price.toFixed(2) }}</span>
            </div>
            <div class="price-total">
              <span>Total:</span>
              <span>${{ totalPrice.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Customization Options -->
      <div class="customization-panel">
        <div class="customization-step">
          <h3>1. Choose Your Base</h3>
          <div class="option-grid">
            <div class="option-group">
              <label>Size:</label>
              <div class="size-options">
                <button 
                  v-for="size in sizeOptions" 
                  :key="size.id"
                  :class="['size-option', { active: cakeConfig.size === size.name }]"
                  @click="selectSize(size)"
                >
                  <span class="size-name">{{ size.name }}</span>
                  <span class="size-serves">Serves {{ size.serves }}</span>
                  <span class="size-price">${{ size.price }}</span>
                </button>
              </div>
            </div>

            <div class="option-group">
              <label>Flavor:</label>
              <select v-model="cakeConfig.flavor" class="flavor-select">
                <option v-for="flavor in flavorOptions" :key="flavor" :value="flavor">
                  {{ flavor }}
                </option>
              </select>
            </div>
          </div>
        </div>

        <div class="customization-step">
          <h3>2. Choose Your Style</h3>
          <div class="style-grid">
            <button 
              v-for="style in styleOptions" 
              :key="style.id"
              :class="['style-option', { active: cakeConfig.style === style.id }]"
              @click="selectStyle(style)"
            >
              <img :src="style.image" :alt="style.name" />
              <span class="style-name">{{ style.name }}</span>
              <span class="style-description">{{ style.description }}</span>
            </button>
          </div>
        </div>

        <div class="customization-step">
          <h3>3. Add Personal Touches</h3>
          
          <div class="option-group">
            <label>Custom Message:</label>
            <input 
              v-model="cakeConfig.message" 
              type="text" 
              placeholder="Happy Birthday John!"
              maxlength="50"
              class="message-input"
            />
            <small>{{ cakeConfig.message.length }}/50 characters</small>
          </div>

          <div class="option-group">
            <label>Color Theme:</label>
            <div class="color-grid">
              <button 
                v-for="color in colorOptions" 
                :key="color.id"
                :class="['color-option', { active: cakeConfig.color === color.id }]"
                :style="{ backgroundColor: color.primary }"
                @click="selectColor(color)"
              >
                <span class="color-name">{{ color.name }}</span>
              </button>
            </div>
          </div>

          <div class="option-group">
            <label>Add-ons:</label>
            <div class="addon-grid">
              <label 
                v-for="addon in addonOptions" 
                :key="addon.id"
                class="addon-option"
              >
                <input 
                  type="checkbox" 
                  :value="addon" 
                  v-model="selectedAddons" 
                />
                <div class="addon-info">
                  <span class="addon-name">{{ addon.name }}</span>
                  <span class="addon-description">{{ addon.description }}</span>
                  <span class="addon-price">+${{ addon.price.toFixed(2) }}</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div class="customization-step">
          <h3>4. Delivery Options</h3>
          <div class="option-group">
            <label>Delivery Date:</label>
            <input 
              v-model="cakeConfig.deliveryDate" 
              type="date" 
              :min="minDeliveryDate"
              class="date-input"
            />
          </div>

          <div class="option-group">
            <label>Delivery Time:</label>
            <select v-model="cakeConfig.deliveryTime" class="time-select">
              <option v-for="time in timeSlots" :key="time" :value="time">
                {{ time }}
              </option>
            </select>
          </div>
        </div>

        <div class="order-actions">
          <button class="add-to-cart-btn" @click="addToCart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
            Add to Cart - ${{ totalPrice.toFixed(2) }}
          </button>
          <button class="save-design-btn" @click="saveDesign">
            Save Design
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useCart } from '../composables/useCart'

const { addItem } = useCart()

// Cake configuration
const cakeConfig = ref({
  name: 'Custom Cake',
  size: '8 inch',
  flavor: 'Vanilla',
  style: 'classic',
  message: '',
  color: 'pink',
  deliveryDate: '',
  deliveryTime: '10:00 AM - 12:00 PM'
})

const selectedAddons = ref([])

// Options data
const sizeOptions = ref([
  { id: 1, name: '6 inch', serves: '6-8', price: 25 },
  { id: 2, name: '8 inch', serves: '10-12', price: 35 },
  { id: 3, name: '10 inch', serves: '15-20', price: 45 },
  { id: 4, name: '12 inch', serves: '25-30', price: 55 }
])

const flavorOptions = ref([
  'Vanilla', 'Chocolate', 'Red Velvet', 'Lemon', 'Strawberry', 
  'Funfetti', 'Cookies & Cream', 'Salted Caramel'
])

const styleOptions = ref([
  {
    id: 'classic',
    name: 'Classic',
    description: 'Timeless elegance',
    image: '/styles/classic.jpg'
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean and contemporary',
    image: '/styles/modern.jpg'
  },
  {
    id: 'whimsical',
    name: 'Whimsical',
    description: 'Fun and playful',
    image: '/styles/whimsical.jpg'
  },
  {
    id: 'rustic',
    name: 'Rustic',
    description: 'Natural and organic',
    image: '/styles/rustic.jpg'
  }
])

const colorOptions = ref([
  { id: 'pink', name: 'Pink', primary: '#FFB6C1' },
  { id: 'blue', name: 'Blue', primary: '#87CEEB' },
  { id: 'purple', name: 'Purple', primary: '#DDA0DD' },
  { id: 'green', name: 'Green', primary: '#98FB98' },
  { id: 'yellow', name: 'Yellow', primary: '#FFFFE0' },
  { id: 'white', name: 'White', primary: '#FFFFFF' }
])

const addonOptions = ref([
  { id: 1, name: 'Fresh Berries', description: 'Seasonal mixed berries', price: 8 },
  { id: 2, name: 'Chocolate Drizzle', description: 'Rich chocolate sauce', price: 5 },
  { id: 3, name: 'Edible Flowers', description: 'Beautiful sugar flowers', price: 12 },
  { id: 4, name: 'Gold Leaf', description: 'Elegant gold accents', price: 15 },
  { id: 5, name: 'Custom Topper', description: 'Personalized cake topper', price: 20 },
  { id: 6, name: 'Extra Layers', description: 'Additional cake layer', price: 18 }
])

const timeSlots = ref([
  '9:00 AM - 11:00 AM',
  '10:00 AM - 12:00 PM',
  '12:00 PM - 2:00 PM',
  '2:00 PM - 4:00 PM',
  '4:00 PM - 6:00 PM',
  '6:00 PM - 8:00 PM'
])

// Computed properties
const basePrice = computed(() => {
  const selectedSize = sizeOptions.value.find(size => size.name === cakeConfig.value.size)
  return selectedSize ? selectedSize.price : 35
})

const totalPrice = computed(() => {
  const addonTotal = selectedAddons.value.reduce((total, addon) => total + addon.price, 0)
  return basePrice.value + addonTotal
})

const previewImage = computed(() => {
  return `/cakes/custom-${cakeConfig.value.style}-${cakeConfig.value.color}.jpg`
})

const minDeliveryDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})

// Methods
const selectSize = (size) => {
  cakeConfig.value.size = size.name
}

const selectStyle = (style) => {
  cakeConfig.value.style = style.id
}

const selectColor = (color) => {
  cakeConfig.value.color = color.id
}

const addToCart = () => {
  const customCake = {
    id: `custom-${Date.now()}`,
    name: cakeConfig.value.name,
    price: totalPrice.value,
    image: previewImage.value,
    description: `Custom ${cakeConfig.value.flavor} cake`,
    category: 'custom',
    selectedSize: cakeConfig.value.size,
    selectedFlavor: cakeConfig.value.flavor,
    customizations: {
      style: cakeConfig.value.style,
      message: cakeConfig.value.message,
      color: cakeConfig.value.color,
      addons: selectedAddons.value,
      deliveryDate: cakeConfig.value.deliveryDate,
      deliveryTime: cakeConfig.value.deliveryTime
    }
  }
  
  addItem(customCake)
}

const saveDesign = () => {
  // Save design for later
  localStorage.setItem('savedCakeDesign', JSON.stringify({
    config: cakeConfig.value,
    addons: selectedAddons.value
  }))
  alert('Design saved! You can load it later.')
}

// Initialize
onMounted(() => {
  cakeConfig.value.deliveryDate = minDeliveryDate.value
})
</script>

<style scoped>
.cake-customizer {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 0;
}

.customizer-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

@media (max-width: 768px) {
  .customizer-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

/* Cake Preview */
.cake-preview {
  position: sticky;
  top: 2rem;
  height: fit-content;
}

.preview-image {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 1.5rem;
}

.preview-image img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.customization-overlay {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
}

.custom-message {
  background: rgba(255, 255, 255, 0.9);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.preview-info h3 {
  margin: 0 0 1rem 0;
  color: var(--vp-c-text-1);
}

.price-breakdown {
  background: var(--vp-c-bg-soft);
  padding: 1.5rem;
  border-radius: 8px;
}

.price-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  color: var(--vp-c-text-2);
}

.price-total {
  display: flex;
  justify-content: space-between;
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--vp-c-brand-1);
  border-top: 1px solid var(--vp-c-border);
  padding-top: 0.75rem;
  margin-top: 0.75rem;
}

/* Customization Panel */
.customization-step {
  margin-bottom: 2.5rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--vp-c-border);
}

.customization-step:last-child {
  border-bottom: none;
}

.customization-step h3 {
  margin: 0 0 1.5rem 0;
  color: var(--vp-c-text-1);
}

.option-group {
  margin-bottom: 1.5rem;
}

.option-group label {
  display: block;
  margin-bottom: 0.75rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

/* Size Options */
.size-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}

.size-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  border: 2px solid var(--vp-c-border);
  border-radius: 8px;
  background: var(--vp-c-bg);
  cursor: pointer;
  transition: all 0.3s;
}

.size-option:hover,
.size-option.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.size-name {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.size-serves {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.25rem;
}

.size-price {
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

/* Style Options */
.style-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.style-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  border: 2px solid var(--vp-c-border);
  border-radius: 8px;
  background: var(--vp-c-bg);
  cursor: pointer;
  transition: all 0.3s;
}

.style-option:hover,
.style-option.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.style-option img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 50%;
  margin-bottom: 0.75rem;
}

.style-name {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.style-description {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  text-align: center;
}

/* Color Options */
.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 1rem;
}

.color-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  border: 3px solid transparent;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s;
  min-height: 80px;
  justify-content: center;
}

.color-option:hover,
.color-option.active {
  border-color: var(--vp-c-brand-1);
  transform: scale(1.1);
}

.color-name {
  font-size: 0.8rem;
  font-weight: 600;
  margin-top: 0.5rem;
  color: var(--vp-c-text-1);
  text-shadow: 0 0 3px rgba(255, 255, 255, 0.8);
}

/* Add-ons */
.addon-grid {
  display: grid;
  gap: 1rem;
}

.addon-option {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.addon-option:hover {
  background: var(--vp-c-bg-soft);
}

.addon-option input[type="checkbox"] {
  margin: 0;
}

.addon-info {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.addon-name {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.addon-description {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.25rem;
}

.addon-price {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

/* Form Controls */
.flavor-select,
.date-input,
.time-select,
.message-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--vp-c-border);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 1rem;
}

.message-input + small {
  color: var(--vp-c-text-3);
  font-size: 0.8rem;
  margin-top: 0.25rem;
  display: block;
}

/* Order Actions */
.order-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.add-to-cart-btn,
.save-design-btn {
  flex: 1;
  padding: 1rem 2rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 1rem;
}

.add-to-cart-btn {
  background: var(--vp-c-brand-1);
  color: white;
}

.add-to-cart-btn:hover {
  background: var(--vp-c-brand-2);
}

.save-design-btn {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  border: 2px solid var(--vp-c-border);
}

.save-design-btn:hover {
  background: var(--vp-c-bg-elv);
}
</style>