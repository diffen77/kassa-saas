'use client'

import { useState } from 'react'
import Link from 'next/link'

// Demo produkter
const demoProducts = [
  { id: 1, name: 'Kaffe', price: 35, category: 'Dryck', vat: 12 },
  { id: 2, name: 'Cappuccino', price: 45, category: 'Dryck', vat: 12 },
  { id: 3, name: 'Macka', price: 65, category: 'Mat', vat: 12 },
  { id: 4, name: 'Sallad', price: 95, category: 'Mat', vat: 12 },
  { id: 5, name: 'Croissant', price: 25, category: 'Bak', vat: 12 },
  { id: 6, name: 'Muffin', price: 35, category: 'Bak', vat: 12 },
]

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  vat: number
}

export default function POSDemo() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('Alla')

  const categories = ['Alla', 'Dryck', 'Mat', 'Bak']

  const addToCart = (product: typeof demoProducts[0]) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (productId: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === productId)
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      } else {
        return prevCart.filter(item => item.id !== productId)
      }
    })
  }

  const clearCart = () => setCart([])

  const filteredProducts = selectedCategory === 'Alla' 
    ? demoProducts 
    : demoProducts.filter(p => p.category === selectedCategory)

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const totalVAT = cart.reduce((sum, item) => {
    const vatAmount = (item.price * item.quantity * item.vat) / (100 + item.vat)
    return sum + vatAmount
  }, 0)

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-4 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/" className="text-blue-600 hover:text-blue-800 mr-4">
              ← Tillbaka
            </Link>
            <h1 className="text-xl font-bold text-gray-900">Kassa SaaS - POS Demo</h1>
          </div>
          <div className="text-sm text-gray-500">
            Demo • Caféet Hörnan
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Produkter - Vänster sida */}
        <div className="flex-1 p-4">
          {/* Kategorier */}
          <div className="flex space-x-2 mb-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Produktrutnät */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map(product => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white p-4 rounded-xl shadow-sm border hover:shadow-md hover:border-blue-200 transition-all"
              >
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                  <p className="text-lg font-bold text-blue-600">{product.price} kr</p>
                  <p className="text-xs text-gray-400">inkl. {product.vat}% moms</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Varukorg - Höger sida */}
        <div className="w-80 bg-white border-l flex flex-col">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900">Varukorg</h2>
          </div>

          {/* Cart items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <p className="text-gray-500 text-center mt-8">
                Välj produkter för att lägga till i varukorgen
              </p>
            ) : (
              <div className="space-y-2">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.price} kr/st</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-6 h-6 rounded-full bg-red-100 text-red-600 hover:bg-red-200 text-sm"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, category: '', vat: item.vat })}
                        className="w-6 h-6 rounded-full bg-green-100 text-green-600 hover:bg-green-200 text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Totaler & Checkout */}
          {cart.length > 0 && (
            <div className="p-4 border-t bg-gray-50">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Exkl. moms:</span>
                  <span>{(totalAmount - totalVAT).toFixed(2)} kr</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Moms (12%):</span>
                  <span>{totalVAT.toFixed(2)} kr</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2">
                  <span>Totalt:</span>
                  <span>{totalAmount.toFixed(2)} kr</span>
                </div>
              </div>

              <div className="space-y-2">
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Betala med kort
                </button>
                <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors">
                  Betala med Swish
                </button>
                <button 
                  onClick={clearCart}
                  className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Rensa varukorg
                </button>
              </div>

              <div className="mt-4 text-xs text-gray-500 text-center">
                ⚠️ Detta är en demo - inga riktiga betalningar
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}