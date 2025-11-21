# C & M Printing & Embroidery Website

A modern, premium website for C & M Printing & Embroidery featuring custom apparel services, product catalog, gallery, and contact functionality.

## Features

- **7 Complete Pages**: Home, Services, Gallery, Catalog, Contact, About, and Policy
- **Premium Design**: Maroon and gold color scheme with smooth gradients and animations
- **Responsive**: Fully optimized for mobile, tablet, and desktop
- **Contact Form**: Secure form submission with database storage
- **Interactive Gallery**: Lightbox functionality for image viewing
- **Modern UI**: Smooth animations, hover effects, and professional styling

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Logo Setup (IMPORTANT)

The navigation bar is configured to display your logo image. You need to convert the Adobe Illustrator file to a web-compatible format:

**Steps to add your logo:**

1. Open `.bolt/assets/C&M Banner 2025.ai` in Adobe Illustrator (or use an online converter like CloudConvert)
2. Export/Save the file as PNG format:
   - Recommended size: 300-400px height (maintains quality on retina displays)
   - Transparent background preferred
   - File name: `logo.png`
3. Place the exported `logo.png` file in the `public/` directory
4. The logo will automatically appear in the navigation bar

**Alternative if you don't have Illustrator:**
- Use an online converter: https://cloudconvert.com/ai-to-png
- Upload your `.ai` file and download the PNG
- Place it in the `public/` directory as `logo.png`

**Temporary Fallback:**
If you need to launch immediately without the logo, you can revert to text by editing `src/components/Navigation.tsx` and replacing the img tag with text.

### 3. Environment Variables

The database and edge function are already configured. Environment variables are automatically set up.

### 4. Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx      # Main navigation with logo
│   └── Footer.tsx          # Footer with contact info
├── pages/
│   ├── HomePage.tsx        # Hero section and service overview
│   ├── ServicesPage.tsx    # Detailed service descriptions
│   ├── GalleryPage.tsx     # Image gallery with lightbox
│   ├── CatalogPage.tsx     # Product categories
│   ├── ContactPage.tsx     # Contact form and map
│   ├── AboutPage.tsx       # Company story and values
│   └── PolicyPage.tsx      # Terms and policies
├── App.tsx                 # Main app component with routing
└── index.css               # Global styles and animations

public/
└── logo.png                # Your converted logo (add this file)

supabase/
├── migrations/             # Database schema
└── functions/
    └── contact/            # Edge function for form submission
```

## Color Palette

- **Primary Maroon**: #800020
- **Gold Accent**: #FFD700
- **Dark Maroon**: #5a0016
- **Light Maroon**: #a0002a

## Contact Form

The contact form automatically stores submissions in the Supabase database. All environment variables are pre-configured.

## Customization

### Updating Images
- Gallery images are sourced from Pexels
- Replace image URLs in `src/pages/GalleryPage.tsx` with your own
- Add images to `public/` folder and reference them

### Modifying Content
- Each page component contains all its content
- Update text directly in the respective page files
- Colors are defined in CSS variables in `src/index.css`

## Technologies Used

- **React** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Supabase** for database and serverless functions
- **Lucide React** for icons
- **Google Fonts** (Montserrat)

## Support

For questions about the website, contact the development team or refer to the inline code documentation.
