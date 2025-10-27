# Profile Gallery UI

Pixel-perfect React + Tailwind CSS implementation of a profile widget with tabbed content and an interactive image gallery.

## Features

- **Profile Tabs Widget**: Three-tab interface (About Me, Experiences, Recommended) with smooth transitions and custom scrollbar
- **Gallery Widget**: Interactive image gallery with add image functionality and horizontal scroll navigation
- **Responsive Design**: Optimized for desktop (≥768px) with left-empty, right-content layout
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation support
- **Custom Styling**: Neumorphic shadows, grayscale filters, smooth hover effects

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Asset Setup

Place your gallery images in `public/assets/`:
- `img1.jpg`
- `img2.jpg`
- `img3.jpg`

The gallery will show placeholder SVGs if images are missing.

## Design Tokens

- Primary Dark: `#1a1a1a`
- Dark Slate: `#2d3748`
- Icon Gray: `#3d3d3d`
- Text Tertiary: `#cccccc`
- Text Secondary: `#888888`
- Scrollbar: `#505050`

## Browser Support

Modern browsers with ES6+ support (Chrome, Firefox, Safari, Edge).
