<template>
  <div class="order-confirmation">
    <div v-if="order" class="confirmation-content">
      <!-- Success Header -->
      <div class="success-header">
        <div class="success-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        </div>
        <h2>Order Confirmed!</h2>
        <p>Thank you for your order. We'll start preparing your delicious cake right away!</p>
      </div>

      <!-- Order Details -->
      <div class="order-details">
        <div class="order-info">
          <h3>Order Information</h3>
          <div class="info-grid">
            <div class="info-item">
              <strong>Order Number:</strong>
              <span>{{ order.id }}</span>
            </div>
            <div class="info-item">
              <strong>Order Date:</strong>
              <span>{{ formatDate(new Date()) }}</span>
            </div>
            <div class="info-item">
              <strong>Estimated Delivery:</strong>
              <span>{{ order.estimatedTime }}</span>
            </div>
            <div class="info-item">
              <strong>Total Amount:</strong>
              <span>${{ order.payment.total.toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <!-- Customer Details -->
        <div class="customer-details">
          <h3>Customer Information</h3>
          <div class="details-grid">
            <div>
              <strong>Name:</strong>
              <p>{{ order.customer.firstName }} {{ order.customer.lastName }}</p>
            </div>
            <div>
              <strong>Email:</strong>
              <p>{{ order.customer.email }}</p>
            </div>
            <div>
              <strong>Phone:</strong>
              <p>{{ order.customer.phone }}</p>
            </div>
          </div>
        </div>

        <!-- Delivery Details -->
        <div class="delivery-details">
          <h3>Delivery Information</h3>
          <div class="delivery-grid">
            <div>
              <strong>Address:</strong>
              <p>{{ order.delivery.address }}<br>
                 {{ order.delivery.city }}, {{ order.delivery.state }} {{ order.delivery.zipCode }}</p>
            </div>
            <div>
              <strong>Delivery Type:</strong>
              <p>{{ formatDeliveryType(order.delivery.option) }}</p>
            </div>
            <div v-if="order.delivery.specialInstructions">
              <strong>Special Instructions:</strong>
              <p>{{ order.delivery.specialInstructions }}</p>
            </div>
          </div>
        </div>

        <!-- Order Items -->
        <div class="order-items">
          <h3>Your Order</h3>
          <div class="items-list">
            <div v-for="item in order.items" :key="item.cartId" class="order-item">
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
                <div v-if="item.customizations?.addons && item.customizations.addons.length > 0" class="addons">
                  Add-ons: {{ item.customizations.addons.map(a => a.name).join(', ') }}
                </div>
                <div class="quantity">Quantity: {{ item.quantity }}</div>
              </div>
              <div class="item-price">
                ${{ (item.price * item.quantity).toFixed(2) }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <button @click="printOrder" class="print-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/>
          </svg>
          Print Order
        </button>
        <button @click="saveOrder" class="save-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/>
          </svg>
          Save Details
        </button>
        <a href="/cakes/" class="continue-btn">
          Continue Shopping
        </a>
      </div>

      <!-- Tracking Information -->
      <div class="tracking-info">
        <h3>Order Tracking</h3>
        <div class="tracking-status">
          <div class="status-item active">
            <div class="status-icon">✓</div>
            <div class="status-text">
              <strong>Order Confirmed</strong>
              <span>{{ formatTime(new Date()) }}</span>
            </div>
          </div>
          <div class="status-item">
            <div class="status-icon">○</div>
            <div class="status-text">
              <strong>In Preparation</strong>
              <span>Estimated in 30 minutes</span>
            </div>
          </div>
          <div class="status-item">
            <div class="status-icon">○</div>
            <div class="status-text">
              <strong>Quality Check</strong>
              <span>Before packaging</span>
            </div>
          </div>
          <div class="status-item">
            <div class="status-icon">○</div>
            <div class="status-text">
              <strong>Out for Delivery</strong>
              <span>{{ order.estimatedTime }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- No Order Found -->
    <div v-else class="no-order">
      <div class="no-order-icon">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
        </svg>
      </div>
      <h2>Order Not Found</h2>
      <p>We couldn't find your order details. This might happen if:</p>
      <ul>
        <li>You haven't placed an order yet</li>
        <li>The order link has expired</li>
        <li>There was an issue with your payment</li>
      </ul>
      <div class="help-actions">
        <a href="/cakes/" class="browse-btn">Browse Our Cakes</a>
        <a href="/contact/" class="contact-btn">Contact Support</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const order = ref(null)

const formatDate = (date) => {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const formatTime = (date) => {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

const formatDeliveryType = (type) => {
  const types = {
    standard: 'Standard Delivery (2-3 hours)',
    express: 'Express Delivery (1 hour)',
    scheduled: 'Scheduled Delivery'
  }
  return types[type] || type
}

const printOrder = () => {
  window.print()
}

const saveOrder = () => {
  const orderData = JSON.stringify(order.value, null, 2)
  const blob = new Blob([orderData], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `RK-Order-${order.value.id}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

onMounted(() => {
  // Get order from localStorage (in real app, would fetch from backend)
  const storedOrder = localStorage.getItem('lastOrder')
  if (storedOrder) {
    order.value = JSON.parse(storedOrder)
  }
  
  // Alternative: Get order ID from URL params
  const urlParams = new URLSearchParams(window.location.search)
  const orderId = urlParams.get('orderId')
  if (orderId && !order.value) {
    // In real app, fetch order by ID from backend
    console.log('Order ID from URL:', orderId)
  }
})
</script>

<style scoped>
.order-confirmation {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 0;
}

/* Success Header */
.success-header {
  text-align: center;
  margin-bottom: 3rem;
  padding: 2rem;
  background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
  border-radius: 12px;
  border: 1px solid #b3d7b3;
}

.success-icon {
  color: #155724;
  margin-bottom: 1rem;
}

.success-header h2 {
  margin: 0 0 1rem 0;
  color: #155724;
  font-size: 2rem;
}

.success-header p {
  margin: 0;
  color: #155724;
  font-size: 1.1rem;
}

/* Order Details */
.order-details {
  display: grid;
  gap: 2rem;
  margin-bottom: 3rem;
}

.order-info,
.customer-details,
.delivery-details,
.order-items {
  background: var(--vp-c-bg-soft);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
}

.order-info h3,
.customer-details h3,
.delivery-details h3,
.order-items h3 {
  margin: 0 0 1.5rem 0;
  color: var(--vp-c-text-1);
  border-bottom: 2px solid var(--vp-c-brand-1);
  padding-bottom: 0.5rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-item strong {
  color: var(--vp-c-text-1);
  font-size: 0.9rem;
}

.info-item span {
  color: var(--vp-c-text-2);
  font-size: 1rem;
}

.details-grid,
.delivery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.details-grid strong,
.delivery-grid strong {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--vp-c-text-1);
}

.details-grid p,
.delivery-grid p {
  margin: 0;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}

/* Order Items */
.items-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.order-item {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  background: var(--vp-c-bg);
  border-radius: 8px;
  border: 1px solid var(--vp-c-border);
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
  margin: 0 0 0.75rem 0;
  color: var(--vp-c-text-1);
  font-size: 1.1rem;
}

.item-specs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.item-specs span {
  background: var(--vp-c-bg-soft);
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
}

.custom-message,
.addons,
.quantity {
  margin-bottom: 0.5rem;
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
}

.item-price {
  flex-shrink: 0;
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--vp-c-brand-1);
  align-self: flex-start;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.print-btn,
.save-btn,
.continue-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
  cursor: pointer;
  border: none;
  font-size: 1rem;
}

.print-btn,
.save-btn {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  border: 2px solid var(--vp-c-border);
}

.print-btn:hover,
.save-btn:hover {
  background: var(--vp-c-bg-elv);
  border-color: var(--vp-c-brand-1);
}

.continue-btn {
  background: var(--vp-c-brand-1);
  color: white;
}

.continue-btn:hover {
  background: var(--vp-c-brand-2);
}

/* Tracking Info */
.tracking-info {
  background: var(--vp-c-bg-soft);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
}

.tracking-info h3 {
  margin: 0 0 2rem 0;
  color: var(--vp-c-text-1);
  border-bottom: 2px solid var(--vp-c-brand-1);
  padding-bottom: 0.5rem;
}

.tracking-status {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.status-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  flex-shrink: 0;
}

.status-item.active .status-icon {
  background: var(--vp-c-brand-1);
  color: white;
}

.status-item:not(.active) .status-icon {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-3);
  border: 2px solid var(--vp-c-border);
}

.status-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.status-text strong {
  color: var(--vp-c-text-1);
}

.status-text span {
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
}

/* No Order */
.no-order {
  text-align: center;
  padding: 4rem 2rem;
  color: var(--vp-c-text-2);
}

.no-order-icon {
  color: var(--vp-c-text-3);
  margin-bottom: 2rem;
}

.no-order h2 {
  margin: 0 0 1rem 0;
  color: var(--vp-c-text-1);
}

.no-order ul {
  text-align: left;
  max-width: 400px;
  margin: 2rem auto;
}

.help-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
  flex-wrap: wrap;
}

.browse-btn,
.contact-btn {
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.3s;
}

.browse-btn {
  background: var(--vp-c-brand-1);
  color: white;
}

.browse-btn:hover {
  background: var(--vp-c-brand-2);
}

.contact-btn {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  border: 2px solid var(--vp-c-border);
}

.contact-btn:hover {
  background: var(--vp-c-bg-elv);
}

@media (max-width: 768px) {
  .order-item {
    flex-direction: column;
    text-align: center;
  }
  
  .item-image {
    align-self: center;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .print-btn,
  .save-btn,
  .continue-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>