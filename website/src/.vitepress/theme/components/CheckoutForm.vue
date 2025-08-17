<template>
  <div class="checkout-form">
    <div class="checkout-container">
      <!-- Order Summary -->
      <div class="order-summary">
        <h3>Order Summary</h3>
        
        <div v-if="cartItems.length === 0" class="empty-cart-checkout">
          <p>Your cart is empty.</p>
          <a href="/cakes/" class="browse-link">Browse our cakes</a>
        </div>
        
        <div v-else>
          <div class="order-items">
            <div v-for="item in cartItems" :key="item.cartId" class="order-item">
              <div class="item-image">
                <img :src="item.image" :alt="item.name" />
              </div>
              <div class="item-details">
                <h4>{{ item.name }}</h4>
                <div class="item-specs">
                  <span>{{ item.selectedSize }}</span>
                  <span>{{ item.selectedFlavor }}</span>
                </div>
                <div v-if="item.customizations?.message" class="custom-message">
                  Message: "{{ item.customizations.message }}"
                </div>
                <div class="item-quantity">
                  Quantity: {{ item.quantity }}
                </div>
              </div>
              <div class="item-price">
                ${{ (item.price * item.quantity).toFixed(2) }}
              </div>
            </div>
          </div>
          
          <div class="order-totals">
            <div class="total-row">
              <span>Subtotal:</span>
              <span>${{ formattedTotal }}</span>
            </div>
            <div class="total-row">
              <span>Delivery ({{ deliveryOption }}):</span>
              <span>${{ deliveryFee.toFixed(2) }}</span>
            </div>
            <div class="total-row">
              <span>Tax (8.5%):</span>
              <span>${{ taxAmount.toFixed(2) }}</span>
            </div>
            <div class="total-row final-total">
              <span>Total:</span>
              <span>${{ finalTotal.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Checkout Form -->
      <div class="checkout-details">
        <form @submit.prevent="submitOrder">
          <!-- Customer Information -->
          <div class="form-section">
            <h3>Contact Information</h3>
            <div class="form-row">
              <div class="form-group">
                <label for="firstName">First Name *</label>
                <input 
                  id="firstName"
                  v-model="customerInfo.firstName" 
                  type="text" 
                  required 
                />
              </div>
              <div class="form-group">
                <label for="lastName">Last Name *</label>
                <input 
                  id="lastName"
                  v-model="customerInfo.lastName" 
                  type="text" 
                  required 
                />
              </div>
            </div>
            
            <div class="form-group">
              <label for="email">Email Address *</label>
              <input 
                id="email"
                v-model="customerInfo.email" 
                type="email" 
                required 
              />
            </div>
            
            <div class="form-group">
              <label for="phone">Phone Number *</label>
              <input 
                id="phone"
                v-model="customerInfo.phone" 
                type="tel" 
                required 
              />
            </div>
          </div>
          
          <!-- Delivery Information -->
          <div class="form-section">
            <h3>Delivery Information</h3>
            
            <div class="delivery-options">
              <label class="delivery-option">
                <input 
                  type="radio" 
                  value="standard" 
                  v-model="deliveryOption"
                />
                <div class="option-content">
                  <strong>Standard Delivery</strong>
                  <span>2-3 hours - $5.99</span>
                </div>
              </label>
              
              <label class="delivery-option">
                <input 
                  type="radio" 
                  value="express" 
                  v-model="deliveryOption"
                />
                <div class="option-content">
                  <strong>Express Delivery</strong>
                  <span>1 hour - $12.99</span>
                </div>
              </label>
              
              <label class="delivery-option">
                <input 
                  type="radio" 
                  value="scheduled" 
                  v-model="deliveryOption"
                />
                <div class="option-content">
                  <strong>Scheduled Delivery</strong>
                  <span>Choose date & time - Free over $75</span>
                </div>
              </label>
            </div>
            
            <div v-if="deliveryOption === 'scheduled'" class="scheduled-delivery">
              <div class="form-row">
                <div class="form-group">
                  <label for="deliveryDate">Delivery Date *</label>
                  <input 
                    id="deliveryDate"
                    v-model="scheduledDate" 
                    type="date" 
                    :min="minDeliveryDate"
                    required 
                  />
                </div>
                <div class="form-group">
                  <label for="deliveryTime">Delivery Time *</label>
                  <select id="deliveryTime" v-model="scheduledTime" required>
                    <option v-for="time in timeSlots" :key="time" :value="time">
                      {{ time }}
                    </option>
                  </select>
                </div>
              </div>
            </div>
            
            <div class="form-group">
              <label for="address">Delivery Address *</label>
              <input 
                id="address"
                v-model="deliveryInfo.address" 
                type="text" 
                placeholder="123 Main Street"
                required 
              />
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label for="city">City *</label>
                <input 
                  id="city"
                  v-model="deliveryInfo.city" 
                  type="text" 
                  required 
                />
              </div>
              <div class="form-group">
                <label for="state">State *</label>
                <input 
                  id="state"
                  v-model="deliveryInfo.state" 
                  type="text" 
                  required 
                />
              </div>
              <div class="form-group">
                <label for="zipCode">ZIP Code *</label>
                <input 
                  id="zipCode"
                  v-model="deliveryInfo.zipCode" 
                  type="text" 
                  required 
                />
              </div>
            </div>
            
            <div class="form-group">
              <label for="specialInstructions">Special Instructions</label>
              <textarea 
                id="specialInstructions"
                v-model="deliveryInfo.specialInstructions" 
                rows="3"
                placeholder="Any special delivery instructions, dietary requirements, or custom requests..."
              ></textarea>
            </div>
          </div>
          
          <!-- Payment Information -->
          <div class="form-section">
            <h3>Payment Information</h3>
            
            <div class="payment-methods">
              <label class="payment-method">
                <input 
                  type="radio" 
                  value="card" 
                  v-model="paymentMethod"
                />
                <div class="method-content">
                  <strong>Credit Card</strong>
                  <div class="card-icons">
                    💳 Visa, MasterCard, Amex
                  </div>
                </div>
              </label>
              
              <label class="payment-method">
                <input 
                  type="radio" 
                  value="paypal" 
                  v-model="paymentMethod"
                />
                <div class="method-content">
                  <strong>PayPal</strong>
                  <span>Pay with your PayPal account</span>
                </div>
              </label>
            </div>
            
            <div v-if="paymentMethod === 'card'" class="card-details">
              <div class="form-group">
                <label for="cardNumber">Card Number *</label>
                <input 
                  id="cardNumber"
                  v-model="cardInfo.number" 
                  type="text" 
                  placeholder="1234 5678 9012 3456"
                  maxlength="19"
                  @input="formatCardNumber"
                  required 
                />
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="expiryDate">Expiry Date *</label>
                  <input 
                    id="expiryDate"
                    v-model="cardInfo.expiry" 
                    type="text" 
                    placeholder="MM/YY"
                    maxlength="5"
                    @input="formatExpiry"
                    required 
                  />
                </div>
                <div class="form-group">
                  <label for="cvv">CVV *</label>
                  <input 
                    id="cvv"
                    v-model="cardInfo.cvv" 
                    type="text" 
                    placeholder="123"
                    maxlength="4"
                    required 
                  />
                </div>
              </div>
              
              <div class="form-group">
                <label for="cardName">Name on Card *</label>
                <input 
                  id="cardName"
                  v-model="cardInfo.name" 
                  type="text" 
                  required 
                />
              </div>
            </div>
          </div>
          
          <!-- Order Actions -->
          <div class="order-actions">
            <button 
              type="submit" 
              class="place-order-btn"
              :disabled="!canPlaceOrder || isProcessing"
            >
              <span v-if="isProcessing">Processing...</span>
              <span v-else>Place Order - ${{ finalTotal.toFixed(2) }}</span>
            </button>
            
            <div class="security-notice">
              🔒 Your payment information is secure and encrypted
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useCart } from '../composables/useCart'

const { cartItems, formattedTotal, clearCart } = useCart()

// Form data
const customerInfo = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
})

const deliveryInfo = ref({
  address: '',
  city: '',
  state: '',
  zipCode: '',
  specialInstructions: ''
})

const deliveryOption = ref('standard')
const scheduledDate = ref('')
const scheduledTime = ref('')
const paymentMethod = ref('card')

const cardInfo = ref({
  number: '',
  expiry: '',
  cvv: '',
  name: ''
})

const isProcessing = ref(false)

// Time slots for scheduled delivery
const timeSlots = ref([
  '9:00 AM - 11:00 AM',
  '11:00 AM - 1:00 PM',
  '1:00 PM - 3:00 PM',
  '3:00 PM - 5:00 PM',
  '5:00 PM - 7:00 PM',
  '7:00 PM - 9:00 PM'
])

// Computed properties
const deliveryFee = computed(() => {
  switch (deliveryOption.value) {
    case 'express':
      return 12.99
    case 'scheduled':
      return parseFloat(formattedTotal.value) >= 75 ? 0 : 5.99
    default:
      return 5.99
  }
})

const taxAmount = computed(() => {
  const subtotal = parseFloat(formattedTotal.value)
  return (subtotal + deliveryFee.value) * 0.085
})

const finalTotal = computed(() => {
  return parseFloat(formattedTotal.value) + deliveryFee.value + taxAmount.value
})

const minDeliveryDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})

const canPlaceOrder = computed(() => {
  const hasItems = cartItems.value.length > 0
  const hasCustomerInfo = customerInfo.value.firstName && 
                         customerInfo.value.lastName && 
                         customerInfo.value.email && 
                         customerInfo.value.phone
  const hasDeliveryInfo = deliveryInfo.value.address && 
                         deliveryInfo.value.city && 
                         deliveryInfo.value.state && 
                         deliveryInfo.value.zipCode
  const hasScheduledDetails = deliveryOption.value !== 'scheduled' || 
                            (scheduledDate.value && scheduledTime.value)
  const hasPaymentInfo = paymentMethod.value === 'paypal' || 
                        (cardInfo.value.number && cardInfo.value.expiry && 
                         cardInfo.value.cvv && cardInfo.value.name)
  
  return hasItems && hasCustomerInfo && hasDeliveryInfo && hasScheduledDetails && hasPaymentInfo
})

// Methods
const formatCardNumber = (event) => {
  let value = event.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '')
  const formattedValue = value.match(/.{1,4}/g)?.join(' ') || ''
  cardInfo.value.number = formattedValue
}

const formatExpiry = (event) => {
  let value = event.target.value.replace(/\D/g, '')
  if (value.length >= 2) {
    value = value.substring(0,2) + '/' + value.substring(2,4)
  }
  cardInfo.value.expiry = value
}

const submitOrder = async () => {
  if (!canPlaceOrder.value) return
  
  isProcessing.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Create order object
    const order = {
      id: `RK${Date.now()}`,
      items: cartItems.value,
      customer: customerInfo.value,
      delivery: {
        ...deliveryInfo.value,
        option: deliveryOption.value,
        scheduledDate: scheduledDate.value,
        scheduledTime: scheduledTime.value,
        fee: deliveryFee.value
      },
      payment: {
        method: paymentMethod.value,
        total: finalTotal.value
      },
      status: 'confirmed',
      estimatedTime: getEstimatedTime()
    }
    
    // Store order (in real app, this would go to backend)
    localStorage.setItem('lastOrder', JSON.stringify(order))
    
    // Clear cart
    clearCart()
    
    // Redirect to confirmation
    window.location.href = `/order-confirmation/?orderId=${order.id}`
    
  } catch (error) {
    alert('There was an error processing your order. Please try again.')
  } finally {
    isProcessing.value = false
  }
}

const getEstimatedTime = () => {
  switch (deliveryOption.value) {
    case 'express':
      return '1 hour'
    case 'scheduled':
      return `${scheduledDate.value} at ${scheduledTime.value}`
    default:
      return '2-3 hours'
  }
}

// Initialize
onMounted(() => {
  scheduledDate.value = minDeliveryDate.value
  scheduledTime.value = timeSlots.value[0]
})
</script>

<style scoped>
.checkout-form {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 0;
}

.checkout-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

@media (max-width: 768px) {
  .checkout-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

/* Order Summary */
.order-summary {
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  padding: 2rem;
  height: fit-content;
  position: sticky;
  top: 2rem;
}

.order-summary h3 {
  margin: 0 0 1.5rem 0;
  color: var(--vp-c-text-1);
}

.empty-cart-checkout {
  text-align: center;
  padding: 2rem 0;
  color: var(--vp-c-text-2);
}

.browse-link {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 600;
}

.order-items {
  margin-bottom: 2rem;
}

.order-item {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--vp-c-border);
}

.order-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.item-image {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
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
}

.item-details h4 {
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  color: var(--vp-c-text-1);
}

.item-specs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.item-specs span {
  font-size: 0.8rem;
  background: var(--vp-c-bg);
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  color: var(--vp-c-text-2);
}

.custom-message,
.item-quantity {
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.25rem;
}

.item-price {
  flex-shrink: 0;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  align-self: flex-start;
}

.order-totals {
  border-top: 1px solid var(--vp-c-border);
  padding-top: 1rem;
}

.total-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  color: var(--vp-c-text-2);
}

.total-row.final-total {
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--vp-c-text-1);
  border-top: 1px solid var(--vp-c-border);
  padding-top: 0.75rem;
  margin-top: 0.75rem;
}

/* Checkout Details */
.checkout-details {
  background: var(--vp-c-bg);
}

.form-section {
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--vp-c-border);
}

.form-section:last-child {
  border-bottom: none;
}

.form-section h3 {
  margin: 0 0 1.5rem 0;
  color: var(--vp-c-text-1);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-row.three-col {
  grid-template-columns: 1fr 1fr 1fr;
}

@media (max-width: 600px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--vp-c-border);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
}

/* Delivery Options */
.delivery-options,
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.delivery-option,
.payment-method {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border: 2px solid var(--vp-c-border);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.delivery-option:hover,
.payment-method:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.delivery-option input,
.payment-method input {
  margin: 0;
  width: auto;
}

.option-content,
.method-content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.option-content strong,
.method-content strong {
  color: var(--vp-c-text-1);
}

.option-content span,
.method-content span {
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
}

.scheduled-delivery {
  margin-top: 1rem;
  padding: 1rem;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
}

.card-details {
  margin-top: 1.5rem;
  padding: 1.5rem;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
}

.card-icons {
  font-size: 0.9rem;
}

/* Order Actions */
.order-actions {
  text-align: center;
  margin-top: 2rem;
}

.place-order-btn {
  background: var(--vp-c-brand-1);
  color: white;
  border: none;
  padding: 1rem 3rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  margin-bottom: 1rem;
  width: 100%;
  max-width: 400px;
}

.place-order-btn:hover:not(:disabled) {
  background: var(--vp-c-brand-2);
}

.place-order-btn:disabled {
  background: var(--vp-c-text-3);
  cursor: not-allowed;
}

.security-notice {
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
</style>