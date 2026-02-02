// src/components/Product.jsx
import { Plus, Trash } from "lucide-react";
import React from "react";
import { useCart } from "../context/CartContext";

const Product = ({ product }) => {
  const { cart, addToCart, removeFromCart, removeItemCompletely } = useCart();

  // Find this product in cart using dish name
  const cartItem = cart.find((item) => item.dish === product.dish);
  const quantity = cartItem ? cartItem.quantity : 0;
  return (
    <div className="bg-gray-800/50 rounded-2xl p-4 flex flex-col items-start justify-start shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 relative">
      {/* FIXED: Better positioned quantity badge */}
      {quantity > 0 && (
        <div className="absolute top-0 right-0 bg-[#22C39B] text-white rounded-bl-xl rounded-tr-2xl w-10 h-10 flex items-center justify-center font-bold text-sm z-10 shadow-lg transform -translate-y-0">
          {quantity}
        </div>
      )}

      <div className="h-48 w-56 overflow-hidden rounded-2xl">
        <img
          src={`http://localhost:4000/${product.image}`}
          alt={product.dish}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="py-4 pb-2 w-full">
        <div className="mb-2">
          <p className="text-lg font-medium text-white">{product.dish}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-[#22C39B] font-medium">{product.price}</p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => addToCart(product)}
              className="p-2 rounded-lg hover:bg-[#22C39B]/10 active:bg-[#22C39B]/20 transition-all duration-200 hover:cursor-pointer active:opacity-70"
            >
              <Plus className="text-white hover:text-[#22C39B]" size={20} />
            </button>
            <button
              onClick={() => {
                if (quantity === 1) {
                  removeItemCompletely(product.dish);
                } else {
                  removeFromCart(product.dish);
                }
              }}
              className="p-2 rounded-lg hover:bg-red-400/10 active:bg-red-400/20 transition-all duration-200 hover:cursor-pointer active:opacity-70"
              disabled={quantity === 0}
            >
              <Trash
                className={`${
                  quantity === 0
                    ? "text-gray-600"
                    : "text-white hover:text-red-400"
                }`}
                size={20}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
