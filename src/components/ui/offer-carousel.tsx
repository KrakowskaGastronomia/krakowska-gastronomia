import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Tag } from "lucide-react";
import { cn } from "@/lib/utils"; // Your utility for merging Tailwind classes

// Define the type for a single offer item
export interface Offer {
  id: string | number;
  imageSrc: string;
  imageAlt: string;
  tag: string;
  title: string;
  description: string;
  brandLogoSrc: string;
  brandName: string;
  promoCode?: string;
  href: string;
}

// Props for the OfferCard component
interface OfferCardProps {
  offer: Offer;
}

// The individual card component with hover animation
const OfferCard = React.forwardRef<HTMLAnchorElement, OfferCardProps>(({ offer }, ref) => (
  <motion.a
    ref={ref}
    href={offer.href}
    className="relative flex-shrink-0 w-[300px] h-[380px] rounded-2xl overflow-hidden group snap-start border border-[#1A1614]/10 bg-white"
    whileHover={{ y: -8 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    style={{ perspective: "1000px" }}
  >
    {/* Background Image */}
    <img
      src={offer.imageSrc}
      alt={offer.imageAlt}
      className="absolute inset-0 w-full h-2/4 object-cover transition-transform duration-500 group-hover:scale-110"
    />
    {/* Card Content */}
    <div className="absolute bottom-0 left-0 right-0 h-2/4 bg-white p-5 flex flex-col justify-between">
      <div className="space-y-2">
        {/* Tag */}
        <div className="flex items-center text-xs text-[#6B6560]">
          <Tag className="w-4 h-4 mr-2 text-[#C4784A]" />
          <span>{offer.tag}</span>
        </div>
        {/* Title & Description */}
        <h3 className="text-xl font-normal font-serif text-[#1A1614] leading-tight transition-colors duration-300 group-hover:text-[#C4784A]">{offer.title}</h3>
        <p className="text-sm text-[#6B6560] font-light line-clamp-2">{offer.description}</p>
      </div>
      
      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-[#1A1614]/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#FAF8F4] flex items-center justify-center font-serif text-sm font-semibold text-[#C4784A] border border-[#1A1614]/10">
            {offer.brandName[0]}
          </div>
          <div>
            <p className="text-xs font-semibold text-[#1A1614]">{offer.brandName}</p>
            {offer.promoCode && (
              <p className="text-xs text-[#6B6560]">{offer.promoCode}</p>
            )}
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#FAF8F4] border border-[#1A1614]/10 flex items-center justify-center text-[#1A1614] transform transition-transform duration-300 group-hover:rotate-[-45deg] group-hover:bg-[#C4784A] group-hover:text-white">
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  </motion.a>
));
OfferCard.displayName = "OfferCard";

// Props for the OfferCarousel component
export interface OfferCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  offers: Offer[];
}

// The main carousel component with scroll functionality
const OfferCarousel = React.forwardRef<HTMLDivElement, OfferCarouselProps>(
  ({ offers, className, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("relative w-full", className)} {...props}>
        {/* Scrollable Container */}
        <div
          className="flex space-x-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory no-scrollbar"
        >
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </div>
    );
  }
);
OfferCarousel.displayName = "OfferCarousel";

export { OfferCarousel, OfferCard };
