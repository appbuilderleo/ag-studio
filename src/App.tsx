import { useState, useEffect, useRef, useMemo } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import StylistDrawer from './components/StylistDrawer';
import CheckoutView from './components/CheckoutView';
import AdminDashboard from './components/AdminDashboard';
import NewsView from './components/NewsView';
import AboutView from './components/AboutView';
import CollectionsView from './components/CollectionsView';
import { CheckCircle, Sparkles, SlidersHorizontal, ArrowUpRight, Download, Loader2 } from 'lucide-react';
import { useProduct, useNavigation, useOrder, useStylist, useSettings } from './contexts';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

export default function App() {
  const { products } = useProduct();
  const { currentView, setCurrentView, selectedProduct, setSelectedProduct } = useNavigation();
  const { lastSubmittedOrder, setLastSubmittedOrder } = useOrder();
  const { setIsOpen: setIsStylistOpen } = useStylist();
  const { settings, loading: isSettingsLoading } = useSettings();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(-1);

  const heroSlides = settings?.heroSlides || [];
  const displaySlides = useMemo(() => {
    if (heroSlides.length === 2) {
      return [...heroSlides, ...heroSlides.map(s => ({ ...s, id: s.id + '-copy' }))];
    }
    return heroSlides;
  }, [heroSlides]);

  useEffect(() => {
    if (settings?.isSliderEnabled && displaySlides.length > 1) {
      const interval = setInterval(() => {
        setCurrentSlide((curr) => {
          setPrevSlide(curr);
          return (curr + 1) % displaySlides.length;
        });
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [settings?.isSliderEnabled, displaySlides.length]);

  const activeSlide = settings?.heroSlides && settings.heroSlides.length > 0 
    ? settings.heroSlides[currentSlide] 
    : (isSettingsLoading ? null : {
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0ZK2xC8zfkucseS-eCbio83_5ojWs47m0BwdYCUwu60xYTV9nwLyNDHl6fgCfuE3AbgIqVbrcfBrajTNCq3ElMY4itGj1kHNUTPai--RFiPoehIq3drqhsbC8YsqgFlrMKtzPdCEBORX204NPavvLkIV07rvkqC71Jd_3t4CMZJsJhz6rXAkIUIty0WyzbBAmGPVqX0FD2vGlGIFx9xhxOwPXZrfeo1zv6109yAU0AgXfVvN4_CmMSbH6WWbm4GrathMVqgwkqYhB",
        title: "O Arquivo Vol. 1",
        subtitle: "Uma exploração do minimalismo estrutural, geometria têxtil e escassez refinada de alta costura."
      });

  const receiptRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPDF = async () => {
    if (!receiptRef.current || !lastSubmittedOrder) return;
    try {
      setIsDownloading(true);
      // Wait for any animations to settle
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const canvas = await html2canvas(receiptRef.current, {
        scale: 2, // Higher quality
        backgroundColor: '#FFFFFF',
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      // Add a header title
      pdf.setFontSize(22);
      pdf.text('AG STUDIO - Comprovativo', 10, 20);
      
      pdf.addImage(imgData, 'JPEG', 10, 30, pdfWidth - 20, pdfHeight - 20);
      pdf.save(`Comprovativo-AG-Studio-${lastSubmittedOrder.id}.pdf`);
    } catch (err) {
      console.error('Failed to generate PDF', err);
      alert('Ocorreu um erro ao gerar o PDF. Tente novamente.');
    } finally {
      setIsDownloading(false);
    }
  };

  // --- Filtering/Sorting States for Storefront ---
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>('Todos');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('Todos');
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(100000);
  const [showFiltersDropdown, setShowFiltersDropdown] = useState(false);

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedProduct]);

  // --- Catalog Filters Logic ---
  const filteredProducts = products.filter((p) => {
    const matchesSize = selectedSizeFilter === 'Todos' || p.sizes.includes(selectedSizeFilter) || p.sizes.includes('Único');
    const matchesCategory = selectedCategoryFilter === 'Todos' || p.category === selectedCategoryFilter;
    const matchesPrice = p.price <= maxPriceFilter;
    return matchesSize && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFA] selection:bg-primary selection:text-[#FBFBFA]">
      
      {/* 1. Global Navigation Header */}
      <Header />

      {/* 2. Primary Views Router */}
      <main className="flex-grow">
        
        {/* VIEW A: STOREFRONT (Catalog / Home) */}
        {currentView === 'storefront' && (
          <div className="animate-in fade-in duration-300">
            
            {/* Editorial Hero Banner */}
            <section className="relative w-full h-[820px] bg-[#E3E2E2] overflow-hidden group">
              {isSettingsLoading ? (
                <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center">
                  <Loader2 className="w-8 h-8 animate-spin text-primary opacity-50" />
                </div>
              ) : settings?.isSliderEnabled && displaySlides.length > 1 ? (
                displaySlides.map((slide, idx) => {
                  const isCurrent = idx === currentSlide;
                  const isPrev = idx === prevSlide;

                  let positionClass = '';
                  if (isCurrent) {
                    // Active slide moves to 0
                    positionClass = 'translate-x-0 z-20 transition-transform duration-[1500ms] ease-in-out';
                  } else if (isPrev) {
                    // Outgoing slide moves to the right
                    positionClass = 'translate-x-full z-20 transition-transform duration-[1500ms] ease-in-out';
                  } else {
                    // Incoming slides wait on the left
                    positionClass = '-translate-x-full z-0 transition-none duration-0';
                  }

                  return (
                    <div 
                      key={slide.id || idx}
                      className={`absolute inset-0 w-full h-full ${positionClass}`}
                    >
                      <div 
                        className="absolute inset-0 bg-cover bg-top w-full h-full"
                        style={{ backgroundImage: `url('${slide.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
                      
                      <div className="absolute bottom-16 left-6 md:left-16 max-w-[1440px] mx-auto w-full flex flex-col items-start gap-4 z-30">
                        <span className="font-sans text-xs font-bold tracking-[0.3em] text-gold uppercase animate-pulse">
                          Coleção de Outono '26
                        </span>
                        <h1 className="font-serif text-3xl sm:text-4xl md:text-7xl text-[#FBFBFA] tracking-tight leading-none uppercase font-light drop-shadow-md w-full break-words hyphens-auto">
                          {slide.title}
                        </h1>
                        <p className="font-sans text-xs sm:text-sm md:text-base text-[#FBFBFA]/90 max-w-md font-light leading-relaxed tracking-wider drop-shadow-md">
                          {slide.subtitle}
                        </p>
                        
                        <button 
                          onClick={() => {
                            const el = document.getElementById('catalogo');
                            el?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="mt-6 px-8 py-3.5 border border-[#FBFBFA] text-[#FBFBFA] bg-transparent font-sans text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#FBFBFA] hover:text-primary transition-all duration-300"
                        >
                          Explorar Coleção
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : activeSlide ? (
                <div className="absolute inset-0 w-full h-full">
                  <div 
                    className="absolute inset-0 bg-cover bg-top w-full h-full transform transition-transform duration-[1500ms] ease-in-out group-hover:scale-105"
                    style={{ backgroundImage: `url('${activeSlide.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
                  
                  <div className="absolute bottom-16 left-6 md:left-16 max-w-[1440px] mx-auto w-full flex flex-col items-start gap-4 z-30">
                    <span className="font-sans text-xs font-bold tracking-[0.3em] text-gold uppercase animate-pulse">
                      Coleção de Outono '26
                    </span>
                    <h1 className="font-serif text-3xl sm:text-4xl md:text-7xl text-[#FBFBFA] tracking-tight leading-none uppercase font-light drop-shadow-md w-full break-words hyphens-auto">
                      {activeSlide.title}
                    </h1>
                    <p className="font-sans text-xs sm:text-sm md:text-base text-[#FBFBFA]/90 max-w-md font-light leading-relaxed tracking-wider drop-shadow-md">
                      {activeSlide.subtitle}
                    </p>
                    
                    <button 
                      onClick={() => {
                        const el = document.getElementById('catalogo');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="mt-6 px-8 py-3.5 border border-[#FBFBFA] text-[#FBFBFA] bg-transparent font-sans text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#FBFBFA] hover:text-primary transition-all duration-300"
                    >
                      Explorar Coleção
                    </button>
                  </div>
                </div>
              ) : null}

              {/* Slider Dots */}
              {settings?.isSliderEnabled && heroSlides.length > 1 && (
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-40">
                  {heroSlides.map((_, originalIdx) => {
                    const isActive = currentSlide % heroSlides.length === originalIdx;
                    return (
                      <button
                        key={originalIdx}
                        onClick={() => {
                          setPrevSlide(currentSlide);
                          // Calculate the closest target index in displaySlides that maps to this original index
                          // If currentSlide is 2 (clone of 0), and they click dot 1, we should go to 3 (clone of 1) to move forward.
                          // The easiest way is just to move forward.
                          let targetIdx = originalIdx;
                          if (displaySlides.length > heroSlides.length) {
                            if (currentSlide >= heroSlides.length) {
                              targetIdx = originalIdx + heroSlides.length;
                            }
                          }
                          setCurrentSlide(targetIdx);
                        }}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          isActive ? 'bg-gold w-6' : 'bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </section>

            {/* Catalog Section */}
            <section id="catalogo" className="max-w-[1440px] mx-auto px-6 md:px-16 py-24 scroll-mt-20">
              
              {/* Header with Title & Filter Actions */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 border-b border-[#E3E2E2] pb-6 gap-6">
                <div>
                  <h2 className="font-serif text-3xl text-primary font-light">Seleção Curada</h2>
                  <p className="text-xs text-neutral-meta font-sans mt-1">Peças confeccionadas manualmente sob encomenda no atelier.</p>
                </div>

                {/* Filters Trigger button */}
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <button
                    onClick={() => setShowFiltersDropdown(!showFiltersDropdown)}
                    className={`font-sans text-xs font-semibold uppercase tracking-[0.15em] flex items-center gap-2 px-4 py-2 border transition-all ${
                      showFiltersDropdown || selectedSizeFilter !== 'Todos' || selectedCategoryFilter !== 'Todos'
                        ? 'border-gold text-primary bg-[#FBFBFA]'
                        : 'border-[#E3E2E2] text-neutral-meta hover:text-primary hover:border-primary'
                    }`}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5 text-gold" />
                    Filtrar Catálogo
                  </button>
                </div>
              </div>

              {/* Collapsible filter controls */}
              {showFiltersDropdown && (
                <div className="mb-12 p-6 border border-[#E3E2E2] bg-[#FFFFFF] grid grid-cols-1 md:grid-cols-3 gap-8 animate-in slide-in-from-top duration-300">
                  {/* Category Filter */}
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">Categoria</label>
                    <div className="flex flex-wrap gap-2">
                      {['Todos', 'Agasalhos', 'Camisas', 'Calças', 'Conjuntos', 'Acessórios'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategoryFilter(cat)}
                          className={`px-3 py-1.5 font-sans text-xs border ${
                            selectedCategoryFilter === cat
                              ? 'bg-primary text-[#FBFBFA] border-primary'
                              : 'border-[#E3E2E2] hover:border-primary text-neutral-meta'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Size Filter */}
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">Tamanho</label>
                    <div className="flex flex-wrap gap-2">
                      {['Todos', 'S', 'M', 'L', 'XL', 'Único'].map((sz) => (
                        <button
                          key={sz}
                          onClick={() => setSelectedSizeFilter(sz)}
                          className={`w-10 h-10 font-sans text-xs border flex items-center justify-center ${
                            selectedSizeFilter === sz
                              ? 'bg-primary text-[#FBFBFA] border-primary font-bold'
                              : 'border-[#E3E2E2] hover:border-primary text-neutral-meta'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Filter range */}
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                      Preço Máximo: <span className="text-primary font-bold">{maxPriceFilter.toLocaleString('pt-MZ')} MZM</span>
                    </label>
                    <input 
                      type="range" 
                      min="10" 
                      max="100000" 
                      step="500"
                      value={maxPriceFilter}
                      onChange={(e) => setMaxPriceFilter(parseInt(e.target.value))}
                      className="w-full accent-gold h-1 bg-[#EFEDED]"
                    />
                    <div className="flex justify-between text-[10px] text-neutral-meta mt-1">
                      <span>10 MZM</span>
                      <span>100.000 MZM</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Dynamic curated grid mapping */}
              {filteredProducts.length === 0 ? (
                <div className="py-20 text-center border border-dashed border-[#E3E2E2]">
                  <p className="font-serif text-lg text-neutral-meta">Nenhum artigo encontrado com os filtros selecionados.</p>
                  <button 
                    onClick={() => {
                      setSelectedSizeFilter('Todos');
                      setSelectedCategoryFilter('Todos');
                      setMaxPriceFilter(100000);
                    }}
                    className="mt-4 font-sans text-xs font-semibold tracking-wider text-primary underline hover:text-gold"
                  >
                    Redefinir Filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
                  {filteredProducts.map((prod) => (
                    <ProductCard 
                      key={prod.id}
                      product={prod}
                    />
                  ))}
                </div>
              )}

              {/* Extra banner or details */}
              <div className="mt-28 border border-primary/10 p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-6 bg-[#FFFFFF]">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gold/10 text-gold text-lg">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-primary">Serviço de Atelier Sob Medida</h4>
                    <p className="text-xs text-neutral-meta font-sans mt-0.5">Adaptamos as nossas criações estruturais às suas dimensões anatómicas específicas.</p>
                  </div>
                </div>
                <button 
                  onClick={() => alert('Para agendar uma sessão com o designer, contacte: atelier@agstudio.com')}
                  className="px-6 py-3 bg-primary text-[#FBFBFA] hover:bg-gold hover:text-primary font-sans text-[10px] font-bold uppercase tracking-widest transition-all shrink-0"
                >
                  Agendar Sessão <ArrowUpRight className="w-3.5 h-3.5 inline ml-1" />
                </button>
              </div>

            </section>
          </div>
        )}

        {/* VIEW B: PRODUCT DETAIL VIEW */}
        {currentView === 'product-detail' && selectedProduct && (
          <ProductDetail />
        )}

        {/* VIEW C: CHECKOUT VIEW */}
        {currentView === 'checkout' && (
          <CheckoutView />
        )}

        {/* VIEW D: ADMIN MANAGEMENT VIEW */}
        {currentView === 'admin' && (
          <AdminDashboard />
        )}

        {/* VIEW F: NEWS VIEW */}
        {currentView === 'news' && (
          <NewsView />
        )}

        {/* VIEW G: ABOUT VIEW */}
        {currentView === 'about' && (
          <AboutView />
        )}

        {/* VIEW H: COLLECTIONS VIEW */}
        {currentView === 'collections' && (
          <CollectionsView />
        )}

        {/* VIEW E: ORDER SUCCESS VIEW */}
        {currentView === 'order-success' && lastSubmittedOrder && (
          <div className="w-full max-w-2xl mx-auto px-6 py-32 text-center flex flex-col items-center justify-center animate-in zoom-in duration-300">
            <div className="p-4 bg-gold/10 text-gold rounded-full mb-6">
              <CheckCircle className="w-12 h-12" />
            </div>
            
            <span className="font-sans text-xs font-bold tracking-[0.25em] text-gold uppercase mb-2">
              Transação Aprovada
            </span>
            <h1 className="font-serif text-4xl text-primary tracking-tight mb-4">
              Encomenda Registada no Atelier
            </h1>
            <p className="font-sans text-sm text-[#444748] max-w-md leading-relaxed mb-8">
              Agradecemos a sua preferência pelo AG Studio. O seu pedido <span className="font-mono font-bold text-primary">{lastSubmittedOrder.id}</span> foi recebido e está agora em processamento pela nossa equipa de costura.
            </p>

            <div ref={receiptRef} className="w-full border border-[#E3E2E2] bg-[#FFFFFF] p-6 text-left space-y-3 mb-10 text-xs font-sans">
              <div className="flex justify-between border-b border-[#EFEDED] pb-2 font-bold">
                <span>Resumo do Pedido</span>
                <span>{lastSubmittedOrder.id}</span>
              </div>
              <div className="space-y-1.5 py-1 text-neutral-meta">
                {lastSubmittedOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>{item.productName} ({item.size}) x{item.quantity}</span>
                    <span className="font-semibold text-primary">{item.price.toLocaleString('pt-MZ')} MZM</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between border-t border-[#EFEDED] pt-2 font-bold text-sm text-primary">
                <span>Total Pago</span>
                <span>{lastSubmittedOrder.total.toLocaleString('pt-MZ')} MZM</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm mx-auto">
              <button 
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="flex-1 flex justify-center items-center gap-2 px-6 py-4 border border-[#E3E2E2] text-primary hover:bg-[#EFEDED]/30 transition-colors font-sans text-[10px] font-bold tracking-[0.2em] uppercase duration-300 rounded-none disabled:opacity-50"
              >
                {isDownloading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Gerando...</>
                ) : (
                  <><Download className="w-4 h-4" /> Guardar PDF</>
                )}
              </button>
              <button 
                onClick={() => {
                  setLastSubmittedOrder(null);
                  setCurrentView('storefront');
                }}
                className="flex-1 px-6 py-4 bg-primary text-[#FBFBFA] hover:bg-gold hover:text-primary transition-colors font-sans text-[10px] font-bold tracking-[0.2em] uppercase duration-300 rounded-none"
              >
                Voltar ao Início
              </button>
            </div>
          </div>
        )}

      </main>

      {/* 3. Sliding Shopping Cart Drawer */}
      <CartDrawer />

      {/* 4. Sliding Stylist Drawer */}
      <StylistDrawer />

      {/* 5. Personal Stylist FAB */}
      {currentView !== 'admin' && (
        <button
          onClick={() => setIsStylistOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-primary text-white p-4 rounded-full shadow-2xl hover:bg-gold hover:scale-110 transition-all duration-300 group"
          aria-label="Falar com Personal Stylist"
        >
          <Sparkles className="w-6 h-6 animate-pulse" />
          <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-primary text-xs font-bold px-3 py-1.5 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Personal Stylist IA
          </span>
        </button>
      )}

      {/* 4. Editorial Premium Footer (Suppressed in Admin view) */}
      {currentView !== 'admin' && (
        <footer className="w-full border-t border-[#E3E2E2] bg-[#FBFBFA] mt-24">
          <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-16 py-12 w-full max-w-[1440px] mx-auto gap-8">
            <div className="flex flex-col items-center md:items-start gap-1">
              <span className="font-serif text-lg tracking-wider text-primary">
                AG STUDIO
              </span>
              <span className="font-sans text-[10px] text-neutral-meta tracking-[0.2em] uppercase">
                Alta Costura & Minimalismo
              </span>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center text-center md:text-left">
              <span className="font-sans text-[11px] text-neutral-meta uppercase tracking-wider">
                © {new Date().getFullYear()} AG STUDIO. TODOS OS DIREITOS RESERVADOS.
              </span>
              <div className="flex flex-wrap justify-center gap-6 text-[10px] font-sans font-bold tracking-widest uppercase text-neutral-meta">
                <button onClick={() => setCurrentView('storefront')} className="hover:text-primary transition-colors uppercase">Coleções</button>
                <button onClick={() => setCurrentView('news')} className="hover:text-primary transition-colors uppercase">Novidades</button>
                <button onClick={() => setCurrentView('about')} className="hover:text-primary transition-colors uppercase">Sobre</button>
                <button 
                  onClick={() => {
                    setCurrentView('about');
                    setTimeout(() => {
                      document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }} 
                  className="hover:text-primary transition-colors uppercase"
                >
                  Contacto
                </button>
              </div>
            </div>
          </div>
        </footer>
      )}

    </div>
  );
}
