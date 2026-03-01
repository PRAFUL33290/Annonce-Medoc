"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

export interface Annonce {
  id: string;
  title: string;
  description: string;
  price: number;
  city: string;
  sellerName: string;
  sellerPhone: string;
  images: string[];
  date: string;
  category: string;
  isBoosted: boolean;
}

interface AnnoncesContextType {
  annonces: Annonce[];
  addAnnonce: (annonce: Omit<Annonce, "id" | "date" | "isBoosted">) => void;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const AnnoncesContext = createContext<AnnoncesContextType | null>(null);

export function useAnnonces() {
  const ctx = useContext(AnnoncesContext);
  if (!ctx) throw new Error("useAnnonces doit être utilisé dans AnnoncesProvider");
  return ctx;
}

export function AnnoncesProvider({ children }: { children: React.ReactNode }) {
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addAnnonce = useCallback((data: Omit<Annonce, "id" | "date" | "isBoosted">) => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");

    const newAnnonce: Annonce = {
      ...data,
      id: `user-${Date.now()}`,
      date: `Aujourd'hui, ${hours}:${minutes}`,
      isBoosted: false,
    };
    setAnnonces(prev => [newAnnonce, ...prev]);
  }, []);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return (
    <AnnoncesContext.Provider value={{ annonces, addAnnonce, isModalOpen, openModal, closeModal }}>
      {children}
    </AnnoncesContext.Provider>
  );
}
