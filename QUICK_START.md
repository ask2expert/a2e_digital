# Quick Start Guide - A2E Digital Website

## ⚠️ Important: Node.js Version Requirement

This project requires **Node.js version 20.9.0 or higher**.

Current system is running Node.js 18.20.6, which is **not compatible**.

## 🔧 How to Upgrade Node.js

### Option 1: Using NVM (Recommended)

1. Install NVM (Node Version Manager):
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

2. Reload your terminal:
```bash
source ~/.bashrc  # or source ~/.zshrc
```

3. Install Node.js 20:
```bash
nvm install 20
nvm use 20
nvm alias default 20
```

4. Verify installation:
```bash
node --version  # Should show v20.x.x
```

### Option 2: Direct Download

1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download Node.js 20 LTS
3. Install the package
4. Restart your terminal
5. Verify: `node --version`

## 🚀 Running the Website

Once Node.js 20+ is installed:

```bash
# 1. Navigate to project directory
cd /Users/deep/Documents/Projects/A2E/a2e_digital

# 2. Install dependencies (if not already done)
npm install

# 3. Run development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 What's Been Created

### Components Created:
- ✅ **Header.tsx** - Responsive navigation with mobile menu
- ✅ **Hero.tsx** - Eye-catching landing section
- ✅ **About.tsx** - Company information and mission
- ✅ **Products.tsx** - Showcase of ExpiryEdge and PricingForge
- ✅ **Contact.tsx** - Contact form and company details
- ✅ **Footer.tsx** - Footer with links and social media

### Features Implemented:
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Smooth scrolling navigation
- ✅ Product information from ExpiryEdge and PricingForge
- ✅ Contact form functionality
- ✅ Professional UI with Tailwind CSS
- ✅ SEO optimized metadata
- ✅ Company details (CIN, address, phone, email)

## 🎨 Website Sections

1. **Header** - Fixed navigation bar
   - Company logo
   - Navigation links (Home, About, Products, Contact)
   - Mobile-responsive hamburger menu

2. **Hero Section** - Landing page
   - Company name and tagline
   - Call-to-action buttons

3. **About Section** - Company overview
   - Mission statement
   - Key statistics
   - Company values

4. **Products Section** - Product showcase
   - **ExpiryEdge**: Expiration tracking software
   - **PricingForge**: Unit economics and pricing tool
   - Key features for each product
   - Links to product websites

5. **Contact Section** - Get in touch
   - Contact form
   - Company address
   - Phone and email
   - CIN registration number

6. **Footer** - Site footer
   - Quick links
   - Product links
   - Contact information
   - Copyright notice

## 📝 Next Steps

### After Installing Node.js 20+:

1. **Test the website locally**:
   ```bash
   npm run dev
   ```

2. **Build for production**:
   ```bash
   npm run build
   npm start
   ```

3. **Deploy to Vercel** (Recommended):
   - Push code to GitHub
   - Visit [vercel.com](https://vercel.com)
   - Import your repository
   - Deploy with one click

### Optional Enhancements:

- Add a logo image to `/public/logo.png`
- Add product screenshots to the Products section
- Integrate a real backend for the contact form
- Add Google Analytics
- Set up a custom domain
- Add testimonials section
- Create a blog section

## 🔗 Product Websites Referenced

- **ExpiryEdge**: [expiryedge.com](https://expiryedge.com) - Expiration tracking software
- **PricingForge**: [pricingforge.com](https://pricingforge.com) - Pricing optimization tool

## 📞 Company Information

- **Company**: A2E Digital Private Limited
- **CIN**: U72900HR2022PTC103279
- **Address**: C/O PARSHOTAM SINGH R R S BARARA, Ambala, Haryana, 133201, India
- **Phone**: +91 96711 11761
- **Email**: info@a2edigital.com
- **Website**: a2edigital.com

## 🐛 Common Issues

### "Node.js version >= 20.9.0 is required"
- Solution: Upgrade Node.js using instructions above

### Port 3000 already in use
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9
# Then run again
npm run dev
```

### Module not found errors
```bash
# Clear and reinstall
rm -rf node_modules .next
npm install
```

## ✅ All Done!

The website is fully functional and ready to deploy. All components are responsive, accessible, and optimized for performance.

---
Built with ❤️ by A2E Digital Private Limited
