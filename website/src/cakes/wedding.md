---
title: Wedding Cakes
layout: page
---

<script setup>
import ProductCard from '../.vitepress/theme/components/ProductCard.vue'
</script>

# Wedding Cakes

Create memories that last a lifetime with our exquisite wedding cake collection. Each cake is carefully crafted to reflect your unique style and make your special day even more magical.

<div class="product-grid">
  <ProductCard 
    :product="{
      id: 'wedding-classic-tiered',
      name: 'Classic Tiered Wedding Cake',
      price: 125.99,
      image: '/cakes/wedding-classic.jpg',
      description: 'Elegant three-tier cake with buttercream flowers and pearl details',
      category: 'wedding',
      sizes: ['2-tier', '3-tier', '4-tier'],
      flavors: ['Vanilla', 'Chocolate', 'Red Velvet', 'Lemon']
    }"
  />
  <ProductCard 
    :product="{
      id: 'wedding-rustic-naked',
      name: 'Rustic Naked Wedding Cake',
      price: 98.99,
      image: '/cakes/wedding-rustic.jpg',
      description: 'Semi-naked cake with fresh flowers and natural elegance',
      category: 'wedding',
      sizes: ['2-tier', '3-tier'],
      flavors: ['Vanilla', 'Strawberry', 'Funfetti', 'Chocolate']
    }"
  />
  <ProductCard 
    :product="{
      id: 'wedding-modern-geometric',
      name: 'Modern Geometric Wedding Cake',
      price: 145.99,
      image: '/cakes/wedding-modern.jpg',
      description: 'Contemporary design with clean lines and metallic accents',
      category: 'wedding',
      sizes: ['2-tier', '3-tier', '4-tier'],
      flavors: ['Vanilla', 'Chocolate', 'Salted Caramel', 'Red Velvet']
    }"
  />
  <ProductCard 
    :product="{
      id: 'wedding-floral-garden',
      name: 'Garden Floral Wedding Cake',
      price: 165.99,
      image: '/cakes/wedding-floral.jpg',
      description: 'Romantic design with cascading sugar flowers and delicate details',
      category: 'wedding',
      sizes: ['3-tier', '4-tier', '5-tier'],
      flavors: ['Vanilla', 'Lemon', 'Strawberry', 'Chocolate']
    }"
  />
</div>

## Wedding Cake Services

### Consultation & Tasting
- **Free consultation** - Discuss your vision with our cake designer
- **Cake tasting session** - Sample up to 4 flavors
- **Custom design sketches** - Visualize your perfect cake

### Pricing Tiers
- **Essential** (2-tier): Starting at $98
- **Premium** (3-tier): Starting at $125  
- **Luxury** (4+ tier): Starting at $165
- **Custom designs**: Quote upon consultation

### Delivery & Setup
- **Professional delivery** included within 15 miles
- **On-site setup** available for multi-tier cakes
- **Cake cutting service** available for an additional fee

<style>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}
</style>