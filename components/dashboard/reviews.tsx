"use client";
import { Arrivals, Reviews } from "@/types";
import React from "react";

export default function Review({ title, reviewsData }: Arrivals) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const total = reviewsData?.length ?? 0;
  const VISIBLE_COUNT = 3;

  const prev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? total - VISIBLE_COUNT : prevIndex - 1,
    );
  };

  const next = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + VISIBLE_COUNT >= total ? 0 : prevIndex + 1,
    );
  };

  const visibleReviews =
    reviewsData?.slice(currentIndex, currentIndex + VISIBLE_COUNT) ?? [];
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight">{title}</h2>

          <div className="flex gap-2">
            <button
              className="
      w-14 h-14
      font-bold text-xl
      flex items-center justify-center
      disabled:opacity-40 disabled:cursor-not-allowed
    "
              onClick={prev}
              disabled={total <= VISIBLE_COUNT}
            >
              &larr;
            </button>

            <button
              className="
      w-14 h-14
      font-bold text-xl
      flex items-center justify-center
      disabled:opacity-40 disabled:cursor-not-allowed
    "
              onClick={next}
              disabled={total <= VISIBLE_COUNT}
            >
              <span>&rarr;</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleReviews.map((ele) => (
            <div
              key={ele.id}
              className="rounded-xl p-6 shadow-sm hover:shadow-xl/30 inset-shadow-sm"
            >
              <div className="flex gap-1 text-yellow-400 mb-3">
                {"★".repeat(Math.floor(ele.rating))}
                {"☆".repeat(5 - Math.floor(ele.rating))}
              </div>

              <h4 className="font-semibold mb-2">{ele.name}</h4>

              <p className="text-gray-600 text-sm leading-relaxed">
                {ele.message}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
