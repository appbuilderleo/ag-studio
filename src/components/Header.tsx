import { useState } from 'react';
import { ShoppingBag, User, Settings, Menu, X } from 'lucide-react';
import { useNavigation, useCart, useOrder } from '../contexts';

export default function Header() {
  const { currentView, setCurrentView } = useNavigation();
  const { cartTotalCount, setIsCartOpen } = useCart();
  const { unreadOrdersCount } = useOrder();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-40 bg-[#FBFBFA]/95 backdrop-blur-md border-b border-[#E3E2E2] transition-all duration-300">
      <div className="flex justify-between items-center w-full px-6 md:px-16 h-20 max-w-[1440px] mx-auto relative">
        
        {/* Left Side: Navigation Links & Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:gap-8 z-50">
          {currentView !== 'admin' && (
            <>
              {/* Mobile Hamburger */}
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-1.5 text-neutral-meta hover:text-primary transition-colors"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              {/* Desktop Nav */}
              <nav className="hidden md:flex gap-8">
              <button 
                onClick={() => setCurrentView('collections')}
                className={`font-sans text-xs font-semibold tracking-[0.15em] uppercase pb-1 transition-all duration-300 border-b ${
                  currentView === 'collections'
                    ? 'text-primary border-primary' 
                    : 'text-neutral-meta border-transparent hover:text-primary'
                }`}
              >
                Coleções
              </button>
              <button 
                onClick={() => setCurrentView('news')}
                className={`font-sans text-xs font-semibold tracking-[0.15em] uppercase pb-1 transition-all duration-300 border-b ${
                  currentView === 'news'
                    ? 'text-primary border-primary' 
                    : 'text-neutral-meta border-transparent hover:text-primary'
                }`}
              >
                Novidades
              </button>
              <button 
                onClick={() => setCurrentView('about')}
                className={`font-sans text-xs font-semibold tracking-[0.15em] uppercase pb-1 transition-all duration-300 border-b ${
                  currentView === 'about'
                    ? 'text-primary border-primary' 
                    : 'text-neutral-meta border-transparent hover:text-primary'
                }`}
              >
                Sobre
              </button>
              </nav>
            </>
          )}

          {/* Admin Back Link */}
          {currentView === 'admin' && (
            <button
              onClick={() => setCurrentView('storefront')}
              className="font-sans text-xs font-semibold tracking-[0.15em] uppercase pb-1 text-primary hover:opacity-70 transition-opacity flex items-center gap-1"
            >
              ← Voltar à Boutique
            </button>
          )}
        </div>

        {/* Center: Brand Logo */}
        <div className={`absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center z-40 transition-opacity ${isMobileMenuOpen ? 'opacity-0 md:opacity-100' : 'opacity-100'}`}>
          <button 
            onClick={() => { setCurrentView('storefront'); setIsMobileMenuOpen(false); }} 
            className="font-serif text-2xl sm:text-3xl md:text-4xl text-primary tracking-[-0.03em] hover:opacity-85 transition-opacity outline-none whitespace-nowrap"
          >
            AG STUDIO
          </button>
          <span className="text-[7px] sm:text-[9px] font-sans font-semibold tracking-[0.25em] text-neutral-meta -mt-1 uppercase whitespace-nowrap">
            Alta Costura & Minimalismo
          </span>
        </div>

        {/* Right Side: Quick Actions */}
        <div className="flex items-center gap-3 md:gap-6 z-50">
          {/* Quick Admin/Dashboard Switcher (Subtle Indicator) */}
          <button
            onClick={() => setCurrentView(currentView === 'admin' ? 'storefront' : 'admin')}
            title="Painel de Gestão"
            className={`relative p-1.5 transition-all duration-300 flex items-center justify-center border ${
              currentView === 'admin' 
                ? 'bg-primary text-[#FBFBFA] border-primary' 
                : 'text-neutral-meta border-transparent hover:text-primary hover:border-primary/20'
            }`}
          >
            <Settings className="w-[18px] h-[18px]" />
            {unreadOrdersCount > 0 && currentView !== 'admin' && (
              <span className="absolute -top-1 -right-1 bg-error text-white text-[9px] font-bold font-sans w-[15px] h-[15px] flex items-center justify-center border border-[#FBFBFA] rounded-full animate-pulse">
                {unreadOrdersCount}
              </span>
            )}
          </button>

          {/* Client Profile / Admin Quick Switch */}
          <button
            onClick={() => setCurrentView('admin')}
            title="Aceder como Administrador"
            className={`p-1.5 text-neutral-meta hover:text-primary hover:bg-neutral-100 transition-colors ${
              currentView === 'admin' ? 'hidden' : 'block'
            }`}
          >
            <User className="w-[18px] h-[18px]" />
          </button>

          {/* Shopping Bag Button */}
          {currentView !== 'admin' && (
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-1.5 text-neutral-meta hover:text-primary hover:bg-neutral-100 transition-colors"
              aria-label="Abrir saco de compras"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartTotalCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold text-primary text-[9px] font-bold font-sans w-[15px] h-[15px] flex items-center justify-center border border-[#FBFBFA] rounded-full">
                  {cartTotalCount}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu Drawer (Overlay) */}
      {isMobileMenuOpen && currentView !== 'admin' && (
        <div className="md:hidden fixed inset-x-0 top-20 bg-[#FBFBFA]/98 backdrop-blur-xl h-[calc(100vh-5rem)] z-30 flex flex-col items-center pt-16 gap-10 border-t border-[#E3E2E2] shadow-2xl animate-in slide-in-from-top-4 duration-300">
          <button 
            onClick={() => { setCurrentView('collections'); setIsMobileMenuOpen(false); }}
            className={`font-sans text-lg font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
              currentView === 'collections'
                ? 'text-primary' 
                : 'text-neutral-meta hover:text-primary'
            }`}
          >
            Coleções
          </button>
          <button 
            onClick={() => { setCurrentView('news'); setIsMobileMenuOpen(false); }}
            className={`font-sans text-lg font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
              currentView === 'news'
                ? 'text-primary' 
                : 'text-neutral-meta hover:text-primary'
            }`}
          >
            Novidades
          </button>
          <button 
            onClick={() => { setCurrentView('about'); setIsMobileMenuOpen(false); }}
            className={`font-sans text-lg font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
              currentView === 'about'
                ? 'text-primary' 
                : 'text-neutral-meta hover:text-primary'
            }`}
          >
            Sobre
          </button>
          
          <div className="mt-12 text-center flex flex-col gap-3">
            <span className="text-xs font-sans text-neutral-meta tracking-widest uppercase">Acesso à conta</span>
            <button
              onClick={() => { setCurrentView('admin'); setIsMobileMenuOpen(false); }}
              className="flex items-center gap-2 justify-center text-sm font-sans font-bold tracking-[0.1em] text-primary border border-primary px-6 py-2 hover:bg-primary hover:text-white transition-colors"
            >
              <User className="w-4 h-4" /> Entrar / Registar
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
