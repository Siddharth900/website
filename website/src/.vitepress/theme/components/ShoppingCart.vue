<template>
  <div>
    <!-- Cart Icon/Button -->
    <button 
      class="cart-toggle"
      @click="toggleCart"
      :class="{ 'has-items': cartItemCount > 0 }"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
      </svg>
      <span v-if="cartItemCount > 0" class="cart-badge">{{ cartItemCount }}</span>
    </button>

    <!-- Cart Overlay -->
    <div 
      v-if="isCartOpen" 
      class="cart-overlay" 
      @click="toggleCart"
    ></div>

    <!-- Cart Panel -->
    <div 
      class="cart-panel" 
      :class="{ 'cart-open': isCartOpen }"
    >
      <div class="cart-header">
        <h3>Shopping Cart</h3>
        <button class="cart-close" @click="toggleCart">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>

      <div class="cart-content">
        <div v-if="cartItems.length === 0" class="empty-cart">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" class="empty-cart-icon">
            <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
          </svg>
          <h4>Your cart is empty</h4>
          <p>Add some delicious cakes to get started!</p>
          <button class="browse-cakes-btn" @click="browseCakes">
            Browse Cakes
          </button>
        </div>

        <div v-else class="cart-items">
          <div 
            v-for="item in cartItems" 
            :key="item.cartId"
            class="cart-item"
          >
            <div class="item-image">
              <img :src="item.image" :alt="item.name" />
            </div>
            
            <div class="item-details">
              <h4 class="item-name">{{ item.name }}</h4>
              <div class="item-specs">
                <span>{{ item.selectedSize }}</span>
                <span>{{ item.selectedFlavor }}</span>
              </div>
              
              <div v-if="item.customizations" class="item-customizations">
                <div v-if="item.customizations.message" class="customization">
                  Message: "{{ item.customizations.message }}"
                </div>
                <div v-if="item.customizations.addons && item.customizations.addons.length > 0" class="customization">
                  Add-ons: {{ item.customizations.addons.map(a => a.name).join(', ') }}
                </div>
              </div>
              
              <div class="item-controls">
                <div class="quantity-controls">
                  <button 
                    class="quantity-btn" 
                    @click="updateQuantity(item.cartId, item.quantity - 1)"
                    :disabled="item.quantity <= 1"
                  >
                    -
                  </button>
                  <span class="quantity">{{ item.quantity }}</span>
                  <button 
                    class="quantity-btn" 
                    @click="updateQuantity(item.cartId, item.quantity + 1)"
                  >
                    +
                  </button>
                </div>
                
                <button 
                  class="remove-btn" 
                  @click="removeItem(item.cartId)"
                  title="Remove item"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                  </svg>
                </button>
              </div>
            </div>
            
            <div class="item-price">
              ${{ (item.price * item.quantity).toFixed(2) }}
            </div>
          </div>
        </div>
      </div>

      <div v-if="cartItems.length > 0" class="cart-footer">
        <div class="cart-summary">
          <div class="summary-row">
            <span>Subtotal:</span>
            <span>${{ formattedTotal }}</span>
          </div>
          <div class="summary-row">
            <span>Delivery:</span>
            <span>$5.99</span>
          </div>
          <div class="summary-row total">
            <span>Total:</span>
            <span>${{ (parseFloat(formattedTotal) + 5.99).toFixed(2) }}</span>
          </div>
        </div>
        
        <div class="cart-actions">
          <button class="clear-cart-btn" @click="clearCart">
            Clear Cart
          </button>
          <button class="checkout-btn" @click="proceedToCheckout">
            Checkout
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCart } from '../composables/useCart'

const {
  cartItems,
  isCartOpen,
  toggleCart,
  removeItem,
  updateQuantity,
  clearCart,
  cartItemCount,
  formattedTotal
} = useCart()

const browseCakes = () => {
  toggleCart()
  window.location.href = '/cakes/'
}

const proceedToCheckout = () => {
  window.location.href = '/checkout/'
}
</script>

<style scoped>
.cart-toggle {
  position: fixed;
  top: 1rem;
  right: 1rem;
  z-index: 1001;
  background: var(--vp-c-brand-1);
  color: white;
  border: none;
  border-radius: 50%;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s;
  position: relative;
}

.cart-toggle:hover {
  background: var(--vp-c-brand-2);
  transform: scale(1.05);
}

.cart-toggle.has-items {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  50% {
    box-shadow: 0 4px 20px var(--vp-c-brand-1);
  }
  100% {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #ff4444;
  color: white;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 600;
}

.cart-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

.cart-panel {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 400px;
  max-width: 90vw;
  background: var(--vp-c-bg);
  border-left: 1px solid var(--vp-c-border);
  z-index: 1000;
  transform: translateX(100%);
  transition: transform 0.3s ease;
  display: flex;
  flex-direction: column;
}

.cart-panel.cart-open {
  transform: translateX(0);
}

.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  border-bottom: 1px solid var(--vp-c-border);
}

.cart-header h3 {
  margin: 0;
  color: var(--vp-c-text-1);
}

.cart-close {
  background: none;
  border: none;
  color: var(--vp-c-text-2);
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background 0.3s;
}

.cart-close:hover {
  background: var(--vp-c-bg-alt);
}

.cart-content {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}

.empty-cart {
  text-align: center;
  padding: 3rem 1rem;
  color: var(--vp-c-text-2);
}

.empty-cart-icon {
  opacity: 0.3;
  margin-bottom: 1rem;
}

.empty-cart h4 {
  margin: 0 0 0.5rem 0;
  color: var(--vp-c-text-1);
}

.empty-cart p {
  margin: 0 0 2rem 0;
}

.browse-cakes-btn {
  background: var(--vp-c-brand-1);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.browse-cakes-btn:hover {
  background: var(--vp-c-brand-2);
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.item-image {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  border-radius: 8px;
  overflow: hidden;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-details {
  flex: 1;
  min-width: 0;
}

.item-name {
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.item-specs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.item-specs span {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

.item-customizations {
  margin-bottom: 0.75rem;
}

.customization {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.25rem;
}

.item-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity-btn {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  color: var(--vp-c-text-1);
  width: 28px;
  height: 28px;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.quantity-btn:hover:not(:disabled) {
  background: var(--vp-c-bg-alt);
}

.quantity-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity {
  font-weight: 600;
  min-width: 20px;
  text-align: center;
}

.remove-btn {
  background: none;
  border: none;
  color: var(--vp-c-text-3);
  cursor: pointer;
  padding: 0.25rem;
  border-radius: 4px;
  transition: color 0.3s;
}

.remove-btn:hover {
  color: #ff4444;
}

.item-price {
  flex-shrink: 0;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  align-self: flex-start;
}

.cart-footer {
  border-top: 1px solid var(--vp-c-border);
  padding: 1.5rem;
}

.cart-summary {
  margin-bottom: 1.5rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  color: var(--vp-c-text-2);
}

.summary-row.total {
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--vp-c-text-1);
  border-top: 1px solid var(--vp-c-border);
  padding-top: 0.75rem;
  margin-top: 0.75rem;
}

.cart-actions {
  display: flex;
  gap: 1rem;
}

.clear-cart-btn,
.checkout-btn {
  flex: 1;
  padding: 0.75rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.clear-cart-btn {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  border: 2px solid var(--vp-c-border);
}

.clear-cart-btn:hover {
  background: var(--vp-c-bg-elv);
}

.checkout-btn {
  background: var(--vp-c-brand-1);
  color: white;
}

.checkout-btn:hover {
  background: var(--vp-c-brand-2);
}
</style>