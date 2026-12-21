"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Check,
  Heart,
  Info,
  ShoppingCart,
  TriangleAlert,
  X,
} from "lucide-react";

/* ------------------------------------------------------------------ types */

export type CartProduct = {
  slug: string;
  name: string;
  price: number;
  image: string;
};

export type CartLine = CartProduct & {
  qty: number;
  color?: string;
  capacity?: string;
};

export type ToastKind = "success" | "error" | "info" | "cart" | "wishlist";

export type Toast = {
  id: number;
  kind: ToastKind;
  title: string;
  description?: string;
};

type StoreValue = {
  /* cart */
  cart: CartLine[];
  cartCount: number;
  cartTotal: number;
  addToCart: (
    product: CartProduct,
    qty?: number,
    opts?: { color?: string; capacity?: string },
  ) => void;
  removeFromCart: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clearCart: () => void;

  /* wishlist */
  wishlist: string[];
  toggleWishlist: (slug: string) => void;
  inWishlist: (slug: string) => boolean;

  /* compare */
  compare: string[];
  toggleCompare: (slug: string) => void;
  inCompare: (slug: string) => boolean;
  clearCompare: () => void;

  /* toasts */
  toasts: Toast[];
  pushToast: (kind: ToastKind, title: string, description?: string) => void;
  dismissToast: (id: number) => void;

  /* ui */
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
};

const StoreCtx = createContext<StoreValue | null>(null);

/* ------------------------------------------------------------- persistence */

function usePersistentState<T>(
  key: string,
  initial: T,
): [T, (v: T | ((p: T) => T)) => void] {
  const [state, setState] = useState<T>(initial);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- همگام‌سازی با استور خارجی (LocalStorage) در اولین بارگذاری
      if (raw !== null) setState(JSON.parse(raw) as T);
    } catch {
      /* ignore corrupted storage */
    }
    loaded.current = true;
  }, [key]);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* storage blocked */
    }
  }, [key, state]);

  return [state, setState];
}

/* ---------------------------------------------------------------- provider */

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = usePersistentState<CartLine[]>("tn:cart", []);
  const [wishlist, setWishlist] = usePersistentState<string[]>(
    "tn:wishlist",
    [],
  );
  const [compare, setCompare] = usePersistentState<string[]>("tn:compare", []);

  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const pushToast = useCallback(
    (kind: ToastKind, title: string, description?: string) => {
      const id = ++toastId.current;
      setToasts((t) => [...t.slice(-2), { id, kind, title, description }]);
      window.setTimeout(() => dismissToast(id), 3400);
    },
    [dismissToast],
  );

  const addToCart = useCallback<StoreValue["addToCart"]>(
    (product, qty = 1, opts) => {
      setCart((c) => {
        const idx = c.findIndex(
          (l) =>
            l.slug === product.slug &&
            l.color === opts?.color &&
            l.capacity === opts?.capacity,
        );
        if (idx >= 0) {
          const next = [...c];
          next[idx] = { ...next[idx], qty: Math.min(next[idx].qty + qty, 10) };
          return next;
        }
        return [
          ...c,
          { ...product, qty, color: opts?.color, capacity: opts?.capacity },
        ];
      });
      pushToast(
        "cart",
        "به سبد خرید اضافه شد",
        "محصول موردنظر با موفقیت در سبد خرید شما قرار گرفت.",
      );
    },
    [setCart, pushToast],
  );

  const removeFromCart = useCallback(
    (slug: string) => {
      setCart((c) => c.filter((l) => l.slug !== slug));
      pushToast("info", "از سبد خرید حذف شد");
    },
    [setCart, pushToast],
  );

  const setQty = useCallback(
    (slug: string, qty: number) => {
      setCart((c) =>
        qty <= 0
          ? c.filter((l) => l.slug !== slug)
          : c.map((l) =>
              l.slug === slug ? { ...l, qty: Math.min(qty, 10) } : l,
            ),
      );
    },
    [setCart],
  );

  const clearCart = useCallback(() => setCart([]), [setCart]);

  const toggleWishlist = useCallback(
    (slug: string) => {
      setWishlist((w) => {
        const has = w.includes(slug);
        pushToast(
          has ? "info" : "wishlist",
          has ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد",
        );
        return has ? w.filter((s) => s !== slug) : [...w, slug];
      });
    },
    [setWishlist, pushToast],
  );

  const toggleCompare = useCallback(
    (slug: string) => {
      setCompare((c) => {
        if (c.includes(slug)) return c.filter((s) => s !== slug);
        if (c.length >= 4) {
          pushToast(
            "error",
            "سقف مقایسه ۴ محصول است",
            "برای افزودن محصول جدید، ابتدا یکی را حذف کنید.",
          );
          return c;
        }
        pushToast("success", "به لیست مقایسه اضافه شد");
        return [...c, slug];
      });
    },
    [setCompare, pushToast],
  );

  const clearCompare = useCallback(() => setCompare([]), [setCompare]);

  const cartCount = useMemo(() => cart.reduce((s, l) => s + l.qty, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((s, l) => s + l.price * l.qty, 0),
    [cart],
  );

  const value: StoreValue = {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    setQty,
    clearCart,
    wishlist,
    toggleWishlist,
    inWishlist: (slug) => wishlist.includes(slug),
    compare,
    toggleCompare,
    inCompare: (slug) => compare.includes(slug),
    clearCompare,
    toasts,
    pushToast,
    dismissToast,
    cartOpen,
    setCartOpen,
    menuOpen,
    setMenuOpen,
    searchOpen,
    setSearchOpen,
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be used within <StoreProvider>");
  return ctx;
}

/* ------------------------------------------------------------------ toast */

const toastMeta: Record<ToastKind, { icon: typeof Check; cls: string }> = {
  success: { icon: Check, cls: "bg-emerald-500" },
  error: { icon: TriangleAlert, cls: "bg-red-500" },
  info: { icon: Info, cls: "bg-slate-500" },
  cart: { icon: ShoppingCart, cls: "bg-primary-600" },
  wishlist: { icon: Heart, cls: "bg-pink-500" },
};

export function Toaster() {
  const { toasts, dismissToast } = useStore();
  if (toasts.length === 0) return null;
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-2 px-4"
      role="status"
      aria-live="polite"
    >
      {toasts.map((t) => {
        const meta = toastMeta[t.kind];
        const Icon = meta.icon;
        return (
          <div
            key={t.id}
            className="toast-in pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-pop"
          >
            <span
              className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg text-white ${meta.cls}`}
            >
              <Icon size={15} strokeWidth={2.4} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{t.title}</p>
              {t.description && (
                <p className="mt-0.5 text-xs leading-5 text-muted">
                  {t.description}
                </p>
              )}
            </div>
            <button
              onClick={() => dismissToast(t.id)}
              className="rounded-md p-1 text-muted transition hover:bg-line hover:text-ink"
              aria-label="بستن"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
