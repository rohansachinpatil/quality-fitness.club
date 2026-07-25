import React, { useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gymData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'exterior', label: 'Exterior & Reception' },
    { id: 'weights', label: 'Weight Training' },
    { id: 'cardio', label: 'Cardio Zone' },
    { id: 'classes', label: 'Group Classes & Yoga' },
    { id: 'amenities', label: 'Steam & Amenities' },
  ];

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const prevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const nextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-[#181818] relative overflow-hidden border-t border-[#303030]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
            Explore Quality Fitness Club
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F5F5] tracking-tight">
            Gym Atmosphere <span className="text-gradient-red">& Facilities Gallery</span>
          </h2>
          <p className="text-[#A8A8A8] text-sm sm:text-base leading-relaxed">
            Take a visual tour of our Akshay Complex premises in Kasba Peth: modern strength floor, treadmills, energetic Zumba room, and steam bath facilities.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                activeFilter === cat.id
                  ? 'bg-[#C1121F] text-white border-[#C1121F] shadow-md'
                  : 'bg-[#232323] text-[#A8A8A8] border-[#303030] hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Masonry / Grid Gallery */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative rounded-2xl overflow-hidden h-64 cursor-pointer bg-[#232323] border border-[#303030] hover:border-[#C1121F] transition-all duration-300 hover:-translate-y-1 shadow-lg"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#111111]/80 border border-[#303030] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <span className="px-2.5 py-0.5 rounded-md bg-[#C1121F] text-white text-[10px] font-bold uppercase">
                  {item.category}
                </span>
                <h3 className="text-sm font-heading font-bold text-[#F5F5F5] mt-1 group-hover:text-[#E63946] transition-colors truncate">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fadeIn">
          
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-[#181818] text-[#A8A8A8] hover:text-white border border-[#303030] flex items-center justify-center transition-colors z-50"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#181818]/80 text-white hover:bg-[#303030] border border-[#303030] flex items-center justify-center transition-colors z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#181818]/80 text-white hover:bg-[#303030] border border-[#303030] flex items-center justify-center transition-colors z-50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
            <img
              src={filteredItems[selectedImageIndex].imageUrl}
              alt={filteredItems[selectedImageIndex].title}
              className="max-h-[70vh] w-auto object-contain rounded-2xl shadow-2xl border border-[#303030]"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 text-center max-w-xl">
              <h3 className="text-xl font-heading font-black text-[#F5F5F5]">
                {filteredItems[selectedImageIndex].title}
              </h3>
              <p className="text-xs text-[#A8A8A8] mt-1">
                {filteredItems[selectedImageIndex].caption}
              </p>
            </div>
          </div>

        </div>
      )}

    </section>
  );
};
