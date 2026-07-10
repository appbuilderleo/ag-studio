import { useState } from 'react';
import { Color } from '../types';
import { ChevronDown, ArrowLeft, Ruler } from 'lucide-react';
import { useCart, useNavigation } from '../contexts';

export default function ProductDetail() {
  const { selectedProduct: product, setCurrentView } = useNavigation();
  const { handleAddToBag } = useCart();
  
  if (!product) return null;

  const [selectedColor, setSelectedColor] = useState<Color>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [accordionOpen, setAccordionOpen] = useState<{ [key: string]: boolean }>({
    composition: false,
    shipping: false,
  });

  // Size Guide Popup Modal State
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const toggleAccordion = (key: string) => {
    setAccordionOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const formatPrice = (value: number) => {
    return `${value.toLocaleString('pt-MZ')},00 MZM`;
  };

  const handleAdd = () => {
    handleAddToBag(product, selectedSize, selectedColor);
  };

  const onBack = () => {
    setCurrentView('storefront');
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 md:px-16 py-8 md:py-16 mt-20">
      
      {/* Back button */}
      <button 
        onClick={onBack}
        className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-neutral-meta hover:text-primary transition-colors flex items-center gap-2 mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar à Coleção
      </button>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16">
        
        {/* Left Column: Product Gallery */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col gap-6 md:gap-10">
          
          {/* Main big display images */}
          <div className="flex md:flex-col overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory gap-4 pb-4 md:pb-0 w-full">
            {product.images.map((img, idx) => (
              <div 
                key={idx} 
                className="snap-center shrink-0 w-[85vw] md:w-full aspect-[3/4] bg-[#F5F3F3] border border-[#EFEDED] overflow-hidden"
              >
                <img 
                  src={img} 
                  alt={`${product.name} - Vista ${idx + 1}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Sticky Sidebar Info */}
        <div className="md:col-span-5 lg:col-span-4 relative">
          <div className="md:sticky md:top-28 flex flex-col gap-8">
            
            {/* Header info */}
            <div className="flex flex-col gap-3">
              <span className="font-sans text-[11px] font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
                {product.category}
              </span>
              <h1 className="font-serif text-3xl md:text-4xl text-primary tracking-tight leading-tight">
                {product.name}
              </h1>
              <p className="font-sans text-lg font-medium text-[#1B1C1C] mt-1">
                {formatPrice(product.price)}
              </p>
            </div>

            <div className="w-full h-[1px] bg-[#E3E2E2]"></div>

            {/* Color Selector */}
            <div className="flex flex-col gap-4">
              <span className="font-sans text-xs font-semibold tracking-wider text-[#1B1C1C]">
                Cor: <span className="font-normal text-neutral-meta">{selectedColor.name}</span>
              </span>
              <div className="flex gap-4">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    aria-label={`Select color ${color.name}`}
                    style={{ backgroundColor: color.code }}
                    className={`w-8 h-8 rounded-full border transition-all ${
                      selectedColor.name === color.name
                        ? 'border-primary ring-2 ring-offset-2 ring-gold scale-105'
                        : 'border-[#EFEDED] hover:border-primary'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="font-sans text-xs font-semibold tracking-wider text-[#1B1C1C]">
                  Tamanho selecionado: <span className="text-gold font-bold">{selectedSize}</span>
                </span>
                <button 
                  onClick={() => setSizeGuideOpen(true)}
                  className="font-sans text-xs font-medium text-neutral-meta underline hover:text-primary transition-colors flex items-center gap-1"
                >
                  <Ruler className="w-3.5 h-3.5" /> Guia de Tamanhos
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {['S', 'M', 'L', 'XL'].map((size) => {
                  const available = product.sizes.includes(size) || size === 'Único';
                  return (
                    <button
                      key={size}
                      disabled={!available}
                      onClick={() => setSelectedSize(size)}
                      className={`h-12 flex items-center justify-center font-sans text-xs font-semibold uppercase transition-all border relative overflow-hidden ${
                        !available 
                          ? 'border-[#E3E2E2]/50 text-neutral-meta/40 cursor-not-allowed bg-neutral-50/50'
                          : selectedSize === size
                            ? 'border-gold bg-gold text-primary font-bold'
                            : 'border-[#EFEDED] bg-[#FBFBFA] hover:border-primary text-primary'
                      }`}
                    >
                      {size}
                      {!available && (
                        <div className="absolute inset-0 w-full h-[1px] bg-neutral-meta/30 rotate-45 top-1/2 left-0 origin-center -translate-y-1/2"></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add to Bag CTA */}
            <button 
              onClick={handleAdd}
              disabled={!product.inStock}
              className="w-full h-14 bg-[#121212] text-[#FBFBFA] hover:bg-gold hover:text-[#121212] font-sans text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 border border-transparent active:scale-[0.99]"
            >
              Adicionar ao Saco
            </button>

            {/* Description */}
            <div className="mt-2 text-[#444748] font-sans text-sm leading-relaxed">
              <p>{product.description}</p>
            </div>

            {/* Accordions */}
            <div className="flex flex-col border-t border-[#E3E2E2] mt-2">
              
              {/* Accordion Item 1: Composition & Care */}
              <div className="border-b border-[#E3E2E2]">
                <button 
                  onClick={() => toggleAccordion('composition')}
                  className="w-full py-4 flex justify-between items-center group text-left outline-none"
                >
                  <span className="font-sans text-xs font-bold tracking-[0.15em] uppercase text-primary group-hover:text-gold transition-colors">
                    Composição &amp; Cuidados
                  </span>
                  <ChevronDown className={`w-4 h-4 text-neutral-meta transition-transform duration-300 ${accordionOpen.composition ? 'rotate-180' : ''}`} />
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${accordionOpen.composition ? 'max-h-60 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <ul className="list-disc pl-4 space-y-2 text-xs text-[#444748] leading-relaxed">
                    {product.details.map((detail, index) => (
                      <li key={index}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Accordion Item 2: Shipping & Returns */}
              <div className="border-b border-[#E3E2E2]">
                <button 
                  onClick={() => toggleAccordion('shipping')}
                  className="w-full py-4 flex justify-between items-center group text-left outline-none"
                >
                  <span className="font-sans text-xs font-bold tracking-[0.15em] uppercase text-primary group-hover:text-gold transition-colors">
                    Envio &amp; Devoluções
                  </span>
                  <ChevronDown className={`w-4 h-4 text-neutral-meta transition-transform duration-300 ${accordionOpen.shipping ? 'rotate-180' : ''}`} />
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${accordionOpen.shipping ? 'max-h-60 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="text-xs text-[#444748] leading-relaxed">
                    Envio expresso gratuito para Moçambique e internacional em todas as encomendas superiores a 40.000 MZM. <br /><br />
                    As devoluções são aceites no prazo de 14 dias após a entrega, na sua condição original e embalagem selada. Custos de devolução a cargo do cliente, salvo defeitos de fabrico.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Size Guide Modal Dialog */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#121212]/40 backdrop-blur-sm" onClick={() => setSizeGuideOpen(false)}></div>
          <div className="relative bg-[#FBFBFA] border border-primary w-full max-w-lg p-8 z-10 animate-in fade-in zoom-in duration-200">
            <h3 className="font-serif text-2xl text-primary mb-6">Guia de Tamanhos</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans text-primary">
                <thead>
                  <tr className="border-b border-primary/20 pb-2">
                    <th className="py-2 font-bold uppercase tracking-wider">Tamanho</th>
                    <th className="py-2 font-bold uppercase tracking-wider">Peito (cm)</th>
                    <th className="py-2 font-bold uppercase tracking-wider">Cintura (cm)</th>
                    <th className="py-2 font-bold uppercase tracking-wider">Anca (cm)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E2E2]">
                  <tr>
                    <td className="py-3 font-semibold">S</td>
                    <td className="py-3 text-neutral-meta">84 - 88</td>
                    <td className="py-3 text-neutral-meta">64 - 68</td>
                    <td className="py-3 text-neutral-meta">90 - 94</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold">M</td>
                    <td className="py-3 text-neutral-meta">88 - 92</td>
                    <td className="py-3 text-neutral-meta">68 - 72</td>
                    <td className="py-3 text-neutral-meta">94 - 98</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold">L</td>
                    <td className="py-3 text-neutral-meta">92 - 96</td>
                    <td className="py-3 text-neutral-meta">72 - 76</td>
                    <td className="py-3 text-neutral-meta">98 - 102</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-semibold">XL</td>
                    <td className="py-3 text-neutral-meta">96 - 100</td>
                    <td className="py-3 text-neutral-meta">76 - 80</td>
                    <td className="py-3 text-neutral-meta">102 - 106</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <button 
              onClick={() => setSizeGuideOpen(false)}
              className="mt-8 w-full bg-primary text-[#FBFBFA] py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-gold hover:text-primary transition-colors"
            >
              Fechar Guia
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
