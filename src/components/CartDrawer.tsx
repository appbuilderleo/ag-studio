import { X, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart, useNavigation } from '../contexts';

export default function CartDrawer() {
  const { cart: cartItems, isCartOpen: isOpen, setIsCartOpen, handleUpdateCartQuantity, handleRemoveCartItem } = useCart();
  const { setCurrentView } = useNavigation();

  const onClose = () => setIsCartOpen(false);

  const onCheckout = () => {
    setIsCartOpen(false);
    setCurrentView('checkout');
  };
  
  const formatPrice = (value: number) => {
    return `${value.toLocaleString('pt-MZ')},00 MZM`;
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Overlay Backdrop */}
      <div 
        className="absolute inset-0 bg-[#121212]/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-[480px] bg-[#FBFBFA] border-l border-[#E3E2E2] flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-[#E3E2E2]">
            <h2 className="font-serif text-2xl text-primary">A sua Seleção</h2>
            <button 
              onClick={onClose}
              className="text-neutral-meta hover:text-primary transition-colors outline-none"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
                <p className="font-serif text-lg text-neutral-meta">O seu saco está vazio.</p>
                <button
                  onClick={onClose}
                  className="font-sans text-xs font-bold tracking-[0.15em] uppercase border border-primary px-6 py-3 hover:bg-primary hover:text-[#FBFBFA] transition-all"
                >
                  Continuar Explorando
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-6 border-b border-[#E3E2E2]/30 pb-6 last:border-none">
                  {/* Item Image */}
                  <div className="w-24 h-32 bg-[#F5F3F3] shrink-0 overflow-hidden border border-[#EFEDED]">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex flex-col justify-between flex-1 py-1">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-sans text-xs font-bold tracking-[0.12em] text-primary uppercase">
                          {item.product.name}
                        </span>
                        <button 
                          onClick={() => handleRemoveCartItem(item.id)}
                          className="text-neutral-meta hover:text-error transition-colors"
                          aria-label="Remover item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="text-[11px] font-sans text-neutral-meta space-y-0.5 mb-4">
                        <p>Cor: {item.selectedColor.name}</p>
                        <p>Tamanho: {item.selectedSize}</p>
                      </div>
                    </div>

                    {/* Quantity & Price */}
                    <div className="flex justify-between items-center w-full">
                      <div className="flex items-center border border-[#E3E2E2]">
                        <button 
                          onClick={() => handleUpdateCartQuantity(item.id, -1)}
                          disabled={item.quantity <= 1}
                          className="px-3 py-1 text-neutral-meta hover:text-primary transition-colors disabled:opacity-30"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 font-sans text-xs font-semibold text-primary">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => handleUpdateCartQuantity(item.id, 1)}
                          className="px-3 py-1 text-neutral-meta hover:text-primary transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-sans text-sm font-semibold text-primary">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Action */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#E3E2E2] bg-[#FBFBFA]">
              <div className="flex justify-between items-center mb-4">
                <span className="font-sans text-xs font-semibold tracking-wider text-[#444748] uppercase">Subtotal</span>
                <span className="font-sans text-sm font-bold text-primary">{formatPrice(calculateSubtotal())}</span>
              </div>
              <p className="font-sans text-[11px] text-neutral-meta mb-6">
                Envio expresso incluído. Taxas calculadas no checkout.
              </p>
              
              <button 
                onClick={onCheckout}
                className="w-full bg-[#121212] text-[#FBFBFA] py-4 px-8 font-sans text-xs font-bold tracking-[0.2em] uppercase hover:bg-gold hover:text-[#121212] transition-colors duration-300 flex justify-center items-center gap-2 border border-transparent active:scale-[0.99]"
              >
                Checkout 
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
