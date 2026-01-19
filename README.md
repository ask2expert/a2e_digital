# A2E Digital Private Limited - Official Website

A modern, responsive Next.js website for A2E Digital Private Limited, showcasing our digital solutions and products.

## 🚀 About A2E Digital

A2E Digital Private Limited creates digital solutions to solve business problems. We specialize in developing innovative products that help businesses streamline their operations and boost productivity.

**Company Details:**
- **Name:** A2E Digital Private Limited
- **CIN:** U72900HR2022PTC103279
- **Address:** C/O PARSHOTAM SINGH R R S BARARA, Ambala, Haryana, 133201, India
- **Phone:** +91 96711 11761
- **Email:** info@a2edigital.com
- **Website:** [a2edigital.com](https://a2edigital.com)

## 🎯 Our Products

### 1. ExpiryEdge
**Website:** [expiryedge.com](https://expiryedge.com)

Never miss another license, certification, or contract renewal. ExpiryEdge automatically tracks everything that expires and alerts you before it's too late.

**Key Features:**
- Automated expiration reminders for licenses, certifications, contracts
- Smart notifications via Email, SMS, WhatsApp, or Slack
- Centralized dashboard for all expiration dates
- Perfect for compliance and audit readiness
- Track business licenses, insurance, permits, and more

### 2. PricingForge
**Website:** [pricingforge.com](https://pricingforge.com)

Master your unit economics and make confident pricing decisions. PricingForge helps you calculate true costs, optimize margins, and maximize profitability.

**Key Features:**
- Calculate true product costs and profit margins instantly
- Test pricing scenarios before committing
- Track materials, labor, and overhead costs
- Discover which products are most profitable
- Make confident pricing decisions based on real data

## 🛠️ Technical Stack

- **Framework:** Next.js 16.1.3
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Inter (Google Fonts)

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js:** Version 20.9.0 or higher ([Download Node.js](https://nodejs.org/))
- **npm:** Comes with Node.js

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### 3. Build for Production

```bash
npm run build
```

### 4. Start Production Server

```bash
npm start
```

## 📱 Website Sections

The website includes the following sections:

1. **Header** - Fixed navigation bar with smooth scrolling
2. **Hero Section** - Eye-catching introduction to A2E Digital
3. **About Section** - Company information and mission
4. **Products Section** - Detailed showcase of ExpiryEdge and PricingForge
5. **Contact Section** - Contact form and company details
6. **Footer** - Quick links and social media

## 🎨 Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Modern and professional UI
- ✅ Smooth scrolling navigation
- ✅ SEO optimized
- ✅ Fast page loads
- ✅ Accessible design
- ✅ Contact form functionality
- ✅ Product showcase with external links

## 📁 Project Structure

```
a2e_digital/
├── app/
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── About.tsx          # About section
│   ├── Products.tsx       # Products showcase
│   ├── Contact.tsx        # Contact section
│   └── Footer.tsx         # Footer
├── public/                # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## 🔧 Customization

### Update Company Information

Edit the respective components in the `components/` directory to update company information, product details, or contact information.

### Modify Styling

- Global styles: Edit `app/globals.css`
- Component styles: Modify Tailwind classes in respective component files
- Tailwind configuration: Edit `tailwind.config.ts`

### Add New Sections

Create new components in the `components/` directory and import them in `app/page.tsx`.

## 🌐 Deployment

This Next.js application can be deployed on various platforms:

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

- **Netlify:** Follow [Next.js on Netlify guide](https://docs.netlify.com/integrations/frameworks/next-js/)
- **AWS:** Use AWS Amplify or EC2
- **DigitalOcean:** Use App Platform
- **Custom Server:** Build and run on any Node.js hosting

## 📝 Environment Variables

Currently, this project doesn't require environment variables. If you add backend functionality (like contact form submission), create a `.env.local` file:

```env
# Example
NEXT_PUBLIC_API_URL=your_api_url
```

## 🐛 Troubleshooting

### Node.js Version Error

If you see "Node.js version >= 20.9.0 is required":

1. Install [nvm (Node Version Manager)](https://github.com/nvm-sh/nvm)
2. Install Node.js 20+:
   ```bash
   nvm install 20
   nvm use 20
   ```
3. Verify: `node --version`

### Build Errors

```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

## 📞 Support

For questions or support:

- **Email:** info@a2edigital.com
- **Phone:** +91 96711 11761
- **Website:** [a2edigital.com](https://a2edigital.com)

## 📄 License

© 2026 A2E Digital Private Limited. All rights reserved.

---

Built with ❤️ by A2E Digital Private Limited

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
