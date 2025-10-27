# Quick Setup Guide

## Install Dependencies

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── App.jsx                    # Main layout (left empty, right widgets)
├── components/
│   ├── ProfileTabs.jsx        # About/Experiences/Recommended tabs
│   └── GalleryWidget.jsx      # Gallery with add image & navigation
├── index.css                  # Tailwind + custom scrollbar styles
└── main.jsx                   # React entry point

public/
└── assets/                    # Gallery images (img1.jpg, img2.jpg, img3.jpg)
```

## Key Features Implemented

✓ Left half empty, right half with stacked widgets (desktop ≥768px)
✓ Three-tab interface with smooth transitions
✓ Custom scrollbar styling
✓ Add image functionality with file picker
✓ Horizontal gallery scroll with arrow buttons
✓ Grayscale filter on images (hover to remove)
✓ Neumorphic shadows on buttons
✓ Keyboard accessibility (Tab navigation, Enter/Space to activate)
✓ ARIA labels for screen readers
✓ Smooth hover animations (translateY, shadow transitions)

## Customization

Replace placeholder images in `public/assets/` with your own:
- Recommended size: 180x180px or larger (square aspect ratio)
- Supported formats: JPG, PNG, WebP, SVG

Edit content in `src/components/ProfileTabs.jsx`:
- Modify the `content` object with your text
- Add/remove tabs in the `tabs` array
