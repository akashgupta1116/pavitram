"use client";

import { useEffect } from "react";
import { useCartStore } from "@/store/cart-store";

const STORAGE_KEY = "pavitram-cart-v1";

/**
 * Restores the persisted cart after mount (so server and first client render
 * match) and keeps multiple open tabs in sync.
 */
export function CartHydrator() {
  useEffect(() => {
    void useCartStore.persist.rehydrate();

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) void useCartStore.persist.rehydrate();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return null;
}
