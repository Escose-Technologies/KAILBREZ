# KAILBREZ Group - React Website

Modern React single-page application for KAILBREZ Group, built with Vite for optimal performance.

## Features

- 🚀 **Fast Performance**: Built with Vite for lightning-fast development and optimized production builds
- 📱 **Fully Responsive**: Mobile-first design that works on all screen sizes
- 🎨 **Modern UI**: Clean, professional design with smooth animations
- 📧 **Email Integration**: EmailJS integration for contact forms
- ♿ **Accessible**: ARIA labels and keyboard navigation support
- 🔍 **SEO Optimized**: Meta tags, Open Graph, and Schema.org structured data
- ⚡ **Optimized Loading**: Lazy loading and code splitting for better performance

## Tech Stack

- **React 18+** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Icons** - Icon library (Font Awesome)
- **EmailJS** - Email service for forms
- **CSS3** - Modern styling with CSS variables

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd kailbrez-react
```

2. Install dependencies:
```bash
npm install
```

3. Set up EmailJS (optional):
   - Create an account at [EmailJS](https://www.emailjs.com/)
   - Copy `.env.example` to `.env`
   - Fill in your EmailJS credentials
   - If not configured, forms will fallback to mailto links

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and visit `http://localhost:5173`

## Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
kailbrez-react/
├── public/
│   └── assets/          # Images, logos, etc.
├── src/
│   ├── components/       # React components
│   │   ├── Header/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Services/
│   │   ├── Team/
│   │   ├── Gallery/
│   │   ├── Testimonials/
│   │   ├── Contact/
│   │   └── Footer/
│   ├── data/            # Data files (industries, team, etc.)
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main app component
│   └── main.jsx         # Entry point
├── index.html           # HTML template
└── vite.config.js       # Vite configuration
```

## Configuration

### EmailJS Setup

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create email service and templates
3. Add your credentials to `.env` file:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID_GENERAL`
   - `VITE_EMAILJS_TEMPLATE_ID_BOOKING`
   - `VITE_EMAILJS_PUBLIC_KEY`

### Customization

- **Logo**: Replace `/public/assets/logo.png`
- **Images**: Update images in `/public/assets/gallery/` and `/public/assets/team/`
- **Content**: Edit data files in `/src/data/`
- **Styling**: Modify CSS variables in `/src/index.css`

## Deployment

### Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your Git repository for automatic deployments

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lighthouse score: > 90
- Lazy loading for images and components
- Code splitting for optimal bundle size
- Optimized fonts and assets

## License

© 2024 KAILBREZ Group. All rights reserved.

## Contact

- Website: [www.kailbrezgroup.com](https://www.kailbrezgroup.com)
- Email: info@kailbrez.com
- Phone: +91 8740867051
