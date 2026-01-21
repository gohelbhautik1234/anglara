"use client";
import React from "react";
import axios from "axios";
import { CartProduct, cartItem, Bill } from "@/types";
import { CartItem, CartSummary } from "@/components";
export default function viewCart() {
  const [items, setItems] = React.useState<CartProduct[]>([]);
  const [allProducts, setAllProducts] = React.useState<CartProduct[]>([]);
  const [bill, setBill] = React.useState<Bill>({
    sub_total: 0,
    discount: 0,
    delivery_fee: 0,
    total_bill: 0,
  });
  const getProducts = async () => {
    const response = await axios.get("https://fakestoreapi.com/products");
    setAllProducts(response?.data);
  };

  const getCartItems = async () => {
    const response = await axios.get("https://fakestoreapi.com/carts/1");

    const cartProducts: CartProduct[] = response?.data?.products?.map(
      (cartItem: cartItem) => {
        const product = allProducts.find((p) => p?.id === cartItem?.productId);
        if (!product) return null;

        return {
          ...product,
          quantity: cartItem?.quantity,
          totalPrice: product?.price * cartItem?.quantity,
        };
      },
    ).filter(Boolean);
    setItems(cartProducts);
  };

  React.useEffect(() => {
    getProducts();
  }, []);

  React.useEffect(() => {
    getCartItems();
  }, [allProducts]);

  const addItemQuantity = (id: number): void => {
    let updatequantity = items.map((ele) =>
      ele.id === id
        ? {
            ...ele,
            quantity: ele.quantity + 1,
            totalPrice: ele?.price * (ele.quantity + 1),
          }
        : ele,
    );
    setItems(updatequantity);
  };

  const removeItemsQuantity = (id: number): void => {
    let updatequantity = items.map((ele) =>
      ele.id === id
        ? {
            ...ele,
            quantity: ele.quantity - 1,
            totalPrice: ele?.price * (ele.quantity - 1),
          }
        : ele,
    );
    setItems(updatequantity);
  };

  const removeItems = (id: number): void => {
    let updatequantity = items.filter((ele) => ele.id != id);
    setItems(updatequantity);
  };

  React.useEffect(() => {
    const subtotal = items.reduce(
      (curr, ele) => curr + (ele?.totalPrice ?? 0),
      0,
    );

    const discountAmount = (subtotal * 20) / 100;
    const deliveryFee = 15;

    const total = subtotal - discountAmount + deliveryFee;

    setBill({
      sub_total: Number(subtotal.toFixed(2)),
      discount: Number(discountAmount.toFixed(2)),
      delivery_fee: deliveryFee,
      total_bill: Number(total.toFixed(2)),
    });
  }, [items]);

  return (
    <>
<div className="max-w-6xl mx-auto px-4">
  <div className="flex flex-col lg:flex-row gap-6 items-start">
    
    <div className="w-full lg:w-[70%]">
      <CartItem
        products={items}
        addQuantity={addItemQuantity}
        removeItemsQuantity={removeItemsQuantity}
        DeleteItem={removeItems}
      />
    </div>

    <div className="w-full lg:w-[30%] md:mt-22">
      <CartSummary order={bill} />
    </div>

  </div>
</div>

    </>
  );
}
