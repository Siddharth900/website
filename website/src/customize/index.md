---
title: Custom Cake Designer
layout: page
---

<script setup>
import CakeCustomizer from '../.vitepress/theme/components/CakeCustomizer.vue'
</script>

# Design Your Perfect Cake

Create a one-of-a-kind cake that's perfectly tailored to your celebration. Our intuitive cake designer lets you customize every detail to bring your vision to life.

<CakeCustomizer />

## How It Works

### 1. Choose Your Base
Start with selecting your cake size and base flavor. Our most popular combinations include:
- **Vanilla sponge** with buttercream frosting
- **Chocolate fudge** with chocolate ganache
- **Red velvet** with cream cheese frosting
- **Lemon** with lemon buttercream

### 2. Select Your Style
Pick from our design categories:
- **Classic** - Timeless elegance with traditional decorations
- **Modern** - Clean lines and contemporary aesthetics  
- **Whimsical** - Fun themes perfect for children and celebrations
- **Rustic** - Natural, organic designs with a homemade feel

### 3. Add Personal Touches
Make it uniquely yours:
- **Custom messages** - Add text in various fonts and colors
- **Color scheme** - Choose from our palette or specify custom colors
- **Decorative elements** - Flowers, ribbons, toppers, and more
- **Special dietary options** - Gluten-free, vegan, or sugar-free alternatives

### 4. Review & Order
- Preview your design with our 3D visualizer
- Get instant pricing based on your selections
- Schedule delivery or pickup
- Secure payment with multiple options

## Pricing Guide

| Size | Base Price | Additional Decorations |
|------|------------|----------------------|
| 6 inch | $25 | +$5-15 per element |
| 8 inch | $35 | +$7-20 per element |
| 10 inch | $45 | +$10-25 per element |
| 12 inch | $55 | +$12-30 per element |

::: tip Pro Tip
Save 10% when you order 48 hours in advance! Rush orders (less than 24 hours) incur a 20% surcharge.
:::

## Need Inspiration?

Browse our [gallery](/gallery/) of previous custom creations or check out trending designs on our social media channels. Our cake artists are always happy to help bring your ideas to life!

<div class="cta-section">
  <h3>Ready to Start Designing?</h3>
  <p>Use our interactive cake designer above or contact us for a personal consultation.</p>
  <a href="#cake-customizer" class="cta-button">Start Designing</a>
  <a href="/contact/" class="cta-button secondary">Schedule Consultation</a>
</div>

<style>
.cta-section {
  background: var(--vp-c-bg-soft);
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  margin: 3rem 0;
}

.cta-button {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  margin: 0.5rem;
  background: var(--vp-c-brand-1);
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 600;
  transition: background 0.3s;
}

.cta-button:hover {
  background: var(--vp-c-brand-2);
}

.cta-button.secondary {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  border: 2px solid var(--vp-c-border);
}

.cta-button.secondary:hover {
  background: var(--vp-c-bg-elv);
}
</style>