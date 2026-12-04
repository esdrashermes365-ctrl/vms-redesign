import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'vms-cart-v1'

function readStoredCart() {
  if (typeof window === 'undefined') return []
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(value) ? value.filter((item) => item && item.key && item.slug) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Le panier reste utilisable en mémoire si le stockage est indisponible.
    }
  }, [items])

  const value = useMemo(() => {
    const addItem = (product, size, quantity = 1) => {
      const chosenSize = size || product.sizes?.[0] || 'Unique'
      const key = `${product.id}::${chosenSize}`

      setItems((current) => {
        const existing = current.find((item) => item.key === key)
        if (existing) {
          return current.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
              : item,
          )
        }
        return [
          ...current,
          {
            key,
            id: product.id,
            slug: product.slug,
            name: product.name,
            priceLabel: product.priceLabel,
            image: product.image,
            size: chosenSize,
            quantity: Math.min(10, Math.max(1, quantity)),
          },
        ]
      })
    }

    const updateQuantity = (key, quantity) => {
      if (quantity < 1) {
        setItems((current) => current.filter((item) => item.key !== key))
        return
      }
      setItems((current) =>
        current.map((item) =>
          item.key === key ? { ...item, quantity: Math.min(10, quantity) } : item,
        ),
      )
    }

    const removeItem = (key) => {
      setItems((current) => current.filter((item) => item.key !== key))
    }

    const clear = () => setItems([])

    return {
      items,
      count: items.reduce((total, item) => total + item.quantity, 0),
      addItem,
      updateQuantity,
      removeItem,
      clear,
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart doit être utilisé dans un CartProvider')
  return context
}
