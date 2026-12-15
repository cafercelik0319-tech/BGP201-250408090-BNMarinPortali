import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';

interface FavoritesContextValue {
  favoriteIds: string[];
  isFavorite: (boatId: string) => boolean;
  toggleFavorite: (boatId: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

/** Favori tekneleri tum ekranlar arasinda paylasir (useState + useContext). */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const isFavorite = useCallback(
    (boatId: string) => favoriteIds.includes(boatId),
    [favoriteIds],
  );

  const toggleFavorite = useCallback((boatId: string) => {
    setFavoriteIds((current) =>
      current.includes(boatId)
        ? current.filter((id) => id !== boatId)
        : [...current, boatId],
    );
  }, []);

  const value = useMemo(
    () => ({ favoriteIds, isFavorite, toggleFavorite }),
    [favoriteIds, isFavorite, toggleFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites yalnızca FavoritesProvider içinde kullanılabilir.');
  }
  return context;
}
