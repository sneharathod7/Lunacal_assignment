import React, { useState, useRef } from 'react';

const GalleryWidget = () => {
  // Initial placeholder images (replace with actual assets in public/assets/)
  const [images, setImages] = useState([
    { id: 1, src: '/assets/img1.jpg', alt: 'Gallery image 1' },
    { id: 2, src: '/assets/img2.jpg', alt: 'Gallery image 2' },
    { id: 3, src: '/assets/img3.jpg', alt: 'Gallery image 3' }
  ]);
  
  const galleryRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleAddImage = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newImages = Array.from(files).map((file, index) => ({
        id: Date.now() + index,
        src: URL.createObjectURL(file),
        alt: `Uploaded image ${images.length + index + 1}`
      }));
      setImages([...images, ...newImages]);
    }
  };

  const scrollGallery = (direction) => {
    if (galleryRef.current) {
      const scrollAmount = 204; // 180px image + 12px gap + 12px padding
      const scrollDirection = direction === 'left' ? -scrollAmount : scrollAmount;
      galleryRef.current.scrollBy({
        left: scrollDirection,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      className="w-[720px] h-[330px] bg-widgetBg rounded-card shadow-outer-card relative"
      aria-label="Image gallery"
    >
      {/* Icons positioned in top-left corner */}
      <div className="absolute top-3 left-4 flex flex-col gap-4 z-10">
        {/* Help icon with outline - larger size */}
        <button 
          className="w-7 h-7 rounded-full bg-iconGray flex items-center justify-center text-white text-[11px] font-semibold hover:bg-opacity-80 transition-colors shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]"
          aria-label="Help"
        >
          ?
        </button>

        {/* Grid icon - 6 boxes (2x3 vertical) centered */}
        <button 
          className="w-7 h-7 rounded-[6px] bg-iconGray flex items-center justify-center hover:bg-opacity-80 transition-colors"
          aria-label="Grid view"
        >
          <svg width="11" height="16" viewBox="0 0 11 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="6.5" y="0.5" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="0.5" y="6" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="6.5" y="6" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="0.5" y="11.5" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="6.5" y="11.5" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
          </svg>
        </button>
      </div>

      {/* Content with padding - add left margin to avoid icon overlap */}
      <div className="pl-[50px] pr-[60px] pt-4 pb-5">
      {/* Header row */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-4">
          {/* Gallery label pill - bg #171717, text #FFFFFF */}
          <div className="bg-galleryBg text-textActive px-7 py-2.5 rounded-pill shadow-[0_4px_12px_rgba(0,0,0,0.4)] font-semibold text-[15px]">
            Gallery
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Add Image button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-transparent text-white px-5 py-2 rounded-pill font-medium text-[13px]
                     shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.15)] hover:shadow-card-soft hover:-translate-y-1
                     transition-all duration-180 ease-out
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primaryDark"
            aria-label="Add new image to gallery"
          >
            + ADD IMAGE
          </button>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleAddImage}
            className="hidden"
            aria-hidden="true"
          />

          {/* Arrow navigation buttons - bg: linear 100, icon: 000000 20% */}
          <div className="flex gap-2.5">
            <button
              onClick={() => scrollGallery('left')}
              className="w-11 h-11 rounded-full bg-arrowBg
                       shadow-[0_4px_10px_rgba(0,0,0,0.25)] hover:shadow-card-soft hover:-translate-y-1
                       transition-all duration-180 ease-out
                       flex items-center justify-center
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primaryDark"
              aria-label="Scroll gallery left"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 12L6 8L10 4" stroke="rgba(0, 0, 0, 0.25)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <button
              onClick={() => scrollGallery('right')}
              className="w-11 h-11 rounded-full bg-arrowBg
                       shadow-[0_4px_10px_rgba(0,0,0,0.25)] hover:shadow-card-soft hover:-translate-y-1
                       transition-all duration-180 ease-out
                       flex items-center justify-center
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primaryDark"
              aria-label="Scroll gallery right"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 12L10 8L6 4" stroke="rgba(0, 0, 0, 0.25)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Gallery grid with horizontal scroll - exact margin between first and last */}
      <div 
        ref={galleryRef}
        className="flex gap-[18px] overflow-x-auto hide-scrollbar pb-2"
      >
        {images.map((image, index) => (
          <div
            key={image.id}
            className={`flex-shrink-0 w-[190px] h-[179px] rounded-[24px] overflow-hidden
                     shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:shadow-outer-card hover:-translate-y-1
                     transition-all duration-180 ease-out cursor-pointer
                     ${index === 0 ? 'ml-0' : ''} ${index === images.length - 1 ? 'mr-0' : ''}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback for missing images - show placeholder
                e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="180" height="180"%3E%3Crect fill="%233d3d3d" width="180" height="180"/%3E%3Ctext fill="%23888888" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EImage%3C/text%3E%3C/svg%3E';
              }}
            />
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default GalleryWidget;
