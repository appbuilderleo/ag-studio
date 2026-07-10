import React, { createContext, useContext, useState, useEffect } from 'react';

export interface HeroSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}

export interface StoreSettings {
  id: string;
  isSliderEnabled: boolean;
  heroSlides: HeroSlide[];
}

interface SettingsContextType {
  settings: StoreSettings | null;
  loading: boolean;
  updateSettings: (newSettings: StoreSettings) => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        setSettings(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch settings', err);
        setLoading(false);
      });
  }, []);

  const updateSettings = async (newSettings: StoreSettings) => {
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings)
      });
      if (res.ok) {
        const updated = await res.json();
        setSettings(updated);
      } else {
        throw new Error('Falha no backend');
      }
    } catch (err) {
      console.error('Failed to update settings', err);
      throw err;
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, loading, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
