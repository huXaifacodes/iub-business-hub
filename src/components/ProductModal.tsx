import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/types/product";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const ProductModal = ({ product, onClose }: ProductModalProps) => {
  const media = [...(product.videos ?? []), ...(product.images ?? [])];
  const [index, setIndex] = useState(0);

  const isVideo = (src: string) => src.endsWith(".mp4");

  const whatsappNumber = product.seller.whatsapp.replace(/[^0-9]/g, "");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  if (!media.length) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4">
      <div className="relative bg-card w-full max-w-md rounded-2xl overflow-hidden shadow-xl">

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-50 bg-white rounded-full p-2 shadow"
        >
          <X size={18} />
        </button>

        {/* MEDIA */}
        <div className="relative h-[260px] bg-black flex items-center justify-center">
          {isVideo(media[index]) ? (
            <video
              src={media[index]}
              controls
              autoPlay
              muted
              loop
              className="w-full h-full object-contain"
            />
          ) : (
            <img
              src={media[index]}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          )}

          {media.length > 1 && (
            <>
              <button
                onClick={() =>
                  setIndex((i) => (i === 0 ? media.length - 1 : i - 1))
                }
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                onClick={() =>
                  setIndex((i) => (i === media.length - 1 ? 0 : i + 1))
                }
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        {/* DETAILS */}
        <div className="p-4">
          <h2 className="text-lg font-bold">{product.name}</h2>

          <p className="text-sm text-muted-foreground mb-3">
            {product.description}
          </p>

          {/* SELLER INFO */}
          <div className="text-sm mb-3">
            <p className="font-medium">👤 {product.seller.name}</p>
            <p className="text-muted-foreground">
              📞 {product.seller.whatsapp}
            </p>
          </div>

          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-gold">{product.price}</span>
            <span className="text-xs bg-muted px-3 py-1 rounded-full">
              {product.category}
            </span>
          </div>

          {/* WHATSAPP BUTTON */}
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              `Hello ${product.seller.name}, I am interested in "${product.name}".`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-xl transition"
          >
            Contact on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
