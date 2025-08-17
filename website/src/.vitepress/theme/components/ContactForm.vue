<template>
  <div class="contact-form">
    <form @submit.prevent="submitForm" class="form-container">
      <div class="form-grid">
        <div class="form-group">
          <label for="name">Name *</label>
          <input 
            id="name"
            v-model="formData.name" 
            type="text" 
            required 
            placeholder="Your full name"
          />
        </div>
        
        <div class="form-group">
          <label for="email">Email *</label>
          <input 
            id="email"
            v-model="formData.email" 
            type="email" 
            required 
            placeholder="your.email@example.com"
          />
        </div>
        
        <div class="form-group">
          <label for="phone">Phone</label>
          <input 
            id="phone"
            v-model="formData.phone" 
            type="tel" 
            placeholder="(555) 123-4567"
          />
        </div>
        
        <div class="form-group">
          <label for="inquiry-type">Inquiry Type *</label>
          <select id="inquiry-type" v-model="formData.inquiryType" required>
            <option value="">Select an option</option>
            <option value="general">General Question</option>
            <option value="custom">Custom Cake Consultation</option>
            <option value="wedding">Wedding Cake Inquiry</option>
            <option value="catering">Catering & Events</option>
            <option value="complaint">Issue or Complaint</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      
      <div class="form-group full-width">
        <label for="event-date">Event Date (if applicable)</label>
        <input 
          id="event-date"
          v-model="formData.eventDate" 
          type="date" 
          :min="minDate"
        />
      </div>
      
      <div class="form-group full-width">
        <label for="message">Message *</label>
        <textarea 
          id="message"
          v-model="formData.message" 
          rows="6" 
          required
          placeholder="Tell us about your cake needs, event details, or any questions you have..."
        ></textarea>
      </div>
      
      <div class="form-group full-width">
        <label class="checkbox-label">
          <input 
            type="checkbox" 
            v-model="formData.newsletter"
          />
          <span class="checkmark"></span>
          Subscribe to our newsletter for special offers and new product updates
        </label>
      </div>
      
      <div class="form-actions">
        <button 
          type="submit" 
          class="submit-btn"
          :disabled="isSubmitting"
        >
          <span v-if="isSubmitting">Sending...</span>
          <span v-else>Send Message</span>
        </button>
      </div>
    </form>
    
    <!-- Success/Error Messages -->
    <div v-if="showMessage" :class="['message', messageType]">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const formData = ref({
  name: '',
  email: '',
  phone: '',
  inquiryType: '',
  eventDate: '',
  message: '',
  newsletter: false
})

const isSubmitting = ref(false)
const showMessage = ref(false)
const message = ref('')
const messageType = ref('success')

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const submitForm = async () => {
  isSubmitting.value = true
  
  try {
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // In a real application, you would send this to your backend
    console.log('Form submitted:', formData.value)
    
    // Show success message
    message.value = 'Thank you for your message! We\'ll get back to you within 24 hours.'
    messageType.value = 'success'
    showMessage.value = true
    
    // Reset form
    formData.value = {
      name: '',
      email: '',
      phone: '',
      inquiryType: '',
      eventDate: '',
      message: '',
      newsletter: false
    }
    
    // Hide message after 5 seconds
    setTimeout(() => {
      showMessage.value = false
    }, 5000)
    
  } catch (error) {
    message.value = 'Sorry, there was an error sending your message. Please try again or call us directly.'
    messageType.value = 'error'
    showMessage.value = true
    
    setTimeout(() => {
      showMessage.value = false
    }, 5000)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.contact-form {
  max-width: 600px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.form-container {
  background: var(--vp-c-bg-soft);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-border);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group.full-width {
  grid-column: 1 / -1;
  margin-bottom: 1.5rem;
}

.form-group label {
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.form-group input,
.form-group select,
.form-group textarea {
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

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
  line-height: 1.4;
}

.checkbox-label input[type="checkbox"] {
  margin: 0;
  opacity: 0;
  position: absolute;
}

.checkmark {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  border: 2px solid var(--vp-c-border);
  border-radius: 4px;
  background: var(--vp-c-bg);
  position: relative;
  transition: all 0.3s;
  margin-top: 2px;
}

.checkbox-label input[type="checkbox"]:checked + .checkmark {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.checkbox-label input[type="checkbox"]:checked + .checkmark::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-weight: bold;
  font-size: 14px;
}

.form-actions {
  text-align: center;
  margin-top: 2rem;
}

.submit-btn {
  background: var(--vp-c-brand-1);
  color: white;
  border: none;
  padding: 1rem 3rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  min-width: 150px;
}

.submit-btn:hover:not(:disabled) {
  background: var(--vp-c-brand-2);
}

.submit-btn:disabled {
  background: var(--vp-c-text-3);
  cursor: not-allowed;
}

.message {
  margin-top: 1.5rem;
  padding: 1rem;
  border-radius: 6px;
  text-align: center;
  font-weight: 500;
}

.message.success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.message.error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

@media (max-width: 768px) {
  .form-container {
    padding: 1.5rem;
  }
  
  .submit-btn {
    width: 100%;
  }
}
</style>