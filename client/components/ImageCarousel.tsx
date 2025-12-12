import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselImage {
  id: number;
  icon: string;
  title: string;
  description: string;
  backgroundImage?: string;
}

interface ImageCarouselProps {
  images?: CarouselImage[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  height?: string;
}

const defaultImages: CarouselImage[] = [
  {
    id: 1,
    icon: "🎓",
    title: "Quality Training Programs",
    description: "Industry-certified courses for skill development",
    backgroundImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop",
  },
  {
    id: 2,
    icon: "🤝",
    title: "Community Partnership",
    description: "Working together to build sustainable communities",
    backgroundImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop",
  },
  {
    id: 3,
    icon: "💼",
    title: "Employment Generation",
    description: "Creating opportunities for career advancement",
    backgroundImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop",
  },
  {
    id: 4,
    icon: "🌱",
    title: "Sustainable Development",
    description: "Building a better future for all",
    backgroundImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop",
  },
  {
    id: 5,
    icon: "🏆",
    title: "Excellence in Training",
    description: "Recognized and awarded programs",
    backgroundImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=400&fit=crop",
  },
];

export default function ImageCarousel({
  images = defaultImages,
  autoPlay = true,
  autoPlayInterval = 5000,
  showDots = true,
  height = "h-96",
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(autoPlay);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlay, images.length, autoPlayInterval]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(autoPlay), 2000);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(autoPlay), 2000);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(autoPlay), 2000);
  };

  return (
    <div
      className={`relative w-full ${height} overflow-hidden rounded-2xl group`}
    >
      {/* Carousel Container */}
      <div className="relative w-full h-full">
        {images.map((image, index) => (
          <div
            key={image.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Slide Background */}
            <div className="absolute inset-0">
              {/* Background Image */}
              {image.backgroundImage && (
                <img
                  src={image.backgroundImage}
                  alt={image.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              {/* Blue Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/70 to-blue-800/70">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-20 -mb-20"></div>
              </div>
            </div>

            {/* Slide Content */}
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-white text-center px-4">
              <div className="text-8xl mb-6 animate-bounce">{image.icon}</div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
                {image.title}
              </h2>
              <p className="text-lg sm:text-xl text-blue-100 max-w-2xl">
                {image.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 text-white p-3 rounded-full backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Navigation */}
      {showDots && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-white w-8"
                  : "bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-5"></div>
    </div>
  );
}
