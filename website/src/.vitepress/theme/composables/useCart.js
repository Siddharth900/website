import { ref, computed, reactive } from 'vue'

// Global cart state
const cartItems = ref([])
const isCartOpen = ref(false)

export function useCart() {
  const addItem = (product) => {
    const existingItem = cartItems.value.find(
      item => item.id === product.id && 
               item.selectedSize === product.selectedSize && 
               item.selectedFlavor === product.selectedFlavor
    )
    
    if (existingItem) {
      existingItem.quantity += product.quantity || 1
    } else {
      cartItems.value.push({
        ...product,
        cartId: Date.now() + Math.random(),
        quantity: product.quantity || 1
      })
    }
    
    // Show cart briefly when item is added
    isCartOpen.value = true
    setTimeout(() => {
      if (isCartOpen.value) isCartOpen.value = false
    }, 3000)
  }
  
  const removeItem = (cartId) => {
    const index = cartItems.value.findIndex(item => item.cartId === cartId)
    if (index > -1) {
      cartItems.value.splice(index, 1)
    }
  }
  
  const updateQuantity = (cartId, quantity) => {
    const item = cartItems.value.find(item => item.cartId === cartId)
    if (item && quantity > 0) {
      item.quantity = quantity
    }
  }
  
  const clearCart = () => {
    cartItems.value = []
  }
  
  const toggleCart = () => {
    isCartOpen.value = !isCartOpen.value
  }
  
  const cartTotal = computed(() => {
    return cartItems.value.reduce((total, item) => {
      return total + (item.price * item.quantity)
    }, 0)
  })
  
  const cartItemCount = computed(() => {
    return cartItems.value.reduce((count, item) => count + item.quantity, 0)
  })
  
  const formattedTotal = computed(() => {
    return cartTotal.value.toFixed(2)
  })
  
  return {
    cartItems,
    isCartOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    toggleCart,
    cartTotal,
    cartItemCount,
    formattedTotal
  }
}