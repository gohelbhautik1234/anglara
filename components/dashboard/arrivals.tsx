"use client";
import { Arrivals, Product } from "@/types";
import Image from "next/image";
export default function Arrival({ title, products }: Arrivals) {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 py-14">
        <h2 className="text-center text-2xl sm:text-3xl font-extrabold mb-10">
          {title}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {products?.map((product) => (
            <div
              key={product.id}
              className="bg-gray-100 rounded-xl p-4 flex flex-col justify-between h-[400px]"
            >
              <div className="h-full relative">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="mt-3 flex-1 flex flex-col justify-between">
                <h3 className="font-semibold text-sm md:text-base">
                  {product.title}
                </h3>

                <div className="flex items-center gap-1 text-yellow-400 text-xs mt-1">
                  {"★".repeat(Math.floor(product.rating.rate))}
                  {"☆".repeat(5 - Math.floor(product.rating.rate))}
                  <span className="text-gray-500 ml-1">
                    {product.rating.rate}/5
                  </span>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <p className="font-bold">${product.price}</p>
                  <span className="text-xs bg-red-100 text-red-500 px-2 rounded-full">
                    -30%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button className="border px-10 py-3 rounded-full text-sm font-medium hover:bg-black hover:text-white transition">
            View All
          </button>
        </div>
      </section>
    </>
  );
}
