import React from 'react';
import { Product } from '../types';
import { useCart, useNavigation } from '../contexts';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { handleQuickAdd } = useCart();
  const { navigateToView } = useNavigation();

  // Format price in Portuguese/Mozambique style with dot separator
  const formatPrice = (value: number) => {
    return `${value.toLocaleString('pt-MZ')} MZM`;
  };

  return (
    <div 
      className="group cursor-pointer flex flex-col transition-all duration-300"
      onClick={() => navigateToView('product-detail', product)}
    >
      {/* Product Image Container */}
      <div className="relative w-full aspect-[3/4] bg-[#F5F3F3] overflow-hidden mb-4 border border-[#EFEDED] transition-all duration-500">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
        />

        {/* Quick Size Select Overlay on Hover */}
        {product.inStock ? (
          <div 
            className="absolute inset-x-0 bottom-0 bg-[#FBFBFA]/95 backdrop-blur-sm p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 border-t border-[#E3E2E2] flex justify-center items-center gap-4"
            onClick={(e) => e.stopPropagation()} // Prevent card click
          >
            <span className="text-[10px] font-sans font-bold tracking-widest text-neutral-meta mr-1 uppercase">
              Tamanhos:
            </span>
            <div className="flex gap-3">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleQuickAdd(product, size)}
                  className="font-sans text-xs font-bold text-primary hover:text-gold hover:underline transition-all uppercase"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 bg-[#FBFBFA]/70 backdrop-blur-[1px] flex items-center justify-center">
            <span className="font-sans text-xs font-bold tracking-[0.2em] text-neutral-meta uppercase border border-neutral-meta/30 px-3 py-1">
              Esgotado
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex justify-between items-start pt-1">
        <div className="flex flex-col">
          <h3 className="font-sans text-sm font-medium text-primary tracking-wide transition-colors group-hover:text-gold">
            {product.name}
          </h3>
          <span className="text-[11px] font-sans text-neutral-meta tracking-wider mt-0.5">
            {product.category}
          </span>
        </div>
        <span className="font-sans text-sm text-[#444748]">
          {formatPrice(product.price)}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;
