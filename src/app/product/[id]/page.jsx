"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { productsData } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { FaArrowLeft, FaCheck } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#8B4513";
const SECONDARY_COLOR = "#D2691E";
const ACCENT_COLOR = "#FFD700";
const BG_LIGHT = "#FFF8F0";
const TEXT_DARK = "#2C1810";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (params?.id) {
      const foundProduct = productsData.find(p => p.id === parseInt(params.id));
      if (foundProduct) {
        setProduct(foundProduct);
      }
    }
  }, [params]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: BG_LIGHT }}>
        <p className="text-xl">Loading product...</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: BG_LIGHT }}>
      <div className="max-w-7xl mx-auto px-8 py-12">
        
        {/* Back Button */}
        <Link 
          href="/shop-all" 
          className="inline-flex items-center gap-2 mb-8 hover:opacity-75 transition-opacity"
          style={{ color: PRIMARY_COLOR }}
        >
          <FaArrowLeft />
          <span>Back to Shop</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Side - Image */}
          <div className="rounded-3xl overflow-hidden bg-white shadow-lg h-[500px]">
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={800}
              height={800}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Side - Details */}
          <div className="flex flex-col justify-center">
            
            <div className="mb-2">
              <span className="text-sm font-semibold tracking-wider uppercase" style={{ color: SECONDARY_COLOR }}>
                {product.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: TEXT_DARK }}>
              {product.name}
            </h1>
            
            <p className="text-2xl font-medium mb-6" style={{ color: PRIMARY_COLOR }}>
              {product.price}
            </p>
            
            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              {product.description || "Experience the finest quality ingredients sourced from around the world. Perfect for enhancing your culinary creations."}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {/* Quantity Selector */}
              <div className="flex items-center border rounded-full bg-white px-4 py-2 w-32" style={{ borderColor: PRIMARY_COLOR }}>
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-xl font-bold px-2 hover:opacity-75"
                  style={{ color: PRIMARY_COLOR }}
                >
                  -
                </button>
                <span className="flex-1 text-center font-semibold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-xl font-bold px-2 hover:opacity-75"
                  style={{ color: PRIMARY_COLOR }}
                >
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 px-8 rounded-full font-bold text-white text-lg transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2"
                style={{ backgroundColor: added ? '#4CAF50' : PRIMARY_COLOR }}
              >
                {added ? (
                  <>
                    <FaCheck /> Added to Cart
                  </>
                ) : (
                  "Add to Cart"
                )}
              </button>
            </div>
            
            {/* Trust Badges / Info */}
            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-200 mt-auto">
              <div>
                <h4 className="font-semibold mb-1" style={{ color: TEXT_DARK }}>Secure Payment</h4>
                <p className="text-sm text-gray-500">100% secure checkout</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1" style={{ color: TEXT_DARK }}>Fast Shipping</h4>
                <p className="text-sm text-gray-500">Free over $50</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
