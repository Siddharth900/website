---
title: Birthday Cakes
layout: page
---

<script setup>
import ProductCard from '../.vitepress/theme/components/ProductCard.vue'
</script>

# Birthday Cakes

Make every birthday special with our delightful collection of birthday cakes. From whimsical children's designs to elegant adult celebrations, we have the perfect cake to make their day unforgettable.

<div class="product-grid">
  <ProductCard 
    :product="{
      id: 'birthday-classic-chocolate',
      name: 'Classic Chocolate Birthday Cake',
      price: 35.99,
      image: '/cakes/birthday-chocolate.jpg',
      description: 'Rich chocolate cake with smooth chocolate buttercream frosting',
      category: 'birthday',
      sizes: ['6 inch', '8 inch', '10 inch'],
      flavors: ['Chocolate', 'Vanilla', 'Strawberry']
    }"
  />
  <ProductCard 
    :product="{
      id: 'birthday-rainbow',
      name: 'Rainbow Layer Birthday Cake',
      price: 42.99,
      image: '/cakes/birthday-rainbow.jpg',
      description: 'Colorful layers of vanilla cake with rainbow buttercream',
      category: 'birthday',
      sizes: ['6 inch', '8 inch', '10 inch'],
      flavors: ['Vanilla', 'Funfetti', 'Strawberry']
    }"
  />
  <ProductCard 
    :product="{
      id: 'birthday-unicorn',
      name: 'Magical Unicorn Cake',
      price: 48.99,
      image: '/cakes/birthday-unicorn.jpg',
      description: 'Whimsical unicorn design with pastel colors and edible horn',
      category: 'birthday',
      sizes: ['8 inch', '10 inch'],
      flavors: ['Vanilla', 'Strawberry', 'Funfetti']
    }"
  />
  <ProductCard 
    :product="{
      id: 'birthday-superhero',
      name: 'Superhero Adventure Cake',
      price: 45.99,
      image: '/cakes/birthday-superhero.jpg',
      description: 'Action-packed superhero themed cake with edible decorations',
      category: 'birthday',
      sizes: ['8 inch', '10 inch'],
      flavors: ['Chocolate', 'Vanilla', 'Cookies & Cream']
    }"
  />
</div>

## Customization Options

All our birthday cakes can be personalized with:
- **Custom messages** - Add a special birthday message
- **Age numbers** - Edible number toppers in various styles
- **Color themes** - Match your party colors
- **Special dietary needs** - Gluten-free, dairy-free, and sugar-free options available

<style>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}
</style>