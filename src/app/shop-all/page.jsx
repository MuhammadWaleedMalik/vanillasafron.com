"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaChevronRight } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#8B4513";
const SECONDARY_COLOR = "#D2691E";
const ACCENT_COLOR = "#FFD700";
const BG_LIGHT = "#FFF8F0";
const TEXT_DARK = "#2C1810";

import { categories, productsData } from "@/data/products";

// ============================================================================
// MAIN SHOP PAGE COMPONENT
// ============================================================================
export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Items");

  const filteredProducts = selectedCategory === "All Items"
    ? productsData
    : productsData.filter(product => product.category === selectedCategory);

  const handleProductClick = (productId) => {
    // Navigate to product detail page
    window.location.href = `/product/${productId}`;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#B998B3' }}>

      {/* Shop Page Container */}
      <div className="px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* ===== LEFT SIDEBAR - CATEGORIES ===== */}
          <aside className="lg:w-80 shrink-0">
            <div className="sticky top-8">
              <h2 className="text-2xl font-bold mb-6 pb-3 border-b" style={{ color: '#431B53', borderColor: '#431B53' }}>
                Browse by category
              </h2>
              <ul className="space-y-3">
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-300 flex items-center justify-between group ${selectedCategory === category
                          ? "text-[#431B53] font-semibold"
                          : "hover:bg-orange-50"
                        }`}
                      style={selectedCategory === category ? { backgroundColor: PRIMARY_COLOR } : { color: '#431B53' }}
                    >
                      <span>{category}</span>
                      {selectedCategory === category && (
                        <FaChevronRight className="text-sm" />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* ===== RIGHT SIDE - PRODUCTS GRID ===== */}
          <main className="flex-1">
            {/* Category Title */}


            {/* Products Grid - 3 per row with ample spacing */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No products found in this category.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product.id)}
                    className="group cursor-pointer transition-all duration-300 hover:-translate-y-2"
                  >
                    {/* Product Image */}
                    <div className="w-full h-80 overflow-hidden rounded-2xl shadow-md mb-5 bg-white">
                      <Image
                        src={product.imageUrl}
                        alt={product.name}
                        width={400}
                        height={350}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Product Name */}
                    <h3 className="text-lg font-semibold text-center mb-2" style={{ color: TEXT_DARK }}>
                      {product.name}
                    </h3>

                    {/* Product Price */}
                    <p className="text-base text-center font-medium" style={{ color: PRIMARY_COLOR }}>
                      {product.price}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

    </div>
  );
}