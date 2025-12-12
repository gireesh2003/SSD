import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryItems = [
  { id: 1, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.25 (3).jpeg" },
  { id: 2, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.25 (4).jpeg" },
  { id: 3, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.25 (5).jpeg" },
  { id: 4, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.26 (3).jpeg" },
  { id: 5, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.26 (4).jpeg" },
  { id: 6, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.26 (5).jpeg" },
  { id: 7, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.27 (3).jpeg" },
  { id: 8, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.27 (4).jpeg" },
  { id: 9, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.27 (5).jpeg" },
  { id: 10, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.28 (3).jpeg" },
  { id: 11, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.28 (4).jpeg" },
  { id: 12, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.28 (5).jpeg" },
  { id: 13, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.29 (3).jpeg" },
  { id: 14, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.29 (4).jpeg" },
  { id: 15, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.29 (5).jpeg" },
  { id: 16, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.30 (4).jpeg" },
  { id: 17, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.30 (5).jpeg" },
  { id: 18, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.30 (6).jpeg" },
  { id: 19, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.30 (7).jpeg" },
  { id: 20, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.31 (3).jpeg" },
  { id: 21, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.31 (4).jpeg" },
  { id: 22, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.31 (5).jpeg" },
  { id: 23, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.32 (2).jpeg" },
  { id: 24, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.32 (3).jpeg" },
  { id: 25, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.33 (4).jpeg" },
  { id: 26, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.33 (5).jpeg" },
  { id: 27, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.33 (6).jpeg" },
  { id: 28, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.33 (7).jpeg" },
  { id: 29, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.34 (3).jpeg" },
  { id: 30, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.34 (4).jpeg" },
  { id: 31, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.34 (5).jpeg" },
  { id: 32, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.35 (3).jpeg" },
  { id: 33, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.35 (4).jpeg" },
  { id: 34, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.35 (5).jpeg" },
  { id: 35, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.36 (3).jpeg" },
  { id: 36, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.36 (4).jpeg" },
  { id: 37, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.36 (5).jpeg" },
  { id: 38, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.37 (4).jpeg" },
  { id: 39, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.37 (5).jpeg" },
  { id: 40, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.37 (6).jpeg" },
  { id: 41, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.37 (7).jpeg" },
  { id: 42, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.38 (3).jpeg" },
  { id: 43, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.38 (4).jpeg" },
  { id: 44, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.38 (5).jpeg" },
  { id: 45, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.39 (3).jpeg" },
  { id: 46, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.39 (4).jpeg" },
  { id: 47, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.39 (5).jpeg" },
  { id: 48, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.40 (3).jpeg" },
  { id: 49, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.40 (4).jpeg" },
  { id: 50, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.40 (5).jpeg" },
  { id: 51, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.41 (3).jpeg" },
  { id: 52, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.41 (4).jpeg" },
  { id: 53, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.41 (5).jpeg" },
  { id: 54, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.42 (4).jpeg" },
  { id: 55, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.42 (5).jpeg" },
  { id: 56, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.42 (6).jpeg" },
  { id: 57, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.42 (7).jpeg" },
  { id: 58, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.43 (3).jpeg" },
  { id: 59, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.43 (4).jpeg" },
  { id: 60, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.43 (5).jpeg" },
  { id: 61, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.44 (3).jpeg" },
  { id: 62, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.44 (4).jpeg" },
  { id: 63, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.44 (5).jpeg" },
  { id: 64, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.45 (3).jpeg" },
  { id: 65, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.45 (4).jpeg" },
  { id: 66, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.45 (5).jpeg" },
  { id: 67, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.46 (4).jpeg" },
  { id: 68, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.46 (5).jpeg" },
  { id: 69, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.46 (6).jpeg" },
  { id: 70, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.46 (7).jpeg" },
  { id: 71, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.47 (3).jpeg" },
  { id: 72, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.47 (4).jpeg" },
  { id: 73, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.47 (5).jpeg" },
  { id: 74, src: "/images/gallery/WhatsApp Image 2025-11-22 at 07.37.48 (1).jpeg" },
];

  const handleNext = () => {
    if (selectedImage !== null) {
      const nextIndex = (selectedImage % galleryItems.length);
      setSelectedImage(nextIndex + 1);
    }
  };

  const handlePrev = () => {
    if (selectedImage !== null) {
      const prevIndex =
        selectedImage === 1 ? galleryItems.length - 1 : selectedImage - 2;
      setSelectedImage(prevIndex + 1);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-16 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Our Photo Gallery</h1>
        <p className="text-lg text-blue-100 max-w-2xl mx-auto">
          Explore our work, programs, and community impact.
        </p>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className="cursor-pointer overflow-hidden rounded-xl group"
                onClick={() => setSelectedImage(item.id)}
              >
                <img
                  src={item.src}
                  alt={`Gallery ${item.id}`}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 z-10"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>

            <div className="relative">
              <img
                src={galleryItems.find((img) => img.id === selectedImage)?.src}
                alt={`Gallery ${selectedImage}`}
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />

              <button
                onClick={handlePrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full hover:bg-gray-100"
              >
                <ChevronLeft className="w-6 h-6 text-blue-600" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full hover:bg-gray-100"
              >
                <ChevronRight className="w-6 h-6 text-blue-600" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
