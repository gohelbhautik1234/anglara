"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
export default function Header() {
  const [isBannerOpen, setIsBannerOpen] = React.useState<Boolean>(true);
  const [isMenuOpen, setIsMenuOpen] = React.useState<Boolean>(false);

  return (
    <>
      {isBannerOpen && (
        <div className="bg-black text-white text-xs sm:text-sm flex items-center justify-center relative h-9 sm:h-10">
          <p className="px-6 text-center">
            Sign up and get 20% off to your first order.
            <a href="#" className="underline font-medium ml-1">
              Sign Up Now
            </a>
          </p>
          <button
            className="absolute right-3 text-lg"
            onClick={() => setIsBannerOpen(false)}
          >
            <Image src="/close.png" width={20} height={20} alt="close" />
          </button>
        </div>
      )}

      <header className=" bg-[#f2fof1]">
        <div className="max-w-7xl mx-auto px-4 h-16 sm:h-20 flex items-center gap-4">
          <button
            id="menuBtn"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <Image
                src="/closemenu.png"
                width={25}
                height={25}
                alt="Menu"
                className="flex items-center gap-1 cursor-pointer"
              />
            ) : (
              <Image
                src="/menu.png"
                width={25}
                height={25}
                alt="Menu"
                className="flex items-center gap-1 cursor-pointer"
              />
            )}
          </button>

          <Link
            href="/"
            className="text-xl sm:text-2xl font-extrabold tracking-tight"
          >
            SHOP.CO
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#">Shop</a>
            <a href="#">On Sale</a>
            <a href="#">New Arrivals</a>
            <a href="#">Brands</a>
          </nav>

          <div className="flex-1 hidden sm:flex justify-center">
            <div className="relative w-full max-w-xl">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image src="/search.png" width={20} height={20} alt="Search" />
              </div>

              <input
                type="text"
                placeholder="Search for products..."
                className="w-full rounded-full bg-gray-100 py-2.5 pl-10 pr-4 text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <Link href="/" className="md:hidden">
              <Image
                src="/search-interface-symbol.png"
                width={20}
                height={20}
                alt="search"
              />
            </Link>
            <Link href="/viewCart">
              <Image
                src="/basket.png"
                width={25}
                height={25}
                alt="Add to Cart"
              />
            </Link>
            <Link href="/">
              <Image src="/user.png" width={25} height={25} alt="Profile" />
            </Link>
          </div>
        </div>
        <div
          id="mobileMenu"
          className={`md:hidden border-t bg-white transition-all duration-300 ${
            isMenuOpen ? "block" : "hidden"
          }`}
        >
          <nav className="flex flex-col p-4 gap-4 text-sm font-medium">
            <a href="#">Shop</a>
            <a href="#">On Sale</a>
            <a href="#">New Arrivals</a>
            <a href="#">Brands</a>
          </nav>
        </div>
      </header>
    </>
  );
}
