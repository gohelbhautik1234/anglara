"use client";

import { BillProps } from "@/types";

export default function OrderSummary({ order }: BillProps) {
  return (
    <div
      className="
        w-full
        max-w-full
        sm:max-w-sm
        bg-white
        rounded-xl
        border border-gray-200
        shadow-sm
        p-6
        mt-6
        sm:mt-0
        mx-auto
        sm:mx-0
      "
    >
      <h3 className="text-lg font-semibold mb-4">Order Summary</h3>

      {/* Bill details */}
      <div className="space-y-3 text-gray-700 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-medium">${order?.sub_total}</span>
        </div>

        <div className="flex justify-between text-red-600">
          <span>Discount (-20%)</span>
          <span className="font-medium">- ${order?.discount}</span>
        </div>

        <div className="flex justify-between">
          <span>Delivery Fee</span>
          <span className="font-medium">$15</span>
        </div>
      </div>

      <hr className="my-5 border-gray-300" />

      <div className="flex justify-between items-center mb-6">
        <span className="font-semibold text-lg">Total</span>
        <span className="font-extrabold text-xl">
          ${order?.total_bill}
        </span>
      </div>

      <form
        className="flex flex-col sm:flex-row gap-3 mb-4"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="text"
          placeholder="Add promo code"
          className="
            flex-grow
            rounded-full
            border border-gray-300
            bg-gray-100
            px-4 py-2
            text-sm
            placeholder-gray-400
            focus:outline-none
            focus:ring-2 focus:ring-black
          "
        />

        <button
          type="submit"
          className="
            rounded-full
            bg-black
            px-6 py-2
            text-white
            text-sm
            font-semibold
            hover:bg-gray-900
            transition
          "
        >
          Apply
        </button>
      </form>

      <button
        className="
          w-full
          rounded-full
          bg-black
          py-3
          text-white
          font-semibold
          hover:bg-gray-900
          transition
          flex items-center justify-center gap-2
        "
      >
        Go to Checkout
          <span className="transition-transform group-hover:translate-x-1">&gt;</span>
      </button>
    </div>
  );
}
