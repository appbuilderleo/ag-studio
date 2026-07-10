import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ViewType, Product } from '../types';

interface NavigationContextType {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  navigateToView: (view: ViewType, product?: Product | null) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [currentView, setCurrentView] = useState<ViewType>(() => {
    const saved = localStorage.getItem('ag_currentView');
    return (saved as ViewType) || 'storefront';
  });
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() => {
    const saved = localStorage.getItem('ag_selectedProduct');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem('ag_currentView', currentView);
  }, [currentView]);

  useEffect(() => {
    if (selectedProduct) {
      localStorage.setItem('ag_selectedProduct', JSON.stringify(selectedProduct));
    } else {
      localStorage.removeItem('ag_selectedProduct');
    }
  }, [selectedProduct]);

  const navigateToView = (view: ViewType, product: Product | null = null) => {
    setCurrentView(view);
    setSelectedProduct(product);
  };

  return (
    <NavigationContext.Provider value={{
      currentView,
      setCurrentView,
      selectedProduct,
      setSelectedProduct,
      navigateToView
    }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
