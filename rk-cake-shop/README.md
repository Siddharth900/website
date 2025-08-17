# RK Cake Shop 🎂

A dynamic online platform offering a seamless cake ordering experience with features like product browsing, customization, easy checkout, and a user-friendly interface, making it perfect for special occasions and everyday treats.

## ✨ Features

### 🍰 **Product Browsing**
- Beautiful cake catalog with high-quality images
- Advanced filtering by category, price range, and ratings
- Search functionality with real-time results
- Grid and list view options
- Detailed product information and reviews

### 🎨 **Cake Customization**
- Interactive 3-step customization process
- Size selection (6", 8", 10", 12")
- Multiple flavor options (Chocolate, Vanilla, Strawberry, etc.)
- Frosting choices (Buttercream, Cream Cheese, Ganache, etc.)
- Decoration add-ons (Fresh Flowers, Gold Leaf, Sprinkles, etc.)
- Special instructions and dietary requirements
- Real-time price calculation

### 🛒 **Easy Checkout**
- Add to cart functionality
- Quantity selection
- Delivery date and time scheduling
- Order summary with detailed breakdown
- Secure checkout process

### 📱 **User-Friendly Interface**
- Responsive design for all devices
- Modern, intuitive navigation
- Smooth animations and transitions
- Beautiful gradients and visual effects
- Accessibility features

### 🚚 **Delivery Features**
- Same-day delivery options
- Flexible delivery time slots
- Delivery area coverage
- Real-time order tracking

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Headless UI
- **Deployment**: Vercel-ready

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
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

## 📁 Project Structure

```
rk-cake-shop/
├── src/
│   ├── app/
│   │   ├── about/          # About page
│   │   ├── cakes/          # Cakes catalog page
│   │   ├── contact/        # Contact page
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Homepage
│   └── components/
│       ├── CakeCard.tsx    # Individual cake display
│       ├── CustomizationModal.tsx  # Cake customization
│       ├── Footer.tsx      # Site footer
│       └── Header.tsx      # Navigation header
├── public/                 # Static assets
├── package.json
└── README.md
```

## 🎯 Key Components

### Homepage (`/`)
- Hero section with call-to-action
- Featured cakes showcase
- Company features and benefits
- Customer testimonials

### Cakes Catalog (`/cakes`)
- Complete cake collection
- Advanced filtering and search
- Sorting options (price, rating, name)
- Grid/list view toggle

### About Page (`/about`)
- Company story and history
- Team member profiles
- Company values and mission
- Statistics and achievements

### Contact Page (`/contact`)
- Contact form with validation
- Contact information
- FAQ section
- Interactive map placeholder

## 🎨 Design Features

- **Color Scheme**: Pink and purple gradients
- **Typography**: Clean, modern fonts
- **Animations**: Smooth page transitions and hover effects
- **Responsive**: Mobile-first design approach
- **Accessibility**: WCAG compliant components

## 🔧 Customization

### Adding New Cakes
1. Update the cake data in the respective page components
2. Add new cake images to the public folder
3. Update categories and filters as needed

### Modifying Styles
- Global styles are in `src/app/globals.css`
- Component-specific styles use Tailwind classes
- Custom CSS variables for consistent theming

### Adding New Features
- Follow the existing component structure
- Use TypeScript interfaces for type safety
- Implement responsive design patterns
- Add proper error handling

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email hello@rkcakeshop.com or create an issue in the repository.

---

**Made with ❤️ by the RK Cake Shop Team**
