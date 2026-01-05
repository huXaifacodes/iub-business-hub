import { Product } from "@/types/product";
import { Eye, ShoppingBag } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

const ProductCard = ({ product, onClick }: ProductCardProps) => {
  const preview =
    product.videos?.[0] || product.images?.[0] || "";

  const isVideo = preview.endsWith(".mp4");

  return (
    <div
      onClick={onClick}
      className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-hover transition-all duration-500 cursor-pointer hover:-translate-y-2"
    >
      {/* MEDIA */}
      <div className="relative aspect-square overflow-hidden">
        {isVideo ? (
          <video
            src={preview}
            muted
            loop
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={preview}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <div className="bg-gold rounded-xl p-3">
            <Eye className="w-5 h-5 text-navy-dark" />
          </div>
        </div>

        {product.featured && (
          <div className="absolute top-3 left-3 bg-gold text-navy-dark text-xs font-bold px-3 py-1 rounded-full flex gap-1">
            <ShoppingBag className="w-3 h-3" />
            Featured
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
        <p className="text-gold font-bold mt-3">{product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
