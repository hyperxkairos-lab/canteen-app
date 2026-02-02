// src/pages/Cart.jsx
import React from "react";
import { RiDeleteBinLine } from "react-icons/ri";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeItemCompletely, getTotalPrice } = useCart();
  const totalPrice = getTotalPrice();
  console.log("Images");
  cart.map((item) => console.log(item.image));

  // If cart is empty, show your original empty state
  if (cart.length === 0) {
    return (
      <div className="w-6xl p-12 flex flex-col gap-y-8">
        <p className="text-gray-400 text-center py-8">Cart is Empty</p>
        <div className="p-6 rounded-2xl bg-[#1E2128]">
          <div>
            <p className="text-[#22C39B] font-semibold text-xl border-b pb-3 border-[#2B2F39]">
              Order Summary
            </p>
          </div>
          <div className="border-b pb-3 border-[#2B2F39] pt-4">
            <p className="font-medium mb-2">Items</p>
            <div className="flex justify-between px-5">
              <div className="flex flex-col gap-2">{/* Empty items */}</div>
              <div className="flex flex-col gap-2 items-end">
                {/* Empty prices */}
              </div>
            </div>
          </div>
          <div className="flex justify-between px-5 py-4 items-center">
            <p className="font-semibold text-lg">Total Amount</p>
            <p className="text-xl font-bold">Rs. 0</p>
          </div>
          <div>
            <button className="w-full bg-[#22C39B] hover:cursor-pointer active:opacity-70 text-white py-3 rounded-lg font-semibold hover:bg-[#1db389] transition-colors">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-6xl p-12 flex flex-col gap-y-8">
      {/* Cart Items */}
      <div className="flex flex-col gap-6">
        {cart.map((item, i) => (
          <Item
            item={item}
            key={i}
            onRemove={() => removeItemCompletely(item.dish)}
          />
        ))}
      </div>

      {/* Order Summary - Fixed: using item.dish instead of item.name */}
      <div className="p-6 rounded-2xl bg-[#1E2128]">
        <div>
          <p className="text-[#22C39B] font-semibold text-xl border-b pb-3 border-[#2B2F39]">
            Order Summary
          </p>
        </div>
        <div className="border-b pb-3 border-[#2B2F39] pt-4">
          <p className="font-medium mb-2">Items</p>
          <div className="flex justify-between px-5">
            <div className="flex flex-col gap-2">
              {cart.map((item, i) => (
                <div key={i} className="text-gray-300">
                  {item.dish} {/* FIXED: Changed from item.name to item.dish */}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 items-end">
              {cart.map((item, i) => {
                const priceNum = parseFloat(
                  item.price.toString().replace(/[^0-9.-]+/g, "")
                );
                return (
                  <div key={i} className="font-medium">
                    Rs. {priceNum * item.quantity}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex justify-between px-5 py-4 items-center">
          <p className="font-semibold text-lg">Total Amount</p>
          <p className="text-xl font-bold">Rs. {totalPrice}</p>
        </div>
        <div>
          <button className="w-full bg-[#22C39B] hover:cursor-pointer active:opacity-70 text-white py-3 rounded-lg font-semibold hover:bg-[#1db389] transition-colors">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

const Item = ({ item, onRemove }) => {
  const { image, dish, quantity, price } = item;
  const priceNum = parseFloat(price.toString().replace(/[^0-9.-]+/g, ""));

  return (
    <div className="p-6 rounded-2xl bg-[#1E2128] flex gap-x-4 items-center">
      <div>
        <img
          src={`http://localhost:4000/${image}`}
          alt={dish}
          className="w-32 h-28 object-cover rounded-lg"
        />
      </div>
      <div className="flex items-center justify-between w-full pr-6">
        <div className="flex flex-col">
          <p className="font-bold text-lg">{dish}</p>
          <p className="text-[#AAAEB6] text-sm">Quantity: {quantity}</p>
          <p className="text-[#AAAEB6] text-sm">Price: {price}</p>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex flex-col items-end">
            <p className="text-[#AAAEB6] text-sm">
              {quantity} × {price}
            </p>
            <p className="font-bold text-lg">Rs. {quantity * priceNum}</p>
          </div>
          <div onClick={onRemove}>
            <RiDeleteBinLine className="w-5 h-5 text-red-400 hover:cursor-pointer hover:text-red-300 transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
};
