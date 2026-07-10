import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Calendar, Newspaper, ArrowUpRight } from 'lucide-react';
import { useProduct, useNavigation } from '../contexts';

export default function NewsView() {
  const { products } = useProduct();
  const { setCurrentView, setSelectedProduct } = useNavigation();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Por favor, introduza um endereço de e-mail válido.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('O e-mail introduzido não parece ser válido.');
      return;
    }
    setError('');
    setIsSubscribed(true);
    setEmail('');
  };

  // Get the 3 most recently added products or first 3
  const newArrivals = products.slice(0, 3);

  return (
    <div className="animate-in fade-in duration-300 max-w-[1440px] mx-auto px-6 md:px-16 py-28">
      
      {/* Editorial Header */}
      <div className="border-b border-[#E3E2E2] pb-10 mb-16 text-center md:text-left">
        <span className="font-sans text-xs font-bold tracking-[0.25em] text-gold uppercase block mb-3">
          Estúdio & Editorial
        </span>
        <h1 className="font-serif text-4xl md:text-6xl text-primary font-light tracking-tight leading-none uppercase">
          Crónicas & Novidades
        </h1>
        <p className="font-sans text-sm text-neutral-meta max-w-xl mt-4 font-light leading-relaxed">
          Explore os bastidores do atelier, as inspirações por trás das nossas coleções estruturais e os lançamentos cápsula mais recentes.
        </p>
      </div>

      {/* Featured Capsule Release */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24 items-stretch">
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E3E2E2] p-8 md:p-12 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-gold mb-6">
              <Calendar className="w-4 h-4" />
              <span className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase">Setembro 2026 — Próximo Lançamento</span>
            </div>
            
            <h2 className="font-serif text-3xl md:text-4xl text-primary font-light tracking-tight mb-4 uppercase">
              Coleção Cápsula "Línea"
            </h2>
            <p className="font-sans text-xs md:text-sm text-[#444748] leading-relaxed mb-6 font-light">
              Uma exploração radical da alfaiataria desconstruída. A coleção "Línea" foca-se na pureza geométrica, utilizando apenas tecidos estruturados de lã fria e algodão orgânico japonês de alta gramagem. Cada peça é concebida a partir de um único plano têxtil com o mínimo de costuras visíveis.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-[#EFEDED] pt-6 mb-8">
              <div>
                <span className="font-sans text-[9px] font-semibold text-neutral-meta uppercase tracking-widest block mb-1">Paleta</span>
                <span className="font-serif text-xs text-primary">Preto Puro, Grafite, Cru</span>
              </div>
              <div>
                <span className="font-sans text-[9px] font-semibold text-neutral-meta uppercase tracking-widest block mb-1">Confeção</span>
                <span className="font-serif text-xs text-primary">100% Manual sob Encomenda</span>
              </div>
              <div className="col-span-2 md:col-span-1">
                <span className="font-sans text-[9px] font-semibold text-neutral-meta uppercase tracking-widest block mb-1">Disponibilidade</span>
                <span className="font-serif text-xs text-gold">Apenas 15 exemplares/peça</span>
              </div>
            </div>
          </div>

          {/* Inline Form to subscribe to release updates */}
          <div className="border-t border-[#EFEDED] pt-8">
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <label className="font-sans text-[10px] font-bold tracking-[0.15em] text-primary block uppercase">
                  Registe-se para acesso antecipado
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-grow">
                    <input
                      type="email"
                      placeholder="Introduza o seu e-mail"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      className="w-full bg-[#FBFBFA] border border-[#E3E2E2] px-4 py-3 font-sans text-xs focus:outline-none focus:border-primary transition-colors text-primary rounded-none"
                    />
                    {error && (
                      <p className="absolute left-0 -bottom-5 text-[9px] font-sans text-red-500 tracking-wide">
                        {error}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-primary text-[#FBFBFA] hover:bg-gold hover:text-primary transition-colors font-sans text-[10px] font-bold uppercase tracking-widest shrink-0 flex items-center justify-center gap-2"
                  >
                    Notificar-me <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex items-center gap-3 text-emerald-700 bg-emerald-50 border border-emerald-200/50 p-4 transition-all animate-in zoom-in-95 duration-200">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider">Inscrição Confirmada</h4>
                  <p className="font-sans text-[11px] text-emerald-800/80 mt-0.5">
                    Irà receber um convite digital exclusivo 24 horas antes do lançamento oficial de "Línea".
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Artwork/Image Card */}
        <div className="lg:col-span-5 bg-primary relative min-h-[400px] flex flex-col justify-end p-8 text-[#FBFBFA] overflow-hidden group">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-luminosity transform transition-transform duration-1000 group-hover:scale-105"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCQb3Z2N771Uf19R65b8280f-90B09vW-8818-V2p80088Xk3V-C_n2-0D009p08V40BfU128pZ-7776f_Vw_Y08fV-V68fD0B-Cf92c0C8Y-386N_7V6_L-2p_Xv9tGfNMK7N0_vU-Z7hJ_Xy-W18UfN_9g168fD7T-p0GfN0K8fD09fK_S_N8_tV5_n806n9dK7r-C_r0x3-V7-8rF9C_Wv_X_9z9pGvM9hF6-U_C-L9aW')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent"></div>
          
          <div className="relative z-10">
            <span className="font-mono text-[9px] text-gold tracking-widest uppercase mb-1 block">Editorial Especial</span>
            <h3 className="font-serif text-2xl font-light tracking-tight uppercase mb-2">Simetria e Vazio</h3>
            <p className="font-sans text-xs text-[#FBFBFA]/70 leading-relaxed font-light">
              "No design de vestuário, o espaço entre o tecido e o corpo é onde a verdadeira arquitetura acontece. O vazio esculpe a forma." — AG Studio Design Core.
            </p>
          </div>
        </div>
      </div>

      {/* Two Columns: Editorial Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
        {/* Article 1 */}
        <div className="group">
          <div className="border-t border-[#E3E2E2] pt-8">
            <div className="flex items-center gap-3 text-neutral-meta mb-4">
              <Newspaper className="w-4 h-4" />
              <span className="font-sans text-[10px] font-bold tracking-[0.15em] uppercase">Crónica de Atelier — n.º 12</span>
            </div>
            <h3 className="font-serif text-2xl text-primary font-light tracking-tight uppercase group-hover:text-gold transition-colors duration-300 mb-3">
              A Origem do Linho Belga Pré-Lavado
            </h3>
            <p className="font-sans text-xs text-[#444748] leading-relaxed mb-4 font-light">
              Este Verão, o nosso atelier introduziu uma seleção de camisas e agasalhos confecionados em linho belga pré-lavado. Este têxtil excecional provém de uma fiação centenária na Flandres, que utiliza métodos biológicos de cultivo e processamento com água da chuva. O resultado é um tecido com uma textura rugosa mas de toque incrivelmente macio, que melhora com cada lavagem.
            </p>
            <p className="font-sans text-xs text-[#444748] leading-relaxed font-light mb-6">
              Ao contrário do linho industrial, a fiação artesanal preserva as pequenas imperfeições e as variações naturais de espessura do fio. No nosso processo, cada lote de linho é cortado de forma a que essas características orgânicas fiquem posicionadas nas zonas de maior foco visual das peças, tornando cada exemplar rigorosamente único.
            </p>
            <button 
              onClick={() => setCurrentView('storefront')}
              className="font-sans text-[10px] font-bold uppercase tracking-widest text-primary flex items-center gap-1.5 hover:text-gold transition-colors border-b border-primary hover:border-gold pb-0.5"
            >
              Ver Peças em Linho <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Article 2 */}
        <div className="group">
          <div className="border-t border-[#E3E2E2] pt-8">
            <div className="flex items-center gap-3 text-neutral-meta mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="font-sans text-[10px] font-bold tracking-[0.15em] uppercase">Filosofia de Produção</span>
            </div>
            <h3 className="font-serif text-2xl text-primary font-light tracking-tight uppercase group-hover:text-gold transition-colors duration-300 mb-3">
              O Manifesto da Costura Lenta (Slow Fashion)
            </h3>
            <p className="font-sans text-xs text-[#444748] leading-relaxed mb-4 font-light">
              No AG Studio, opomos-nos ativamente ao ritmo de consumo descartável da indústria da moda. Acreditamos que uma peça de vestuário de alta qualidade deve ser planeada como uma estrutura permanente. Por esta razão, não produzimos coleções sazonais em massa. Cada peça do nosso catálogo só é cortada e costurada após a confirmação da encomenda.
            </p>
            <p className="font-sans text-xs text-[#444748] leading-relaxed font-light mb-6">
              Este compromisso de costura lenta reduz a pegada ecológica ao eliminar stocks mortos e excedentes têxteis. Permite-nos também focar inteiramente na perfeição do acabamento. Cada costura invisível, cada botão de madrepérola e cada bainha confecionada manualmente recebem o tempo que a excelência exige.
            </p>
            <button 
              onClick={() => setCurrentView('about')}
              className="font-sans text-[10px] font-bold uppercase tracking-widest text-primary flex items-center gap-1.5 hover:text-gold transition-colors border-b border-primary hover:border-gold pb-0.5"
            >
              Conhecer a Nossa História <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Curated Row: New Additions to Checkout */}
      <div className="border-t border-[#E3E2E2] pt-16">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="font-sans text-[9px] font-bold tracking-[0.25em] text-neutral-meta uppercase">Lançamentos Recentes</span>
            <h3 className="font-serif text-2xl text-primary font-light uppercase">Recém-Chegados ao Catálogo</h3>
          </div>
          <button 
            onClick={() => setCurrentView('storefront')}
            className="font-sans text-[10px] font-bold tracking-widest uppercase text-primary hover:text-gold transition-colors underline hidden sm:block"
          >
            Ver Todo o Catálogo
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {newArrivals.map((prod) => (
            <div 
              key={prod.id} 
              onClick={() => {
                setSelectedProduct(prod);
                setCurrentView('product-detail');
              }}
              className="group cursor-pointer bg-[#FFFFFF] border border-[#E3E2E2] p-4 flex flex-col justify-between hover:border-primary transition-all duration-300"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#FBFBFA] mb-4 relative">
                <img 
                  src={prod.images[0]} 
                  alt={prod.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-2 left-2 bg-primary text-[#FBFBFA] text-[8px] font-sans font-bold uppercase tracking-[0.2em] px-2.5 py-1">
                  Novo
                </div>
              </div>
              <div>
                <span className="text-[9px] font-sans text-neutral-meta tracking-wider uppercase block mb-1">
                  {prod.category}
                </span>
                <h4 className="font-serif text-sm text-primary group-hover:text-gold transition-colors duration-300 line-clamp-1 uppercase">
                  {prod.name}
                </h4>
                <div className="flex justify-between items-center mt-2 border-t border-[#EFEDED] pt-2">
                  <span className="font-mono text-xs font-semibold text-primary">
                    {prod.price.toLocaleString('pt-MZ')} MZM
                  </span>
                  <span className="font-sans text-[9px] text-neutral-meta group-hover:text-primary transition-colors flex items-center gap-0.5">
                    Detalhes <ArrowRight className="w-2.5 h-2.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
