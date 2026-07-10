import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { ProductProvider, CartProvider, OrderProvider, NavigationProvider, StylistProvider, SettingsProvider, CollectionProvider, AuthProvider } from './contexts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <ProductProvider>
        <NavigationProvider>
          <OrderProvider>
            <CartProvider>
              <StylistProvider>
                <SettingsProvider>
                  <CollectionProvider>
                    <App />
                  </CollectionProvider>
                </SettingsProvider>
              </StylistProvider>
            </CartProvider>
          </OrderProvider>
        </NavigationProvider>
      </ProductProvider>
    </AuthProvider>
  </StrictMode>,
);
