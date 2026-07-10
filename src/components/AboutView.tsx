import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, History, Compass, Award } from 'lucide-react';
import { useNavigation } from '../contexts';

export default function AboutView() {
  const { setCurrentView } = useNavigation();
  // Tabs for the crafting process
  const [activeTab, setActiveTab] = useState<'sketch' | 'pattern' | 'cut' | 'stitch'>('sketch');

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Sob Medida', message: '' });
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError('O e-mail introduzido não parece ser válido.');
      return;
    }
    setError('');
    setIsSent(true);
    setFormData({ name: '', email: '', subject: 'Sob Medida', message: '' });
  };

  const processSteps = {
    sketch: {
      title: '1. O Desenho Conceptual',
      desc: 'Tudo começa com a busca pela harmonia e proporção anatómica. O designer elabora croquis focados em linhas retas, ângulos arquitetónicos e a relação da peça com o movimento do corpo. Nenhuma costura é supérflua; cada linha tem um propósito estrutural.',
      image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop'
    },
    pattern: {
      title: '2. A Modelagem Bidimensional',
      desc: 'Os croquis são traduzidos em moldes técnicos de papel pardo. No AG Studio, utilizamos técnicas avançadas de modelagem plana combinadas com "moulage" (modelagem tridimensional diretamente no manequim), garantindo caimentos perfeitos e volumes esculturais.',
      image: 'https://images.unsplash.com/photo-1524234107056-1c1f48f64ab8?q=80&w=800&auto=format&fit=crop'
    },
    cut: {
      title: '3. O Corte Preciso',
      desc: 'O corte é realizado manualmente de forma minuciosa sobre a mesa de madeira do atelier. Alinhamos rigorosamente o fio do tecido para evitar torções na peça final. Erros nesta fase são intoleráveis, pois trabalhamos com matérias-primas raras de tiragem limitada.',
      image: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=800&auto=format&fit=crop'
    },
    stitch: {
      title: '4. A Costura e Acabamento',
      desc: 'Com agulhas finas e linhas de alta resistência, a costureira inicia a montagem da estrutura. Empregamos técnicas de alfaiataria clássica, como costuras francesas invisíveis e bainhas feitas à mão. Os botões de madrepérola natural ou chifre prensado são costurados individualmente em cruz.',
      image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?q=80&w=800&auto=format&fit=crop'
    }
  };

  return (
    <div className="animate-in fade-in duration-300 max-w-[1440px] mx-auto px-6 md:px-16 py-28">
      
      {/* Page Header */}
      <div className="border-b border-[#E3E2E2] pb-10 mb-16 text-center md:text-left">
        <span className="font-sans text-xs font-bold tracking-[0.25em] text-gold uppercase block mb-3">
          Sobre o Atelier
        </span>
        <h1 className="font-serif text-4xl md:text-6xl text-primary font-light tracking-tight leading-none uppercase">
          Nossa Alma & Manifesto
        </h1>
        <p className="font-sans text-sm text-neutral-meta max-w-xl mt-4 font-light leading-relaxed">
          Fundado sobre os pilares da alfaiataria estrutural, da produção lenta de escassez refinada e do respeito irrepreensível pela geometria têxtil.
        </p>
      </div>

      {/* Philosophy Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
        {/* Core pillar 1 */}
        <div className="p-8 border border-[#E3E2E2] bg-[#FFFFFF] flex flex-col justify-between min-h-[300px]">
          <div>
            <div className="w-10 h-10 bg-gold/10 text-gold flex items-center justify-center mb-6">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-primary uppercase mb-3">Minimalismo Arquitetónico</h3>
            <p className="font-sans text-xs text-[#444748] leading-relaxed font-light">
              Despimos as peças de adornos supérfluos para focar inteiramente na clareza da forma. As nossas criações abraçam as silhuetas corporais com precisão geométrica, utilizando o espaço e a estrutura para criar elegância sem esforço.
            </p>
          </div>
          <span className="font-mono text-[9px] text-neutral-meta tracking-widest mt-6 block uppercase">Pilar n.º 01</span>
        </div>

        {/* Core pillar 2 */}
        <div className="p-8 border border-[#E3E2E2] bg-[#FFFFFF] flex flex-col justify-between min-h-[300px]">
          <div>
            <div className="w-10 h-10 bg-gold/10 text-gold flex items-center justify-center mb-6">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-primary uppercase mb-3">Confeção sob Encomenda</h3>
            <p className="font-sans text-xs text-[#444748] leading-relaxed font-light">
              Cada peça só é fabricada quando solicitada. Esta política de "zero-desperdício" elimina os impactos do sobre-stock comercial e permite-nos customizar as dimensões das peças para satisfazer as necessidades anatómicas de cada cliente.
            </p>
          </div>
          <span className="font-mono text-[9px] text-neutral-meta tracking-widest mt-6 block uppercase">Pilar n.º 02</span>
        </div>

        {/* Core pillar 3 */}
        <div className="p-8 border border-[#E3E2E2] bg-[#FFFFFF] flex flex-col justify-between min-h-[300px]">
          <div>
            <div className="w-10 h-10 bg-gold/10 text-gold flex items-center justify-center mb-6">
              <History className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl text-primary uppercase mb-3">Matérias Raras</h3>
            <p className="font-sans text-xs text-[#444748] leading-relaxed font-light">
              Trabalhamos exclusivamente com fibras naturais e éticas: linhos de fiação manual flemish, algodões japoneses de grão longo e lãs frias certificadas. Valorizamos as texturas orgânicas e as imperfeições nobres de tecidos autênticos.
            </p>
          </div>
          <span className="font-mono text-[9px] text-neutral-meta tracking-widest mt-6 block uppercase">Pilar n.º 03</span>
        </div>
      </div>

      {/* Our Story and Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-center">
        <div className="lg:col-span-5 relative h-[500px] border border-[#E3E2E2] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop" 
            alt="Atelier workshop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-primary/10"></div>
        </div>

        <div className="lg:col-span-7">
          <span className="font-sans text-xs font-bold tracking-[0.2em] text-gold uppercase block mb-2">A Trajetória</span>
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-light tracking-tight uppercase mb-6">Como Moldamos o Tempo</h2>
          
          <div className="space-y-8 font-sans">
            <div className="border-l-2 border-gold pl-6 relative">
              <span className="font-mono text-xs font-bold text-gold block mb-1">2023 — O Início</span>
              <p className="text-xs text-[#444748] leading-relaxed font-light">
                O AG Studio nasce como um manifesto contra a moda rápida e o vestuário massificado. Iniciamos as nossas atividades num modesto espaço no coração de Maputo, operando com apenas duas máquinas de costura industriais vintage restauradas e um alfaiate sénior especialista.
              </p>
            </div>
            
            <div className="border-l-2 border-gold pl-6 relative">
              <span className="font-mono text-xs font-bold text-gold block mb-1">2024 — Reconhecimento Geométrico</span>
              <p className="text-xs text-[#444748] leading-relaxed font-light">
                Ganhamos notoriedade local com a nossa primeira coleção cápsula de agasalhos estruturais. Arquitetos, designers e colecionadores de arte tornam-se os nossos principais patronos, elogiando o caimento exato e a paleta purista de cinzas e crus.
              </p>
            </div>

            <div className="border-l-2 border-[#E3E2E2] pl-6 relative">
              <span className="font-mono text-xs font-bold text-neutral-meta block mb-1">Presente — O Futuro da Costura Lenta</span>
              <p className="text-xs text-[#444748] leading-relaxed font-light">
                Expandimos o nosso alcance digital com uma boutique curada, mantendo o compromisso inabalável de confecionar cada peça manualmente sob encomenda. Lançamos o serviço "Atelier Sob Medida" online, permitindo ajustes anatómicos à distância.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Crafting Process Section */}
      <div className="border-t border-[#E3E2E2] pt-16 mb-24">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="font-sans text-[9px] font-bold tracking-[0.25em] text-neutral-meta uppercase">Garantia de Excelência</span>
          <h2 className="font-serif text-3xl text-primary font-light uppercase mt-1">O Nosso Processo Artesanal</h2>
          <p className="font-sans text-xs text-neutral-meta mt-2 font-light leading-relaxed">
            Cada artigo percorre quatro fases estritas de desenvolvimento em nossa alfaiataria antes de receber o carimbo de envio.
          </p>
        </div>

        {/* Tab Headers */}
        <div className="flex flex-wrap justify-center border-b border-[#E3E2E2] mb-8">
          {(['sketch', 'pattern', 'cut', 'stitch'] as const).map((step) => (
            <button
              key={step}
              onClick={() => setActiveTab(step)}
              className={`px-6 py-4 font-sans text-xs font-semibold tracking-widest uppercase border-b-2 transition-all ${
                activeTab === step 
                  ? 'border-gold text-primary font-bold' 
                  : 'border-transparent text-neutral-meta hover:text-primary'
              }`}
            >
              {step === 'sketch' && '1. O Desenho'}
              {step === 'pattern' && '2. A Modelagem'}
              {step === 'cut' && '3. O Corte'}
              {step === 'stitch' && '4. A Costura'}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-[#FFFFFF] border border-[#E3E2E2] p-8 md:p-12 min-h-[360px]">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-primary uppercase font-light">
              {processSteps[activeTab].title}
            </h3>
            <p className="font-sans text-xs md:text-sm text-[#444748] leading-relaxed font-light">
              {processSteps[activeTab].desc}
            </p>
            <div className="flex gap-4 pt-4 border-t border-[#EFEDED] text-[10px] font-sans text-neutral-meta">
              <div>
                <span className="font-bold text-primary block">Tolerância</span>
                <span>± 0.5 mm no corte</span>
              </div>
              <div>
                <span className="font-bold text-primary block">Executores</span>
                <span>Artesãos Certificados</span>
              </div>
              <div>
                <span className="font-bold text-primary block">Garantia</span>
                <span>Vitalícia nas Costuras</span>
              </div>
            </div>
          </div>
          
          <div className="h-[250px] md:h-[300px] w-full border border-[#E3E2E2] overflow-hidden">
            <img 
              src={processSteps[activeTab].image} 
              alt={processSteps[activeTab].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>

      {/* Contact Section / Bespoke Form */}
      <div id="contacto" className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-[#E3E2E2] pt-16">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="font-sans text-xs font-bold tracking-[0.2em] text-gold uppercase block">Consultas & Visitas</span>
            <h2 className="font-serif text-3xl text-primary font-light uppercase mt-1">Entre em Contacto</h2>
            <p className="font-sans text-xs text-neutral-meta mt-2 font-light leading-relaxed">
              Deseja agendar uma sessão com o designer para alfaiataria sob medida ou visitar o nosso atelier em Maputo? Escreva-nos diretamente.
            </p>
          </div>

          <div className="space-y-4 pt-4 font-sans text-xs">
            <div className="flex items-center gap-4 text-primary">
              <div className="w-8 h-8 rounded-full border border-[#E3E2E2] flex items-center justify-center text-gold">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold block uppercase tracking-wider text-[9px] text-neutral-meta">Endereço</span>
                <span className="font-light">Avenida Julius Nyerere, n.º 1420 — Maputo, Moçambique</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-primary">
              <div className="w-8 h-8 rounded-full border border-[#E3E2E2] flex items-center justify-center text-gold">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold block uppercase tracking-wider text-[9px] text-neutral-meta">E-mail</span>
                <span className="font-light">atelier@agstudio.com</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-primary">
              <div className="w-8 h-8 rounded-full border border-[#E3E2E2] flex items-center justify-center text-gold">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold block uppercase tracking-wider text-[9px] text-neutral-meta">Contacto Telefónico</span>
                <span className="font-light">+258 84 100 2000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Custom Form */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E3E2E2] p-8 md:p-10">
          {!isSent ? (
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <h3 className="font-serif text-xl text-primary uppercase">Pedido de Contacto</h3>
              
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-sans">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="font-sans text-[10px] font-bold tracking-wider text-[#444748] uppercase block">Nome Completo *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#FBFBFA] border border-[#E3E2E2] px-4 py-3 font-sans text-xs focus:outline-none focus:border-primary transition-colors text-primary"
                    placeholder="Ex: Ana Silva"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-sans text-[10px] font-bold tracking-wider text-[#444748] uppercase block">Endereço de E-mail *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#FBFBFA] border border-[#E3E2E2] px-4 py-3 font-sans text-xs focus:outline-none focus:border-primary transition-colors text-primary"
                    placeholder="Ex: ana.silva@provedor.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-sans text-[10px] font-bold tracking-wider text-[#444748] uppercase block">Assunto da Mensagem</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[#FBFBFA] border border-[#E3E2E2] px-4 py-3 font-sans text-xs focus:outline-none focus:border-primary transition-colors text-primary appearance-none cursor-pointer"
                >
                  <option value="Sob Medida">Serviço Sob Medida (Bespoke)</option>
                  <option value="Agendamento">Agendar Visita ao Atelier</option>
                  <option value="Inquérito">Dúvidas sobre Pedido ou Tamanho</option>
                  <option value="Parcerias">Parcerias & Colaborações</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="font-sans text-[10px] font-bold tracking-wider text-[#444748] uppercase block">Mensagem *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#FBFBFA] border border-[#E3E2E2] px-4 py-3 font-sans text-xs focus:outline-none focus:border-primary transition-colors text-primary resize-none"
                  placeholder="Descreva detalhadamente o seu pedido..."
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-[#FBFBFA] hover:bg-gold hover:text-primary transition-colors font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 rounded-none duration-300"
              >
                Enviar Mensagem <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          ) : (
            <div className="py-12 text-center flex flex-col items-center justify-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="font-sans text-[10px] font-bold tracking-[0.25em] text-emerald-600 uppercase">Enviado com Sucesso</span>
              <h3 className="font-serif text-2xl text-primary uppercase font-light">Mensagem Recebida</h3>
              <p className="font-sans text-xs text-neutral-meta max-w-sm leading-relaxed font-light">
                Obrigado pelo seu contacto. A nossa equipa de apoio ou o designer principal irá analisar a sua mensagem e responder num prazo máximo de 24 horas úteis.
              </p>
              <button 
                onClick={() => setIsSent(false)}
                className="mt-4 font-sans text-xs font-semibold tracking-wider text-primary underline hover:text-gold uppercase"
              >
                Enviar nova mensagem
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
