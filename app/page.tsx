"use client";

import Image from "next/image";
import React from "react";
import axios from "axios";

import { Arrival, Reviews } from "@/components";
import { Product } from "@/types";

export default function Home() {
  const [newArrival, setNewArrival] = React.useState<Product[]>([]);
  const [sellingArrival, setSellingArrival] = React.useState<Product[]>([]);

  const ReviewsInfo = [
    {
      id: 1,
      name: "Sarah M.",
      rating: 5,
      verified: false,
      message:
        "I'm blown away by the quality and style of the clothes I received from Shopco.",
      active: true,
    },
    {
      id: 2,
      name: "Alex K.",
      rating: 3,
      verified: true,
      message:
        "Finding clothes that align with my personal style used to be a challenge.",
      active: false,
    },
    {
      id: 3,
      name: "James L.",
      rating: 5,
      verified: true,
      message:
        "As someone who’s always on the lookout for unique fashion pieces.",
      active: false,
    },
    {
      id: 4,
      name: "Monica R.",
      rating: 4,
      verified: true,
      message:
        "Great quality and fast delivery. Customer support was also very helpful.",
      active: false,
    },
  ];

  const getArrival = async () => {
    const response = await axios.get("https://fakestoreapi.com/products");

    const arrivalData = response.data.slice(-4).reverse();
    const sellingArrivalData = response.data
      .sort((a: Product, b: Product) => b.rating.count - a.rating.count)
      .slice(0, 4);

    setNewArrival(arrivalData);
    setSellingArrival(sellingArrivalData);
  };

  React.useEffect(() => {
    getArrival();
  }, []);

  return (
    <>
      <section className="bg-[#f9f6f5] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                <span className="relative inline-block">
                  FIND CLOTHES
                  <span className="absolute left-0 bottom-2 w-full h-2 bg-blue-400 -z-10"></span>
                </span>
                <br />
                <span className="relative inline-block">
                  THAT MATCHES
                  <span className="absolute left-0 bottom-2 w-full h-2 bg-blue-400 -z-10"></span>
                </span>
                <br />
                YOUR STYLE
              </h1>

              <p className="mt-5 max-w-md text-gray-600 text-sm leading-relaxed">
                Browse through our diverse range of meticulously crafted
                garments, designed to bring out your individuality and cater to
                your sense of style.
              </p>

              <button className="mt-6 bg-black text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition">
                Shop Now
              </button>

              <div className="mt-10 flex flex-wrap gap-10">
                <div>
                  <p className="text-2xl font-bold">200+</p>
                  <p className="text-xs text-gray-500">International Brands</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">2,000+</p>
                  <p className="text-xs text-gray-500">High-Quality Products</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">30,000+</p>
                  <p className="text-xs text-gray-500">Happy Customers</p>
                </div>
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg aspect-[3/4]">
                <Image
                  src="/banner.jpg"
                  alt="Fashion Models"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className="
    absolute
    bottom-6
    sm:bottom-10
    lg:bottom-[80px]
    left-0
    w-full
    bg-black
    py-4
    sm:py-5
    z-20
  "
        >
          <div
            className="
      max-w-7xl
      mx-auto
      flex
      flex-wrap
      justify-center
      sm:justify-between
      items-center
      gap-4
      px-4
      sm:px-6
      text-white
      font-serif
      tracking-wide
      text-lg
      sm:text-2xl
      lg:text-5xl
    "
          >
            <span>VERSACE</span>
            <span>ZARA</span>
            <span>GUCCI</span>
            <span>PRADA</span>
            <span>Calvin Klein</span>
          </div>
        </div>
      </section>

      <Arrival title="NEW ARRIVALS" products={newArrival} />
      <Arrival title="TOP SELLING" products={sellingArrival} />

      <section className="bg-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-center mb-10">
            BROWSE BY DRESS STYLE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="dress-card">
              <Image
                src="/casual.png"
                alt="Casual"
                fill
                className="dress-image scale-110 md:scale-150 md:object-[80%_center]"
              />
              <span className="dress-label">Casual</span>
            </div>

            <div className="dress-card md:col-span-2">
              <Image
                src="/formal.png"
                alt="Formal"
                fill
                className="dress-image scale-105 md:scale-110"
              />
              <span className="dress-label">Formal</span>
            </div>

            <div className="dress-card md:col-span-2">
              <Image
                src="/party.png"
                alt="Party"
                fill
                className="dress-image scale-110 md:scale-125 md:object-[60%_center]"
              />
              <span className="dress-label">Party</span>
            </div>

            <div className="dress-card">
              <Image
                src="/gym.png"
                alt="Gym"
                fill
                className="dress-image scale-110 md:scale-140 md:object-[40%_center]"
              />
              <span className="dress-label">Gym</span>
            </div>
          </div>
        </div>
      </section>

      <Reviews title="OUR HAPPY CUSTOMERS" reviewsData={ReviewsInfo} />
    </>
  );
}
