"use client";

import { CartItemProps } from "@/types";
import Image from "next/image";

export default function CartItem({
  products,
  addQuantity = () => {},
  removeItemsQuantity = () => {},
  DeleteItem = () => {},
}: CartItemProps) {
  return (
    <section className="max-w-3xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-extrabold mb-6">YOUR CART</h2>

      <div className="space-y-4">
        {products.length > 0 &&
          products.map((item) => (
            <div
              key={item.id}
              className="
                relative
                flex flex-col
                sm:flex-row sm:items-center
                gap-4
                rounded-lg border border-gray-200
                p-4
              "
            >
              <div className="flex gap-4 flex-1">
                <div className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain rounded-md"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base leading-snug break-words">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600">
                    Size: <span className="font-medium">Large</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Color: <span className="font-medium">Blue</span>
                  </p>

                  <p className="mt-1 font-bold text-lg">${item.price}</p>
                </div>
              </div>

              <div
                className="
                  flex
                  items-center
                  justify-between
                  sm:justify-end
                  gap-4
                  w-full sm:w-auto
                "
              >
                <div className="flex items-center rounded-full border border-gray-300 bg-gray-100 px-3 py-1 gap-4">
                  <button
                    className="text-lg font-bold text-gray-700 hover:text-black"
                    onClick={() => removeItemsQuantity(item.id)}
                  >
                    −
                  </button>

                  <span className="min-w-[20px] text-center font-semibold">
                    {item.quantity}
                  </span>

                  <button
                    className="text-lg font-bold text-gray-700 hover:text-black"
                    onClick={() => addQuantity(item.id)}
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => DeleteItem(item.id)}
                  className="
                    w-8 h-8
                    flex items-center justify-center
                    rounded-full
                    hover:bg-red-50
                    transition
                  "
                >
                  <Image
                    src="/deleteicon.png"
                    alt="Delete"
                    width={20}
                    height={20}
                  />
                </button>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
