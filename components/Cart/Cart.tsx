"use client";
import { useCart } from '@/contexts/CartContext';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay avec animation */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 animate-fade-in"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Cart Panel avec animation slide */}
      <div className="fixed right-0 top-0 h-full w-full md:w-[420px] bg-gradient-to-b from-white to-gray-50 shadow-2xl z-50 flex flex-col animate-slide-in-right">
        {/* Header amélioré */}
        <div className="bg-gradient-to-r from-[#ac6f33] to-[#c88f50] text-white p-6 flex justify-between items-center shadow-lg">
          <div className="flex items-center gap-3">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h2 className="text-2xl font-black">Mon Panier</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="w-24 h-24 bg-gradient-to-br from-[#ac6f33] to-[#d4a574] rounded-full flex items-center justify-center mb-4 shadow-lg">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="text-xl font-semibold text-gray-700 mb-2">Votre panier est vide</p>
              <p className="text-gray-500 text-center">Ajoutez des produits pour commencer</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item, index) => (
                <div
                  key={item.product.id}
                  className="bg-white rounded-2xl p-4 flex gap-4 shadow-md hover:shadow-lg transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-[#ac6f33] via-[#c88f50] to-[#d4a574] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <span className="text-white text-2xl font-bold">
                      {item.product.nom.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800 truncate">{item.product.nom}</h3>
                    <p className="text-sm text-gray-500 line-clamp-1">
                      {item.product.description}
                    </p>
                    <p className="text-lg font-black text-[#ac6f33] mt-1">
                      {(item.product.prix * item.quantity).toLocaleString()} Ar
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 bg-white rounded-lg hover:bg-[#ac6f33] hover:text-white transition-colors flex items-center justify-center font-bold shadow-sm"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-bold text-gray-700">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 bg-white rounded-lg hover:bg-[#ac6f33] hover:text-white transition-colors flex items-center justify-center font-bold shadow-sm"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="ml-auto text-red-500 hover:text-red-700 hover:scale-110 transition-all p-2"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer amélioré */}
        {cart.items.length > 0 && (
          <div className="border-t-2 border-gray-200 bg-white p-6 space-y-4 shadow-lg">
            <div className="flex justify-between items-center text-lg text-gray-700">
              <span className="font-semibold">Total articles:</span>
              <span className="font-bold bg-[#ac6f33] text-white px-3 py-1 rounded-full">{cart.totalItems}</span>
            </div>
            <div className="flex justify-between items-center text-2xl pb-4 border-b-2 border-gray-200">
              <span className="font-bold text-gray-800">Total:</span>
              <span className="font-black text-[#ac6f33]">{cart.totalPrice.toLocaleString()} Ar</span>
            </div>
            <button
              onClick={clearCart}
              className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl hover:bg-gray-300 transition-all font-bold flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Vider le panier
            </button>
            <button className="w-full bg-gradient-to-r from-[#ac6f33] to-[#c88f50] text-white py-4 rounded-xl hover:from-[#c88f50] hover:to-[#ac6f33] transition-all font-black text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Commander Maintenant
            </button>
          </div>
        )}
      </div>
    </>
  );
};
