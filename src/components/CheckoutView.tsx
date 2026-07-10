import { useState, FormEvent, useEffect } from 'react';
import { Order, OrderItem } from '../types';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { useCart, useNavigation, useOrder, useAuth } from '../contexts';

export default function CheckoutView() {
  const { cart: cartItems, clearCart, setIsCartOpen } = useCart();
  const { handleCompleteCheckout } = useOrder();
  const { setCurrentView } = useNavigation();
  const { user, login } = useAuth();

  // Auth/Step states
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authError, setAuthError] = useState('');
  const [isAuthProcessing, setIsAuthProcessing] = useState(false);

  // Form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [complement, setComplement] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('Maputo');
  
  // Interaction States
  const [isProcessing, setIsProcessing] = useState(false);
  const [formError, setFormError] = useState('');

  // Pre-fill form if user is logged in
  useEffect(() => {
    if (user) {
      setFirstName(user.name || '');
      setLastName(user.lastName || '');
      setEmail(user.email || '');
      setAddress(user.address || '');
      setCity(user.city || 'Maputo');
      setPostalCode(user.postalCode || '');
    }
  }, [user]);

  const formatPrice = (value: number) => {
    return `${value.toLocaleString('pt-MZ')},00 MZM`;
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  };

  const onBack = () => {
    setCurrentView('storefront');
    setIsCartOpen(true);
  };

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setIsAuthProcessing(true);

    const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const payload = authMode === 'login' 
      ? { email: authEmail, password: authPassword }
      : { email: authEmail, password: authPassword, name: authName };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        login(data.token, data.user);
      } else {
        setAuthError(data.error || 'Ocorreu um erro');
      }
    } catch (err) {
      setAuthError('Erro ao contactar o servidor');
    }
    setIsAuthProcessing(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !address || !postalCode || !city) {
      setFormError('Por favor preencha todos os campos obrigatórios (*).');
      return;
    }
    setFormError('');
    setIsProcessing(true);

    // Simulate luxury processing lag (couture security processing)
    setTimeout(() => {
      const orderItems: OrderItem[] = cartItems.map(item => ({
        productName: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        size: item.selectedSize,
        colorName: item.selectedColor.name
      }));

      const newOrder: Order = {
        id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        clientName: firstName,
        clientLastName: lastName,
        email,
        address,
        complement,
        postalCode,
        city,
        date: new Date().toISOString(),
        total: calculateSubtotal(),
        status: 'Pendente',
        items: orderItems,
        userId: user?.id
      } as any; // Cast for now because order type might not have userId yet

      handleCompleteCheckout(newOrder);
      clearCart();
      setCurrentView('order-success');
      setIsProcessing(false);
    }, 2500);
  };

  const subtotal = calculateSubtotal();

  return (
    <div className="w-full max-w-[1440px] mx-auto px-6 md:px-16 pt-28 pb-16 min-h-screen">
      
      {/* Transactional Minimal Header bar / Alert */}
      <div className="flex justify-between items-center border-b border-[#E3E2E2] pb-6 mb-8">
        <button 
          onClick={onBack}
          className="font-sans text-xs font-semibold tracking-[0.15em] uppercase text-neutral-meta hover:text-primary transition-colors"
        >
          ← Voltar ao Saco
        </button>
        <div className="flex items-center gap-2 text-gold">
          <ShieldCheck className="w-4 h-4" />
          <span className="font-sans text-xs font-bold tracking-[0.15em] uppercase">Checkout Seguro</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Left Side: Checkout Form or Auth */}
        <div className="flex-1 lg:max-w-[720px]">
          
          {!user ? (
            <div className="mb-12">
              <h1 className="font-serif text-3xl text-primary mb-2">
                {authMode === 'login' ? 'Iniciar Sessão' : 'Registar Conta'}
              </h1>
              <p className="font-sans text-sm text-[#444748] mb-8">
                {authMode === 'login' 
                  ? 'Inicie sessão para aceder aos seus dados guardados e finalizar a compra rapidamente.' 
                  : 'Crie uma conta para facilitar as suas próximas compras e receber novidades exclusivas.'}
              </p>

              <form onSubmit={handleAuthSubmit} className="space-y-6">
                {authError && (
                  <div className="p-4 bg-red-50 text-red-600 font-sans text-sm mb-4">
                    {authError}
                  </div>
                )}
                
                {authMode === 'register' && (
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                      Nome <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      required
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                    />
                  </div>
                )}
                
                <div>
                  <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                    E-mail <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="email" 
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                  />
                </div>
                
                <div>
                  <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="password" 
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isAuthProcessing}
                  className="w-full bg-primary text-white font-sans text-sm tracking-[0.2em] font-bold py-4 mt-8 hover:bg-gold transition-colors duration-300 uppercase flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isAuthProcessing && <Loader2 className="w-4 h-4 animate-spin" />}
                  {authMode === 'login' ? 'Entrar e Continuar' : 'Registar e Continuar'}
                </button>
              </form>

              <div className="mt-8 text-center border-t border-[#E3E2E2] pt-6">
                <button 
                  onClick={() => {
                    setAuthMode(authMode === 'login' ? 'register' : 'login');
                    setAuthError('');
                  }}
                  className="font-sans text-xs tracking-widest text-[#444748] underline hover:text-gold transition-colors uppercase"
                >
                  {authMode === 'login' ? 'Não tem conta? Registe-se' : 'Já tem conta? Inicie Sessão'}
                </button>
              </div>
            </div>
          ) : (
            <div className="mb-12">
              <h1 className="font-serif text-3xl text-primary mb-2">Informação de Envio</h1>
              <p className="font-sans text-sm text-[#444748] mb-8">
                Preencha os detalhes para a entrega da sua encomenda sob medida.
              </p>

              {formError && (
                <div className="p-4 bg-red-50 text-red-600 font-sans text-sm mb-8">
                  {formError}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Contact */}
                <div className="space-y-6">
                  <h2 className="font-serif text-xl text-primary border-b border-[#E3E2E2] pb-2">Contacto</h2>
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                      E-mail <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                    />
                  </div>
                </div>

                {/* Shipping Address */}
                <div className="space-y-6 pt-4">
                  <h2 className="font-serif text-xl text-primary border-b border-[#E3E2E2] pb-2">Morada de Entrega</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                        Nome <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                        Apelido <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                      Morada Completa <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="text" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Rua, Avenida, Número..."
                      required
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                      Complemento (Opcional)
                    </label>
                    <input 
                      type="text" 
                      value={complement}
                      onChange={(e) => setComplement(e.target.value)}
                      placeholder="Apartamento, Bloco, etc."
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                        Código Postal <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        required
                        className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] font-bold tracking-[0.2em] text-[#444748] block mb-2 uppercase">
                        Cidade <span className="text-red-500">*</span>
                      </label>
                      <input 
                        type="text" 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                        className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <button 
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-primary text-white font-sans text-sm tracking-[0.2em] font-bold py-4 hover:bg-gold transition-colors duration-300 uppercase flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        A Processar Segurança
                      </>
                    ) : (
                      'Finalizar Encomenda'
                    )}
                  </button>
                  <p className="text-center font-sans text-[10px] tracking-widest text-[#444748] mt-4 uppercase">
                    Ao finalizar, concorda com as nossas políticas de atelier.
                  </p>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Right Side: Order Summary */}
        <div className="lg:w-[400px]">
          <div className="bg-[#FBFBFA] p-8 sticky top-32">
            <h2 className="font-serif text-2xl text-primary mb-6">Resumo da Encomenda</h2>
            
            <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-24 bg-[#EFEDED] flex-shrink-0">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover mix-blend-multiply opacity-90"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-sm text-primary mb-1">{item.product.name}</h3>
                    <p className="font-sans text-xs text-[#444748] mb-1">
                      {item.selectedColor.name} | {item.selectedSize}
                    </p>
                    <p className="font-sans text-xs text-neutral-meta">
                      Qtd: {item.quantity}
                    </p>
                    <p className="font-sans text-sm font-bold mt-2">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E3E2E2] pt-6 space-y-4">
              <div className="flex justify-between font-sans text-sm text-[#444748]">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between font-sans text-sm text-[#444748]">
                <span>Envio (Padrão)</span>
                <span>Grátis</span>
              </div>
              <div className="flex justify-between font-serif text-xl text-primary pt-4 border-t border-[#E3E2E2]">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
