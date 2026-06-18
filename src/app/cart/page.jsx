"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { FaTrash, FaArrowLeft } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#8B4513";
const SECONDARY_COLOR = "#D2691E";
const BG_LIGHT = "#FFF8F0";
const TEXT_DARK = "#2C1810";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, isClient } = useCart();

  if (!isClient) {
    return null; // or a loading spinner
  }

  const total = getCartTotal();

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>
      <div className="max-w-6xl mx-auto px-8 py-12">
        
        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <h1 className="text-4xl font-bold" style={{ color: TEXT_DARK }}>Your Cart</h1>
          <Link 
            href="/shop-all" 
            className="flex items-center gap-2 hover:opacity-75 font-semibold"
            style={{ color: PRIMARY_COLOR }}
          >
            <FaArrowLeft /> Continue Shopping
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <h2 className="text-2xl font-semibold mb-4" style={{ color: TEXT_DARK }}>Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
            <Link 
              href="/shop-all"
              className="inline-block px-8 py-4 rounded-full text-white font-bold transition-transform hover:scale-105"
              style={{ backgroundColor: PRIMARY_COLOR }}
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl shadow-sm p-6 flex flex-col sm:flex-row gap-6 items-center">
                  
                  {/* Item Image */}
                  <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-gray-100">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={100}
                      height={100}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-xl font-bold mb-1" style={{ color: TEXT_DARK }}>{item.name}</h3>
                    <p className="text-sm font-semibold mb-2" style={{ color: SECONDARY_COLOR }}>{item.category}</p>
                    <p className="text-gray-600">{item.price}</p>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center gap-6">
                    {/* Quantity */}
                    <div className="flex items-center border rounded-full bg-gray-50 px-3 py-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center font-bold text-gray-600 hover:text-black"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center font-bold text-gray-600 hover:text-black"
                      >
                        +
                      </button>
                    </div>

                    {/* Remove */}
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-400 hover:text-red-600 transition-colors p-2"
                      aria-label="Remove item"
                    >
                      <FaTrash size={18} />
                    </button>
                  </div>

                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-8 sticky top-24">
                <h2 className="text-2xl font-bold mb-6 pb-4 border-b" style={{ color: TEXT_DARK }}>Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span>Calculated at checkout</span>
                  </div>
                </div>

                <div className="flex justify-between text-xl font-bold mb-8 pt-4 border-t" style={{ color: TEXT_DARK }}>
                  <span>Estimated Total</span>
                  <span style={{ color: PRIMARY_COLOR }}>${total.toFixed(2)}</span>
                </div>

                <button 
                  className="w-full py-4 rounded-full text-white font-bold text-lg transition-transform hover:scale-105 shadow-md"
                  style={{ backgroundColor: SECONDARY_COLOR }}
                  onClick={() => alert("Checkout functionality coming soon!")}
                >
                  Proceed to Checkout
                </button>
                
                <div className="mt-4 text-center text-sm text-gray-500">
                  <p>Secure checkout powered by Stripe</p>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
