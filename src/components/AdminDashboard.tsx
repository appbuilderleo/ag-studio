import { useState, FormEvent, useEffect } from 'react';
import { Product } from '../types';
import { useOrder, useProduct, useSettings, useCollection, useAuth, useNavigation } from '../contexts';
import { 
  BarChart3, 
  ShoppingBag, 
  Users, 
  Settings, 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  Package,
  Plus,
  Trash2,
  Check,
  X,
  FileSpreadsheet,
  Grid,
  Pencil,
  LogOut,
  Truck,
  CheckCheck,
  UserCog
} from 'lucide-react';

type AdminTab = 'overview' | 'orders' | 'products' | 'collections' | 'clients' | 'config' | 'users';

export default function AdminDashboard() {
  const { orders, handleUpdateOrderStatus, unreadOrdersCount, setUnreadOrdersCount } = useOrder();
  const { products, addProduct: onAddProduct, updateProduct: onUpdateProduct, deleteProduct: onDeleteProduct } = useProduct();
  const { settings, updateSettings } = useSettings();
  const { collections, addCollection, updateCollection, deleteCollection } = useCollection();
  const { user, login, logout } = useAuth();
  const { setCurrentView } = useNavigation();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    if (user && user.role === 'GESTOR' && activeTab === 'overview') {
      setActiveTab('orders');
    }
  }, [user]);

  useEffect(() => {
    if (unreadOrdersCount > 0) {
      setUnreadOrdersCount(0);
    }
  }, [unreadOrdersCount, setUnreadOrdersCount]);

  const [localHeroSlides, setLocalHeroSlides] = useState<any[]>([]);
  const [localIsSliderEnabled, setLocalIsSliderEnabled] = useState(true);

  // States for user management
  const [adminUsers, setAdminUsers] = useState<User[]>([]);
  const [showUserForm, setShowUserForm] = useState(false);
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserLastName, setNewUserLastName] = useState('');
  
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editUserRole, setEditUserRole] = useState<'ADMIN' | 'GESTOR'>('GESTOR');
  
  const loadUsers = async () => {
    try {
      const res = await fetch('/api/users');
      if (res.ok) {
        setAdminUsers(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user?.role === 'ADMIN' && activeTab === 'users') {
      loadUsers();
    }
  }, [user, activeTab]);

  const handleAddUser = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newUserEmail,
          password: newUserPassword,
          name: newUserName,
          lastName: newUserLastName,
          role: 'GESTOR'
        })
      });
      if (res.ok) {
        setShowUserForm(false);
        setNewUserEmail('');
        setNewUserPassword('');
        setNewUserName('');
        setNewUserLastName('');
        loadUsers();
      } else {
        const error = await res.json();
        alert(error.error || 'Failed to create user');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const openUserEditForm = (u: User) => {
    setEditingUserId(u.id);
    setNewUserName(u.name);
    setNewUserLastName(u.lastName || '');
    setNewUserEmail(u.email);
    setNewUserPassword(''); // blank means don't change
    setEditUserRole(u.role as 'ADMIN' | 'GESTOR');
    setShowUserForm(true);
  };

  const handleUpdateUser = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingUserId) return;
    
    try {
      const body: any = {
        email: newUserEmail,
        name: newUserName,
        lastName: newUserLastName,
        role: editUserRole
      };
      if (newUserPassword) body.password = newUserPassword;

      const res = await fetch(`/api/users/${editingUserId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        setShowUserForm(false);
        setEditingUserId(null);
        setNewUserEmail('');
        setNewUserPassword('');
        setNewUserName('');
        setNewUserLastName('');
        setEditUserRole('GESTOR');
        loadUsers();
      } else {
        const error = await res.json();
        alert(error.error || 'Failed to update user');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (id === user?.id) return alert('Não pode eliminar a própria conta.');
    if (!confirm('Tem a certeza que deseja eliminar este utilizador?')) return;
    try {
      const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
      if (res.ok) loadUsers();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (settings) {
      setLocalHeroSlides(settings.heroSlides || []);
      setLocalIsSliderEnabled(settings.isSliderEnabled);
    }
  }, [settings]);
  
  // States for adding a new product
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Agasalhos');
  const [newProdGender, setNewProdGender] = useState('Unissexo');
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImg, setNewProdImg] = useState('');
  const [newProdCollectionId, setNewProdCollectionId] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // States for collections
  const [showColForm, setShowColForm] = useState(false);
  const [editingColId, setEditingColId] = useState<string | null>(null);
  const [colName, setColName] = useState('');
  const [colDesc, setColDesc] = useState('');
  const [colImg, setColImg] = useState('');

  const openEditForm = (p: Product) => {
    setEditingProductId(p.id);
    setNewProdName(p.name);
    setNewProdPrice(p.price.toString());
    setNewProdCategory(p.category);
    setNewProdGender(p.gender || 'Unissexo');
    setNewProdDesc(p.description);
    setNewProdImg(p.images[0] || '');
    setNewProdCollectionId(p.collectionId || '');
    setShowAddForm(true);
  };

  const openColEditForm = (c: any) => {
    setEditingColId(c.id);
    setColName(c.name);
    setColDesc(c.description || '');
    setColImg(c.image || '');
    setShowColForm(true);
  };

  // Stats calculation
  const paidOrders = orders.filter(o => ['Aprovado', 'Enviado', 'Entregue'].includes(o.status));
  const totalRevenue = paidOrders.reduce((sum, o) => sum + o.total, 0);
  const totalOrdersCount = orders.length;
  const avgOrderValue = paidOrders.length > 0 ? totalRevenue / paidOrders.length : 0;
  
  const shippedOrdersCount = orders.filter(o => o.status === 'Enviado').length;
  const deliveredOrdersCount = orders.filter(o => o.status === 'Entregue').length;
  
  // Format currency
  const formatPrice = (value: number) => {
    return `${value.toLocaleString('pt-MZ')} MZM`;
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProdImg(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleColImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setColImg(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;

    const imgUrl = newProdImg || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxTwWiaX-67H8tHGutuNMm8cLAhT_XKivxJG-A_BAL-luUow7GOCn7IkR6COBExGpRpf2xpaNnDEVuXHnGdxGNksb3h_CW9b6gZEBvTQReg-izOx64DvWg82RjYcBvU_15AoMYKup9X-aUIkzVHi6M7K6hm-0kYTET_SUugz_ru3FB6yNy5AwNFNKG-UhkhdhjG7iMnVU3GnWYn1nWl5aX7fL_M-RptZ7dgv26zqb09QrtHcpZEZ1_nJUaVr8V-KTb7vMZrruJTM_e';

    const newProduct: Product = {
      id: `custom-${Date.now()}`,
      name: newProdName,
      price: parseFloat(newProdPrice),
      category: newProdCategory,
      gender: newProdGender,
      images: [imgUrl],
      colors: [
        { name: 'Preto Atelier', code: '#121212' },
        { name: 'Branco Creme', code: '#FBFBFA' }
      ],
      sizes: ['S', 'M', 'L'],
      description: newProdDesc || 'Vestuário exclusivo de alta costura com corte estrutural e minimalista.',
      details: ['100% Tecido premium selecionado.', 'Feito artesanalmente sob medida.'],
      inStock: true,
      collectionId: newProdCollectionId || undefined
    };

    if (editingProductId) {
      onUpdateProduct(editingProductId, newProduct);
    } else {
      onAddProduct(newProduct);
    }
    
    // Clear Form
    setNewProdName('');
    setNewProdPrice('');
    setNewProdGender('Unissexo');
    setNewProdDesc('');
    setNewProdImg('');
    setNewProdCollectionId('');
    setEditingProductId(null);
    setShowAddForm(false);
  };

  const handleCreateCollection = (e: FormEvent) => {
    e.preventDefault();
    if (!colName) return;
    
    if (editingColId) {
      updateCollection(editingColId, { name: colName, description: colDesc, image: colImg });
    } else {
      addCollection({ name: colName, description: colDesc, image: colImg });
    }
    setColName(''); setColDesc(''); setColImg(''); setShowColForm(false); setEditingColId(null);
  };

  const handleAdminLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword })
      });
      const data = await res.json();
      if (res.ok && ['ADMIN', 'GESTOR'].includes(data.user.role)) {
        login(data.token, data.user);
        if (data.user.role === 'GESTOR' && activeTab === 'overview') {
          setActiveTab('orders');
        }
      } else {
        setLoginError('Acesso negado ou credenciais inválidas');
      }
    } catch (error) {
      setLoginError('Erro ao conectar ao servidor');
    }
  };

  if (!user || !['ADMIN', 'GESTOR'].includes(user.role)) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white p-8 border border-[#E5E5E5] shadow-sm">
          <div className="text-center mb-8">
            <h1 className="font-serif text-2xl tracking-widest text-primary mb-2">AG STUDIO</h1>
            <p className="font-sans text-xs tracking-[0.2em] text-[#444748] uppercase">Acesso Restrito</p>
          </div>
          <form onSubmit={handleAdminLogin}>
            {loginError && (
              <div className="mb-4 text-xs font-sans text-red-500 text-center">{loginError}</div>
            )}
            <div className="mb-6">
              <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Email</label>
              <input 
                type="email" 
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                required
              />
            </div>
            <div className="mb-8">
              <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Password</label>
              <input 
                type="password" 
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-primary text-white font-sans text-xs tracking-[0.2em] font-bold py-4 hover:bg-gold transition-colors duration-300 uppercase"
            >
              Entrar no Atelier
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#FBFBFA] pt-20">
      
      {/* SideNavBar - matching exact specs & Image 3 */}
      <aside className="hidden md:flex bg-[#FBFBFA] h-full w-64 border-r border-[#E3E2E2] flex-col py-8 gap-y-6 z-10 shrink-0">
        <div className="px-6 mb-4">
          <div className="font-sans text-[10px] font-bold tracking-[0.25em] text-primary uppercase mb-1">
            PAINEL DE CONTROLO
          </div>
          <div className="font-sans text-xs text-neutral-meta uppercase tracking-wider">
            Gestão &amp; Métricas
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {user?.role === 'ADMIN' && (
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-l-2 outline-none ${
                activeTab === 'overview'
                  ? 'text-[#D4AF37] border-[#D4AF37] bg-[#EFEDED]/40'
                  : 'text-neutral-meta border-transparent hover:bg-[#EFEDED]/20 hover:text-primary'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Visão Geral</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-l-2 outline-none ${
              activeTab === 'orders'
                ? 'text-[#D4AF37] border-[#D4AF37] bg-[#EFEDED]/40'
                : 'text-neutral-meta border-transparent hover:bg-[#EFEDED]/20 hover:text-primary'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Pedidos ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-l-2 outline-none ${
              activeTab === 'products'
                ? 'text-[#D4AF37] border-[#D4AF37] bg-[#EFEDED]/40'
                : 'text-neutral-meta border-transparent hover:bg-[#EFEDED]/20 hover:text-primary'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Produtos ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('collections')}
            className={`w-full flex items-center gap-3 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-l-2 outline-none ${
              activeTab === 'collections'
                ? 'text-[#D4AF37] border-[#D4AF37] bg-[#EFEDED]/40'
                : 'text-neutral-meta border-transparent hover:bg-[#EFEDED]/20 hover:text-primary'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>Colecções ({collections.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('clients')}
            className={`w-full flex items-center gap-3 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-l-2 outline-none ${
              activeTab === 'clients'
                ? 'text-[#D4AF37] border-[#D4AF37] bg-[#EFEDED]/40'
                : 'text-neutral-meta border-transparent hover:bg-[#EFEDED]/20 hover:text-primary'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Clientes</span>
          </button>

          {user?.role === 'ADMIN' && (
            <button
              onClick={() => setActiveTab('config')}
              className={`w-full flex items-center gap-3 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-l-2 outline-none ${
                activeTab === 'config'
                  ? 'text-[#D4AF37] border-[#D4AF37] bg-[#EFEDED]/40'
                  : 'text-neutral-meta border-transparent hover:bg-[#EFEDED]/20 hover:text-primary'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Loja</span>
            </button>
          )}

          {user?.role === 'ADMIN' && (
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 py-3 px-4 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-l-2 outline-none ${
                activeTab === 'users'
                  ? 'text-[#D4AF37] border-[#D4AF37] bg-[#EFEDED]/40'
                  : 'text-neutral-meta border-transparent hover:bg-[#EFEDED]/20 hover:text-primary'
              }`}
            >
              <UserCog className="w-4 h-4" />
              <span>Utilizadores</span>
            </button>
          )}
        </nav>

        {/* Profile bottom bar */}
        <div className="px-6 mt-auto pt-6 border-t border-[#E3E2E2] flex items-center justify-between pb-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[#FBFBFA] font-sans text-xs font-bold shrink-0">
              {user?.name?.charAt(0) || 'AG'}
            </div>
            <div className="overflow-hidden">
              <div className="font-sans text-[10px] uppercase tracking-widest font-bold text-primary truncate">
                {user?.name || 'Administrador'}
              </div>
              <span className="text-[10px] text-neutral-meta truncate block">{user?.email || 'admin@agstudio.com'}</span>
            </div>
          </div>
          
          <button 
            onClick={() => {
              logout();
              setCurrentView('storefront');
            }}
            className="text-neutral-meta hover:text-red-500 transition-colors p-2"
            title="Terminar Sessão"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="flex-1 overflow-y-auto w-full p-6 md:p-12">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="animate-in fade-in duration-300">
            <div className="mb-12">
              <h1 className="font-serif text-3xl md:text-4xl text-primary mb-2">Visão Geral</h1>
              <p className="font-sans text-sm text-neutral-meta">
                Métricas de desempenho em tempo real e fluxo recente de transações no atelier.
              </p>
            </div>

            {/* Top Metrics Bento Grid - matching precise layout guidelines */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              
              {/* Metric Card: Revenue */}
              <div className="bg-[#FBFBFA] border border-[#E3E2E2] p-6 flex flex-col justify-between h-40">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                    Receita Total
                  </span>
                  <DollarSign className="w-4 h-4 text-neutral-meta" />
                </div>
                <div>
                  <div className="font-serif text-2xl text-primary font-light">
                    {formatPrice(totalRevenue)}
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-[11px]">
                    <TrendingUp className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="text-[#D4AF37] font-semibold">+12.5%</span>
                    <span className="text-neutral-meta ml-1">vs mês passado</span>
                  </div>
                </div>
              </div>

              {/* Metric Card: Total Orders */}
              <div className="bg-[#FBFBFA] border border-[#E3E2E2] p-6 flex flex-col justify-between h-40">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                    Pedidos Totais
                  </span>
                  <ShoppingBag className="w-4 h-4 text-neutral-meta" />
                </div>
                <div>
                  <div className="font-serif text-2xl text-primary font-light">
                    {totalOrdersCount}
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-[11px]">
                    <TrendingUp className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="text-[#D4AF37] font-semibold">+5.2%</span>
                    <span className="text-neutral-meta ml-1">novas submissões</span>
                  </div>
                </div>
              </div>

              {/* Metric Card: Avg Order Value */}
              <div className="bg-[#FBFBFA] border border-[#E3E2E2] p-6 flex flex-col justify-between h-40">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                    Valor Médio
                  </span>
                  <FileSpreadsheet className="w-4 h-4 text-neutral-meta" />
                </div>
                <div>
                  <div className="font-serif text-2xl text-primary font-light">
                    {formatPrice(avgOrderValue)}
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-[11px]">
                    <span className="text-neutral-meta font-medium">Estável</span>
                    <span className="text-neutral-meta ml-1">base de luxo</span>
                  </div>
                </div>
              </div>

              {/* Metric Card: Conversion Rate */}
              <div className="bg-[#FBFBFA] border border-[#E3E2E2] p-6 flex flex-col justify-between h-40">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                    Taxa de Conversão
                  </span>
                  <TrendingUp className="w-4 h-4 text-neutral-meta" />
                </div>
                <div>
                  <div className="font-serif text-2xl text-primary font-light">
                    3.8%
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-[11px]">
                    <TrendingDown className="w-3.5 h-3.5 text-red-500" />
                    <span className="text-red-500 font-semibold">-1.1%</span>
                    <span className="text-neutral-meta ml-1">vs ontem</span>
                  </div>
                </div>
              </div>

              {/* Metric Card: Shipped Orders */}
              <div className="bg-[#FBFBFA] border border-[#E3E2E2] p-6 flex flex-col justify-between h-40">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                    Enviados
                  </span>
                  <Truck className="w-4 h-4 text-neutral-meta" />
                </div>
                <div>
                  <div className="font-serif text-2xl text-primary font-light">
                    {shippedOrdersCount}
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-[11px]">
                    <span className="text-blue-500 font-semibold uppercase text-[9px] tracking-widest">Em Trânsito</span>
                  </div>
                </div>
              </div>

              {/* Metric Card: Delivered Orders */}
              <div className="bg-[#FBFBFA] border border-[#E3E2E2] p-6 flex flex-col justify-between h-40">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                    Entregues
                  </span>
                  <CheckCheck className="w-4 h-4 text-neutral-meta" />
                </div>
                <div>
                  <div className="font-serif text-2xl text-primary font-light">
                    {deliveredOrdersCount}
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-[11px]">
                    <span className="text-green-600 font-semibold uppercase text-[9px] tracking-widest">Concluídos</span>
                  </div>
                </div>
              </div>

            </section>

            {/* Recent Orders table inside overview */}
            <section className="mb-12">
              <div className="flex justify-between items-end mb-8">
                <h2 className="font-serif text-xl text-primary">Pedidos Recentes</h2>
                <button 
                  onClick={() => setActiveTab('orders')}
                  className="font-sans text-xs font-bold tracking-[0.15em] text-primary border-b border-primary hover:opacity-75 pb-1"
                >
                  Ver Todos
                </button>
              </div>

              {/* Table structure matching exact HTML guidelines */}
              <div className="overflow-x-auto w-full border border-[#E3E2E2]">
                <table className="w-full text-left border-collapse min-w-[800px] bg-[#FFFFFF]">
                  <thead>
                    <tr className="border-b border-[#E3E2E2] bg-[#FBFBFA]">
                      <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                        ID
                      </th>
                      <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                        Cliente
                      </th>
                      <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                        Data
                      </th>
                      <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase text-right">
                        Total
                      </th>
                      <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                        Pagamento
                      </th>
                      <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">
                        Ação Rápida
                      </th>
                    </tr>
                  </thead>
                  <tbody className="font-sans text-xs text-primary divide-y divide-[#EFEDED]">
                    {orders.slice(0, 5).map((order) => (
                      <tr key={order.id} className="hover:bg-[#EFEDED]/20 transition-colors">
                        <td className="py-4 px-6 font-mono font-semibold">{order.id}</td>
                        <td className="py-4 px-6 font-medium">
                          {order.clientName} {order.clientLastName}
                        </td>
                        <td className="py-4 px-6 text-neutral-meta">
                          {new Date(order.date).toLocaleDateString('pt-MZ')}
                        </td>
                        <td className="py-4 px-6 text-right font-bold text-sm">
                          {formatPrice(order.total)}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 border border-[#E3E2E2] text-[9px] font-bold uppercase tracking-wider ${
                            order.status === 'Aprovado' ? 'text-gold' 
                            : order.status === 'Recusado' ? 'text-red-600'
                            : order.status === 'Enviado' ? 'text-blue-500'
                            : order.status === 'Entregue' ? 'text-green-600'
                            : 'text-amber-500'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              order.status === 'Aprovado' ? 'bg-gold' 
                              : order.status === 'Recusado' ? 'bg-red-600'
                              : order.status === 'Enviado' ? 'bg-blue-500'
                              : order.status === 'Entregue' ? 'bg-green-600'
                              : 'bg-amber-500'
                            }`} />
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          {order.status === 'Pendente' ? (
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleUpdateOrderStatus(order.id, 'Aprovado')}
                                className="p-1 hover:bg-[#D4AF37]/10 text-[#D4AF37] border border-transparent hover:border-gold/30 rounded-none"
                                title="Aprovar Pedido"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleUpdateOrderStatus(order.id, 'Recusado')}
                                className="p-1 hover:bg-red-50 text-red-600 border border-transparent hover:border-red-200 rounded-none"
                                title="Recusar Pedido"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ) : order.status === 'Aprovado' ? (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'Enviado')}
                              className="p-1 hover:bg-blue-50 text-blue-500 border border-transparent hover:border-blue-200 rounded-none flex items-center"
                              title="Marcar como Enviado"
                            >
                              <Truck className="w-4 h-4" />
                            </button>
                          ) : order.status === 'Enviado' ? (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'Entregue')}
                              className="p-1 hover:bg-green-50 text-green-600 border border-transparent hover:border-green-200 rounded-none flex items-center"
                              title="Marcar como Entregue"
                            >
                              <CheckCheck className="w-4 h-4" />
                            </button>
                          ) : (
                            <span className="text-neutral-meta font-medium">Arquivado</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div className="animate-in fade-in duration-300">
            <div className="mb-10 flex justify-between items-center">
              <div>
                <h1 className="font-serif text-3xl text-primary mb-2">Pedidos de Alta Costura</h1>
                <p className="font-sans text-sm text-neutral-meta">
                  Aprovação de transações exclusivas e controle de expedição.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto w-full border border-[#E3E2E2]">
              <table className="w-full text-left border-collapse min-w-[850px] bg-[#FFFFFF]">
                <thead>
                  <tr className="border-b border-[#E3E2E2] bg-[#FBFBFA]">
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">ID</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Cliente &amp; Contacto</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Itens Requisitados</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase text-right">Total</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Estado de Pagamento</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase text-center">Ações</th>
                  </tr>
                </thead>
                <tbody className="font-sans text-xs text-primary divide-y divide-[#EFEDED]">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#EFEDED]/20 transition-colors">
                      <td className="py-5 px-6 font-mono font-bold text-sm">{order.id}</td>
                      <td className="py-5 px-6">
                        <div className="font-semibold">{order.clientName} {order.clientLastName}</div>
                        <div className="text-[10px] text-neutral-meta">{order.email}</div>
                        <div className="text-[10px] text-neutral-meta mt-1">{order.address}, {order.city}</div>
                      </td>
                      <td className="py-5 px-6 max-w-xs">
                        <div className="space-y-1">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between text-[11px] gap-2 border-b border-[#EFEDED]/30 pb-0.5 last:border-none">
                              <span className="font-medium truncate">{it.productName} ({it.size})</span>
                              <span className="text-neutral-meta shrink-0">x{it.quantity}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="py-5 px-6 text-right font-bold text-sm">{formatPrice(order.total)}</td>
                      <td className="py-5 px-6">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 border border-[#E3E2E2] text-[9px] font-bold uppercase tracking-wider ${
                          order.status === 'Aprovado' ? 'text-gold' 
                          : order.status === 'Recusado' ? 'text-red-600'
                          : order.status === 'Enviado' ? 'text-blue-500'
                          : order.status === 'Entregue' ? 'text-green-600'
                          : 'text-amber-500'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            order.status === 'Aprovado' ? 'bg-gold' 
                            : order.status === 'Recusado' ? 'bg-red-600'
                            : order.status === 'Enviado' ? 'bg-blue-500'
                            : order.status === 'Entregue' ? 'bg-green-600'
                            : 'bg-amber-500'
                          }`} />
                          {order.status}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex gap-2 justify-center">
                          {order.status === 'Pendente' && (
                            <>
                              <button
                                onClick={() => handleUpdateOrderStatus(order.id, 'Aprovado')}
                                className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest border border-[#E3E2E2] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all bg-transparent rounded-none"
                              >
                                Aprovar
                              </button>
                              <button
                                onClick={() => handleUpdateOrderStatus(order.id, 'Recusado')}
                                className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest border border-[#E3E2E2] hover:border-red-400 hover:text-red-600 transition-all bg-transparent rounded-none"
                              >
                                Recusar
                              </button>
                            </>
                          )}
                          {order.status === 'Aprovado' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'Enviado')}
                              className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest border border-[#E3E2E2] hover:border-blue-400 hover:text-blue-500 transition-all bg-transparent rounded-none flex items-center gap-1"
                            >
                              <Truck className="w-3 h-3" /> Enviado
                            </button>
                          )}
                          {order.status === 'Enviado' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'Entregue')}
                              className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest border border-[#E3E2E2] hover:border-green-400 hover:text-green-600 transition-all bg-transparent rounded-none flex items-center gap-1"
                            >
                              <CheckCheck className="w-3 h-3" /> Entregue
                            </button>
                          )}
                          {(order.status === 'Entregue' || order.status === 'Recusado') && (
                            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-meta">
                              Arquivado
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCTS MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="animate-in fade-in duration-300">
            <div className="mb-10 flex justify-between items-center">
              <div>
                <h1 className="font-serif text-3xl text-primary mb-2">Coleção de Artigos</h1>
                <p className="font-sans text-sm text-neutral-meta">
                  Edição do catálogo de produtos e gerenciamento de inventário.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingProductId(null);
                  setNewProdName('');
                  setNewProdPrice('');
                  setNewProdCategory('Agasalhos');
                  setNewProdGender('Unissexo');
                  setNewProdDesc('');
                  setNewProdImg('');
                  setShowAddForm(!showAddForm);
                }}
                className="bg-primary text-[#FBFBFA] hover:bg-gold hover:text-primary py-3 px-6 font-sans text-xs font-bold tracking-[0.15em] uppercase flex items-center gap-2 duration-300 rounded-none border border-transparent outline-none"
              >
                <Plus className="w-4 h-4" /> Novo Produto
              </button>
            </div>

            {/* Add Product Form */}
            {showAddForm && (
              <form onSubmit={handleCreateProduct} className="mb-12 p-6 border border-primary bg-white max-w-2xl animate-in slide-in-from-top duration-300">
                <h3 className="font-serif text-xl mb-6">{editingProductId ? 'Editar Artigo' : 'Criar Novo Artigo'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Nome do Artigo *</label>
                    <input 
                      type="text" 
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      placeholder="ex: Trench Coat de Lã"
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Preço (MZM) *</label>
                    <input 
                      type="number" 
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(e.target.value)}
                      placeholder="ex: 85000"
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Categoria *</label>
                    <select 
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                    >
                      <option value="Agasalhos">Agasalhos</option>
                      <option value="Camisas">Camisas</option>
                      <option value="Calças">Calças</option>
                      <option value="Conjuntos">Conjuntos</option>
                      <option value="Acessórios">Acessórios</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Género *</label>
                    <select 
                      value={newProdGender}
                      onChange={(e) => setNewProdGender(e.target.value)}
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                    >
                      <option value="Masculino">Masculino</option>
                      <option value="Feminino">Feminino</option>
                      <option value="Unissexo">Unissexo</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Colecção (Opcional)</label>
                    <select 
                      value={newProdCollectionId}
                      onChange={(e) => setNewProdCollectionId(e.target.value)}
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                    >
                      <option value="">Sem Colecção</option>
                      {collections.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                  <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Imagem do Produto (Upload)</label>
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                    />
                    {newProdImg && (
                      <div className="mt-2 text-[10px] text-green-600 font-bold">
                        ✓ Imagem {newProdImg.startsWith('data:image') ? 'carregada' : 'existente'}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-8">
                  <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Descrição Editorial</label>
                  <textarea 
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    placeholder="Descrição para a página de detalhes..."
                    className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none min-h-[80px]"
                  />
                </div>

                <div className="flex gap-4">
                  <button 
                    type="submit"
                    className="bg-primary text-[#FBFBFA] hover:bg-gold hover:text-primary py-3 px-8 text-xs font-bold tracking-[0.15em] uppercase"
                  >
                    Confirmar Artigo
                  </button>
                  <button 
                    type="button"
                    onClick={() => {
                      setEditingProductId(null);
                      setShowAddForm(false);
                    }}
                    className="border border-[#E3E2E2] text-primary hover:bg-[#EFEDED]/30 py-3 px-8 text-xs font-bold tracking-[0.15em] uppercase"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}

            {/* List of current products in admin */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <div key={p.id} className="border border-[#E3E2E2] bg-white p-4 flex gap-4 animate-in fade-in duration-300">
                  <div className="w-20 h-24 bg-[#EFEDED] overflow-hidden border border-[#E3E2E2] shrink-0">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex flex-col justify-between flex-1 py-0.5">
                    <div>
                      <div className="font-serif text-base text-primary font-medium truncate">{p.name}</div>
                      <span className="text-[10px] font-sans font-bold tracking-widest text-gold uppercase">
                        {p.category} {p.gender && `• ${p.gender}`}
                      </span>
                      <p className="font-sans text-xs font-semibold text-[#444748] mt-1">{formatPrice(p.price)}</p>
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <span className={`text-[9px] font-bold uppercase tracking-wider ${p.inStock ? 'text-green-600' : 'text-neutral-meta'}`}>
                        {p.inStock ? '● Em Stock' : '○ Sem Stock'}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditForm(p)}
                          className="text-neutral-meta hover:text-primary p-1 transition-colors"
                          title="Editar Artigo"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteProduct(p.id)}
                          className="text-neutral-meta hover:text-red-600 p-1 transition-colors"
                          title="Eliminar Artigo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3.5: COLLECTIONS MANAGEMENT */}
        {activeTab === 'collections' && (
          <div className="animate-in fade-in duration-300">
            <div className="mb-10 flex justify-between items-center">
              <div>
                <h1 className="font-serif text-3xl text-primary mb-2">Gestão de Colecções</h1>
                <p className="font-sans text-sm text-neutral-meta">
                  Criação e edição de colecções de produtos.
                </p>
              </div>
              <button
                onClick={() => {
                  setEditingColId(null);
                  setColName('');
                  setColDesc('');
                  setColImg('');
                  setShowColForm(!showColForm);
                }}
                className="bg-primary text-[#FBFBFA] hover:bg-gold hover:text-primary py-3 px-6 font-sans text-xs font-bold tracking-[0.15em] uppercase flex items-center gap-2 duration-300 rounded-none border border-transparent outline-none"
              >
                <Plus className="w-4 h-4" /> Nova Colecção
              </button>
            </div>

            {/* Add Collection Form */}
            {showColForm && (
              <form onSubmit={handleCreateCollection} className="mb-12 p-6 border border-primary bg-white max-w-2xl animate-in slide-in-from-top duration-300">
                <h3 className="font-serif text-xl mb-6">{editingColId ? 'Editar Colecção' : 'Criar Nova Colecção'}</h3>
                
                <div className="mb-6">
                  <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Nome da Colecção *</label>
                  <input 
                    type="text" 
                    value={colName}
                    onChange={(e) => setColName(e.target.value)}
                    placeholder="ex: Outono/Inverno '26"
                    className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Imagem da Colecção (Upload)</label>
                  <input 
                    type="file"
                    accept="image/*"
                    onChange={handleColImageUpload}
                    className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                  />
                  {colImg && (
                    <div className="mt-2 text-[10px] text-green-600 font-bold">
                      ✓ Imagem {colImg.startsWith('data:image') ? 'carregada' : 'existente'}
                    </div>
                  )}
                </div>

                <div className="mb-8">
                  <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Descrição</label>
                  <textarea 
                    value={colDesc}
                    onChange={(e) => setColDesc(e.target.value)}
                    placeholder="Uma descrição da colecção..."
                    className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none min-h-[80px]"
                  />
                </div>

                <div className="flex gap-4">
                  <button 
                    type="submit"
                    className="bg-primary text-[#FBFBFA] hover:bg-gold hover:text-primary py-3 px-8 text-xs font-bold tracking-[0.15em] uppercase"
                  >
                    Guardar
                  </button>
                  <button 
                    type="button"
                    onClick={() => {
                      setEditingColId(null);
                      setShowColForm(false);
                    }}
                    className="border border-[#E3E2E2] text-primary hover:bg-[#EFEDED]/30 py-3 px-8 text-xs font-bold tracking-[0.15em] uppercase"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}

            {/* List of current collections in admin */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {collections.map((c) => (
                <div key={c.id} className="border border-[#E3E2E2] bg-white p-4 flex gap-4 animate-in fade-in duration-300">
                  {c.image && (
                    <div className="w-20 h-24 bg-[#EFEDED] overflow-hidden border border-[#E3E2E2] shrink-0">
                      <img src={c.image} alt={c.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  )}
                  <div className="flex flex-col justify-between flex-1 py-0.5">
                    <div>
                      <div className="font-serif text-base text-primary font-medium truncate">{c.name}</div>
                      <span className="text-[10px] font-sans font-bold tracking-widest text-neutral-meta uppercase">
                        {c.products?.length || 0} Produtos
                      </span>
                    </div>
                    <div className="flex justify-end mt-3 gap-2">
                      <button
                        onClick={() => openColEditForm(c)}
                        className="text-neutral-meta hover:text-primary p-1 transition-colors"
                        title="Editar Colecção"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteCollection(c.id)}
                        className="text-neutral-meta hover:text-red-600 p-1 transition-colors"
                        title="Eliminar Colecção"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CLIENTS */}
        {activeTab === 'clients' && (
          <div className="animate-in fade-in duration-300">
            <div className="mb-10">
              <h1 className="font-serif text-3xl text-primary mb-2">Registo de Clientes</h1>
              <p className="font-sans text-sm text-neutral-meta">
                Visualização de dados dos clientes e histórico de compras.
              </p>
            </div>

            <div className="overflow-x-auto w-full border border-[#E3E2E2]">
              <table className="w-full text-left border-collapse min-w-[700px] bg-[#FFFFFF]">
                <thead>
                  <tr className="border-b border-[#E3E2E2] bg-[#FBFBFA]">
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Cliente</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Localização</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Compras Totais</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Contacto</th>
                  </tr>
                </thead>
                <tbody className="font-sans text-xs text-primary divide-y divide-[#EFEDED]">
                  {/* Extract unique clients from orders */}
                  {Array.from(new Set(orders.map(o => o.email))).map((email) => {
                    const clientOrders = orders.filter(o => o.email === email);
                    const firstOrder = clientOrders[0];
                    const totalSpent = clientOrders.filter(o => o.status === 'Aprovado').reduce((sum, o) => sum + o.total, 0);

                    return (
                      <tr key={email} className="hover:bg-[#EFEDED]/20 transition-colors">
                        <td className="py-4 px-6 font-semibold">
                          {firstOrder?.clientName} {firstOrder?.clientLastName}
                        </td>
                        <td className="py-4 px-6 text-neutral-meta">
                          {firstOrder?.city}, Moçambique
                        </td>
                        <td className="py-4 px-6 font-bold text-sm">
                          {formatPrice(totalSpent)}
                        </td>
                        <td className="py-4 px-6 text-neutral-meta">
                          {email}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: CONFIG/LOJA */}
        {activeTab === 'config' && (
          <div className="animate-in fade-in duration-300">
            <div className="mb-12">
              <h1 className="font-serif text-3xl md:text-4xl text-primary mb-2">Vitrine e Configurações</h1>
              <p className="font-sans text-sm text-neutral-meta">
                Gerencie as fotos principais da página inicial e ative/desative o modo de apresentação (slider).
              </p>
            </div>

            <div className="bg-[#FBFBFA] border border-[#E3E2E2] p-8 mb-8">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-[#E3E2E2]">
                <div>
                  <h2 className="font-serif text-2xl text-primary">Slider da Página Inicial</h2>
                  <p className="text-sm text-neutral-meta mt-1">Exiba várias fotos passando automaticamente, ou apenas a primeira.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={localIsSliderEnabled} onChange={(e) => setLocalIsSliderEnabled(e.target.checked)} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#D4AF37]"></div>
                  <span className="ml-3 text-sm font-medium text-gray-900">{localIsSliderEnabled ? 'Ativado' : 'Desativado'}</span>
                </label>
              </div>

              <div className="space-y-6">
                {localHeroSlides.map((slide, idx) => (
                  <div key={idx} className="flex flex-col md:flex-row gap-6 p-4 border border-[#E3E2E2] bg-white">
                    <div className="w-full md:w-1/3 aspect-[4/5] bg-gray-100 flex items-center justify-center overflow-hidden">
                      {slide.image ? (
                        <img src={slide.image} alt="Slide" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xs text-neutral-meta">Sem imagem</span>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div>
                          <label className="text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Imagem (Upload)</label>
                          <input type="file" accept="image/*" onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const r = new FileReader();
                              r.onload = () => {
                                const newSlides = [...localHeroSlides];
                                newSlides[idx].image = r.result;
                                setLocalHeroSlides(newSlides);
                              };
                              r.readAsDataURL(file);
                            }
                          }} className="w-full text-xs" />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Título Principal (Gancho)</label>
                          <input type="text" value={slide.title} onChange={(e) => {
                            const newSlides = [...localHeroSlides];
                            newSlides[idx].title = e.target.value;
                            setLocalHeroSlides(newSlides);
                          }} className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold" />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Subtítulo</label>
                          <input type="text" value={slide.subtitle} onChange={(e) => {
                            const newSlides = [...localHeroSlides];
                            newSlides[idx].subtitle = e.target.value;
                            setLocalHeroSlides(newSlides);
                          }} className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold" />
                        </div>
                      </div>
                      <div className="mt-4 text-right">
                        <button type="button" onClick={() => {
                          const newSlides = [...localHeroSlides];
                          newSlides.splice(idx, 1);
                          setLocalHeroSlides(newSlides);
                        }} className="text-red-500 hover:text-red-700 text-xs font-bold uppercase tracking-wider flex items-center gap-2 ml-auto">
                          <Trash2 className="w-3 h-3" /> Remover Slide
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button type="button" onClick={() => {
                  setLocalHeroSlides([...localHeroSlides, { image: '', title: 'NOVA COLEÇÃO', subtitle: 'Descubra a vanguarda' }]);
                }} className="w-full border-2 border-dashed border-[#C4C7C7] py-6 flex items-center justify-center gap-2 text-neutral-meta hover:text-primary hover:border-primary transition-colors">
                  <Plus className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">Adicionar Nova Foto</span>
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-[#E3E2E2] flex justify-end">
                <button type="button" onClick={async () => {
                  try {
                    await updateSettings({ 
                      id: settings?.id || '', 
                      isSliderEnabled: localIsSliderEnabled, 
                      heroSlides: localHeroSlides 
                    });
                    alert('Configurações da loja salvas com sucesso!');
                  } catch (e) {
                    alert('Erro ao salvar! O servidor retornou um problema. Por favor, reinicie o servidor Backend.');
                  }
                }} className="bg-primary text-[#FBFBFA] hover:bg-gold hover:text-primary py-3 px-8 text-xs font-bold tracking-[0.15em] uppercase">
                  Salvar Definições da Loja
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: USERS */}
        {activeTab === 'users' && user?.role === 'ADMIN' && (
          <div className="animate-in fade-in duration-300">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h1 className="font-serif text-3xl md:text-4xl text-primary mb-2">Utilizadores</h1>
                <p className="font-sans text-sm text-neutral-meta">
                  Gestão de acessos à plataforma.
                </p>
              </div>
              <button 
                onClick={() => setShowUserForm(true)}
                className="bg-primary text-[#FBFBFA] flex items-center gap-2 hover:bg-gold transition-colors duration-300 py-3 px-6 text-[10px] font-bold tracking-[0.2em] uppercase"
              >
                <Plus className="w-4 h-4" />
                Adicionar Gestor
              </button>
            </div>

            <div className="bg-white border border-[#E3E2E2] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E3E2E2] bg-[#FBFBFA]">
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Nome</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Email</th>
                    <th className="py-4 px-6 font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Perfil</th>
                    <th className="py-4 px-6 text-right font-sans text-[10px] font-bold tracking-[0.15em] text-neutral-meta uppercase">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {adminUsers.map(u => (
                    <tr key={u.id} className="border-b border-[#E3E2E2] hover:bg-[#FBFBFA] transition-colors">
                      <td className="py-4 px-6 font-sans text-xs text-primary">{u.name} {u.lastName}</td>
                      <td className="py-4 px-6 font-sans text-xs text-neutral-meta">{u.email}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-block px-2 py-1 text-[10px] font-bold tracking-wider uppercase ${u.role === 'ADMIN' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button 
                          onClick={() => openUserEditForm(u)}
                          className="p-2 text-neutral-meta hover:text-gold transition-colors mr-2"
                          title="Editar"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        {u.id !== user.id && (
                          <button 
                            onClick={() => handleDeleteUser(u.id)}
                            className="p-2 text-neutral-meta hover:text-red-500 transition-colors"
                            title="Remover"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {adminUsers.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-xs text-neutral-meta uppercase tracking-widest">
                        Nenhum utilizador encontrado
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Modal: Add/Edit User */}
            {showUserForm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
                <div className="bg-white max-w-md w-full border border-[#E3E2E2] shadow-xl flex flex-col max-h-[90vh]">
                  <div className="flex justify-between items-center p-6 border-b border-[#E3E2E2]">
                    <h2 className="font-serif text-2xl text-primary">{editingUserId ? 'Editar Utilizador' : 'Novo Gestor'}</h2>
                    <button onClick={() => { setShowUserForm(false); setEditingUserId(null); }} className="text-neutral-meta hover:text-primary transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <form onSubmit={editingUserId ? handleUpdateUser : handleAddUser} className="p-6 overflow-y-auto space-y-6">
                    <div>
                      <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Nome</label>
                      <input type="text" required value={newUserName} onChange={e => setNewUserName(e.target.value)} className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none" />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Apelido</label>
                      <input type="text" value={newUserLastName} onChange={e => setNewUserLastName(e.target.value)} className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none" />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Email</label>
                      <input type="email" required value={newUserEmail} onChange={e => setNewUserEmail(e.target.value)} className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none" />
                    </div>
                    <div>
                      <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Palavra-passe {editingUserId && <span className="lowercase font-normal text-gray-400">(deixe em branco para não alterar)</span>}</label>
                      <input type="password" required={!editingUserId} value={newUserPassword} onChange={e => setNewUserPassword(e.target.value)} className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none" />
                    </div>
                    
                    {editingUserId && (
                      <div>
                        <label className="font-sans text-[10px] font-bold tracking-widest text-[#444748] block mb-2 uppercase">Perfil</label>
                        <select 
                          value={editUserRole} 
                          onChange={e => setEditUserRole(e.target.value as 'ADMIN' | 'GESTOR')} 
                          className="w-full bg-transparent border-b border-[#C4C7C7] py-2 font-sans text-sm focus:outline-none focus:border-gold rounded-none"
                        >
                          <option value="GESTOR">GESTOR</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      </div>
                    )}

                    <button type="submit" className="w-full bg-primary text-white font-sans text-[10px] font-bold tracking-[0.2em] uppercase py-4 hover:bg-gold transition-colors duration-300">
                      {editingUserId ? 'Salvar Alterações' : 'Criar Conta'}
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}
