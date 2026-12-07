import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useLenis } from "./LenisContext";

const GetInTouchModalContext = createContext(null);

export function GetInTouchModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();

  const openModal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeModal]);

  const value = useMemo(
    () => ({ isOpen, openModal, closeModal }),
    [isOpen, openModal, closeModal]
  );

  return (
    <GetInTouchModalContext.Provider value={value}>
      {children}
    </GetInTouchModalContext.Provider>
  );
}

export function useGetInTouchModal() {
  const context = useContext(GetInTouchModalContext);
  if (!context) {
    throw new Error("useGetInTouchModal must be used within GetInTouchModalProvider");
  }
  return context;
}
