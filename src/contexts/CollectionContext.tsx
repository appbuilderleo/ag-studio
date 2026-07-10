import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Collection {
  id: string;
  name: string;
  description: string | null;
  image: string | null;
  products?: any[]; // We can loosely type products for now
}

interface CollectionContextType {
  collections: Collection[];
  fetchCollections: () => Promise<void>;
  addCollection: (collection: Omit<Collection, 'id' | 'products'>) => Promise<void>;
  updateCollection: (id: string, collection: Partial<Collection>) => Promise<void>;
  deleteCollection: (id: string) => Promise<void>;
}

const CollectionContext = createContext<CollectionContextType | undefined>(undefined);

export function CollectionProvider({ children }: { children: React.ReactNode }) {
  const [collections, setCollections] = useState<Collection[]>([]);

  const fetchCollections = async () => {
    try {
      const res = await fetch('/api/collections');
      const data = await res.json();
      setCollections(data);
    } catch (err) {
      console.error('Failed to fetch collections', err);
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  const addCollection = async (collection: Omit<Collection, 'id' | 'products'>) => {
    const res = await fetch('/api/collections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(collection)
    });
    if (res.ok) await fetchCollections();
  };

  const updateCollection = async (id: string, collection: Partial<Collection>) => {
    const res = await fetch(`/api/collections/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(collection)
    });
    if (res.ok) await fetchCollections();
  };

  const deleteCollection = async (id: string) => {
    const res = await fetch(`/api/collections/${id}`, {
      method: 'DELETE'
    });
    if (res.ok) await fetchCollections();
  };

  return (
    <CollectionContext.Provider value={{ collections, fetchCollections, addCollection, updateCollection, deleteCollection }}>
      {children}
    </CollectionContext.Provider>
  );
}

export function useCollection() {
  const context = useContext(CollectionContext);
  if (context === undefined) {
    throw new Error('useCollection must be used within a CollectionProvider');
  }
  return context;
}
