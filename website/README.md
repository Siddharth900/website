# RK Cake Shop 🎂

A modern, responsive online cake ordering platform built with Next.js, React, and Tailwind CSS. RK Cake Shop offers a seamless cake ordering experience with features like product browsing, customization, easy checkout, and a user-friendly interface.

## ✨ Features

### 🛍️ Shopping Experience
- **Product Browsing**: Browse through a curated collection of delicious cakes
- **Product Customization**: Choose size, flavor, and customizations for each cake
- **Shopping Cart**: Persistent cart with add/remove/update functionality
- **Responsive Design**: Beautiful UI that works on all devices

### 🎨 Design & UX
- **Modern UI**: Clean, professional design with smooth animations
- **Interactive Elements**: Hover effects, transitions, and micro-interactions
- **Accessibility**: Built with accessibility best practices
- **Performance**: Optimized for fast loading and smooth interactions

### 🚚 Services
- **Fast Delivery**: Same-day delivery for orders placed before 2 PM
- **Custom Designs**: Personalized cake designs for special occasions
- **Wedding Cakes**: Elegant wedding cake designs and coordination
- **Bulk Orders**: Special pricing and service for large orders
- **24/7 Support**: Round-the-clock customer service

### 📱 User Features
- **User Accounts**: Wishlist and order history (coming soon)
- **Order Tracking**: Real-time order status updates
- **Reviews & Ratings**: Customer testimonials and ratings
- **Newsletter**: Stay updated with exclusive offers

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Deployment**: Vercel (recommended)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/rk-cake-shop.git
   cd rk-cake-shop
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── FeaturedCakes.tsx  # Featured products
│   ├── AboutSection.tsx   # About us section
│   ├── ServicesSection.tsx # Services showcase
│   ├── TestimonialsSection.tsx # Customer reviews
│   ├── ContactSection.tsx # Contact form
│   └── Footer.tsx         # Site footer
└── store/                 # State management
    └── cartStore.ts       # Shopping cart store
```

## 🎨 Design System

### Colors
- **Primary**: Orange gradient (#f2751f to #e35d14)
- **Secondary**: Pink gradient (#d946ef to #c026d3)
- **Cream**: Warm cream tones (#fefefe to #e2d5c8)

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Components
- **Buttons**: Primary, secondary, and outline variants
- **Cards**: Hover effects and shadows
- **Forms**: Consistent input styling
- **Animations**: Smooth transitions and micro-interactions

## 🛒 Shopping Cart Features

The shopping cart is built with Zustand for state management and includes:

- **Add to Cart**: Add products with customizations
- **Update Quantities**: Increase/decrease item quantities
- **Remove Items**: Remove items from cart
- **Persistent Storage**: Cart persists across browser sessions
- **Total Calculation**: Automatic price calculations

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: Full-featured experience
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Touch-friendly interface

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=your-api-url
```

### Customization
- **Colors**: Modify `tailwind.config.js` for brand colors
- **Content**: Update component content for your business
- **Images**: Replace placeholder images with your own
- **Contact Info**: Update contact information in components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Images**: Unsplash for beautiful cake photography
- **Icons**: Lucide React for consistent iconography
- **Design Inspiration**: Modern e-commerce best practices

## 📞 Support

For support, email hello@rkcakeshop.com or create an issue in this repository.

---

**Made with ❤️ for cake lovers everywhere**