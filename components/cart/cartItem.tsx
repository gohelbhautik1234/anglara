"use Client";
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
              className="relative flex items-center justify-between rounded-lg border border-gray-200 p-4"
            >
              <div className="flex items-center gap-4">
                 <div className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain rounded-md"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-base max-w-[220px] truncate">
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

              <div className="flex items-center gap-6">
                <div className="flex items-center rounded-full border border-gray-300 bg-gray-100 px-3 py-1 gap-3">
                  <button
                    className="text-lg font-bold text-gray-700 hover:text-gray-900"
                    onClick={() => removeItemsQuantity(item.id)}
                  >
                    −
                  </button>

                  <span className="min-w-[20px] text-center font-semibold">
                    {item.quantity}
                  </span>

                  <button
                    className="text-lg font-bold text-gray-700 hover:text-gray-900"
                    onClick={() => addQuantity(item.id)}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => DeleteItem(item.id)}
                className="absolute top-4 right-4 w-5 h-5 text-red-600 hover:text-red-700"
              >
                <Image
                  src="/deleteicon.png"
                  alt="Delete"
                  fill
                  className="object-contain"
                />
              </button>
            </div>
          ))}
      </div>
    </section>
  );
}
