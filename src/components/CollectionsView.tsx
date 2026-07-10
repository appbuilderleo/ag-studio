import { useState } from 'react';
import { useCollection, useProduct, useNavigation } from '../contexts';
import ProductCard from './ProductCard';

export default function CollectionsView() {
  const { collections } = useCollection();
  const { products } = useProduct();
  const { setSelectedProduct, setCurrentView } = useNavigation();
  
  const [selectedCollectionId, setSelectedCollectionId] = useState<string | null>(null);

  if (selectedCollectionId) {
    const collection = collections.find(c => c.id === selectedCollectionId);
    if (!collection) return null;

    const collectionProducts = products.filter(p => p.collectionId === selectedCollectionId);

    return (
      <div className="pt-24 pb-20 px-6 md:px-16 max-w-[1440px] mx-auto min-h-screen animate-in fade-in duration-500">
        <button 
          onClick={() => setSelectedCollectionId(null)}
          className="text-xs font-sans font-bold tracking-[0.15em] uppercase text-neutral-meta hover:text-primary mb-12 flex items-center gap-2"
        >
          ← Voltar às Colecções
        </button>

        <div className="mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-primary mb-4">{collection.name}</h1>
          {collection.description && (
            <p className="font-sans text-sm md:text-base text-neutral-meta max-w-2xl leading-relaxed">
              {collection.description}
            </p>
          )}
        </div>

        {collectionProducts.length === 0 ? (
          <div className="text-center py-20 border border-[#E3E2E2] bg-white">
            <h2 className="font-serif text-xl text-primary mb-2">Colecção Vazia</h2>
            <p className="font-sans text-sm text-neutral-meta">Ainda não existem produtos nesta colecção.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {collectionProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 px-6 md:px-16 max-w-[1440px] mx-auto min-h-screen animate-in fade-in duration-500">
      <div className="text-center mb-16">
        <h1 className="font-serif text-4xl md:text-5xl text-primary mb-4">As Nossas Colecções</h1>
        <p className="font-sans text-sm md:text-base text-neutral-meta max-w-2xl mx-auto leading-relaxed">
          Descubra selecções curadas de peças que partilham a mesma visão de design, estética e inspiração sazonal.
        </p>
      </div>

      {collections.length === 0 ? (
        <div className="text-center py-20 border border-[#E3E2E2] bg-white">
          <p className="font-sans text-sm text-neutral-meta uppercase tracking-widest">Nenhuma colecção disponível de momento.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {collections.map(collection => (
            <div 
              key={collection.id}
              onClick={() => setSelectedCollectionId(collection.id)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="w-full aspect-[4/3] bg-[#EFEDED] overflow-hidden mb-6 relative">
                {collection.image ? (
                  <img 
                    src={collection.image} 
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-meta font-sans text-xs tracking-widest uppercase">
                    Sem Imagem
                  </div>
                )}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
              </div>
              <h2 className="font-serif text-2xl text-primary mb-2 group-hover:text-gold transition-colors">{collection.name}</h2>
              {collection.description && (
                <p className="font-sans text-sm text-neutral-meta line-clamp-2 leading-relaxed">
                  {collection.description}
                </p>
              )}
              <div className="mt-4">
                <span className="font-sans text-[10px] font-bold tracking-[0.2em] uppercase text-primary border-b border-primary pb-1">
                  Explorar Colecção
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
