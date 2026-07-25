import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink, Compass, Building2, AlertCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

export const LocationMap: React.FC = () => {
  const [mapError, setMapError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Fallback map embed query if PB string ever fails
  const primaryEmbedUrl = BUSINESS_INFO.mapsEmbedUrl;
  const secondaryEmbedUrl = "https://maps.google.com/maps?q=Quality+Fitness+Club,+Barne+Tower,+Kasba+Peth,+Pune&t=&z=16&ie=UTF8&iwloc=&output=embed";

  const [currentEmbedSrc, setCurrentEmbedSrc] = useState(primaryEmbedUrl);

  const handleIframeError = () => {
    if (currentEmbedSrc === primaryEmbedUrl) {
      // Try secondary query-based embed URL
      setCurrentEmbedSrc(secondaryEmbedUrl);
    } else {
      // If secondary also fails, show full fallback view
      setMapError(true);
      setIsLoading(false);
    }
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const directionsUrl = BUSINESS_INFO.googleMapsUrl || "https://maps.app.goo.gl/2euofPGWz3sGZ91J9";

  return (
    <div className="mt-16 bg-[#181818] p-6 sm:p-8 rounded-3xl border border-[#303030] shadow-2xl space-y-6">
      
      {/* Header section with Location details */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#232323] border border-[#303030] text-[#D4AF37] text-xs font-bold uppercase tracking-wider mb-2">
            <MapPin className="w-3.5 h-3.5 text-[#C1121F]" />
            Location & Live Navigation
          </div>
          <h3 className="text-2xl sm:text-3xl font-heading font-black text-[#F5F5F5] tracking-tight">
            Visit Quality Fitness Club (QFC)
          </h3>
          <p className="text-xs sm:text-sm text-[#A8A8A8] mt-1 max-w-2xl leading-relaxed">
            {BUSINESS_INFO.address}
          </p>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-[#C1121F]/20 hover:shadow-[#C1121F]/40 transition-all active:scale-95"
          >
            <Navigation className="w-4 h-4" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>

      {/* Embedded Google Map Frame */}
      <div className="relative w-full h-80 sm:h-96 lg:h-[420px] rounded-2xl overflow-hidden border border-[#303030] bg-[#111111]">
        
        {mapError ? (
          /* Fallback UI if map fails to load */
          <div className="w-full h-full p-6 sm:p-10 flex flex-col items-center justify-center text-center bg-[#232323] text-[#F5F5F5] space-y-5 rounded-2xl">
            <div className="w-16 h-16 rounded-2xl bg-[#C1121F]/20 border border-[#C1121F]/30 flex items-center justify-center text-[#C1121F] shadow-inner">
              <Building2 className="w-8 h-8" />
            </div>

            <div className="max-w-lg space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C1121F]/10 border border-[#C1121F]/20 text-[#C1121F] text-[11px] font-bold">
                <AlertCircle className="w-3.5 h-3.5" />
                Map Preview Unavailable
              </span>
              <h4 className="font-heading font-black text-xl text-[#F5F5F5]">
                Quality Fitness Club (QFC)
              </h4>
              <p className="text-xs sm:text-sm text-[#A8A8A8] leading-relaxed">
                {BUSINESS_INFO.address}
              </p>
              <p className="text-xs text-[#D4AF37] font-semibold">
                Landmark: Barne Tower, 2nd Floor, Kasba Peth, Pune
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-[#181818] border border-[#303030] hover:border-[#D4AF37] text-[#F5F5F5] font-bold text-xs sm:text-sm flex items-center gap-2 transition-all"
              >
                <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        ) : (
          <>
            {/* Loading Spinner Indicator */}
            {isLoading && (
              <div className="absolute inset-0 bg-[#181818] flex flex-col items-center justify-center gap-3 text-[#A8A8A8] text-xs font-semibold z-10">
                <Compass className="w-8 h-8 text-[#C1121F] animate-spin" />
                <span>Loading Quality Fitness Club Google Map...</span>
              </div>
            )}

            {/* Interactive Google Maps Iframe */}
            <iframe
              title="Quality Fitness Club Kasba Peth Pune Google Map"
              src={currentEmbedSrc}
              className="w-full h-full border-0 rounded-2xl"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={handleIframeLoad}
              onError={handleIframeError}
            />
          </>
        )}

      </div>

      {/* Prominent Action Bar Below Map */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-[#232323] border border-[#303030] hover:border-[#404040] transition-colors">
        
        <div className="flex items-center gap-3.5 w-full sm:w-auto">
          <div className="w-11 h-11 rounded-xl bg-[#C1121F]/20 border border-[#C1121F]/30 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5 text-[#C1121F]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-[#F5F5F5]">Quality Fitness Club (QFC)</h4>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] font-bold border border-[#D4AF37]/30">
                Kasba Peth
              </span>
            </div>
            <p className="text-xs text-[#A8A8A8] mt-0.5">
              Akshay Complex, Barne Tower, 2nd Floor, Kasba Peth, Pune 411011
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto shrink-0">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#C1121F] hover:bg-[#E63946] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xl shadow-[#C1121F]/20 hover:shadow-[#C1121F]/40 transition-all active:scale-95 cursor-pointer"
          >
            <Navigation className="w-4 h-4" />
            <span>Get Directions</span>
          </a>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#181818] border border-[#303030] hover:border-[#D4AF37] text-[#F5F5F5] hover:text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
            <span>Open in Google Maps</span>
          </a>
        </div>

      </div>

    </div>
  );
};
