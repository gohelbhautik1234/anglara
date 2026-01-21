"use client";
import Image from "next/image";
import Link from "next/link";
export default function Footer() {
  return (
    <>
      {/* Newsletter */}
      <div className="relative -mb-5 z-10">
        <div className="footer-container">
          <div className="newsletter-wrapper">
            <h3 className="newsletter-title">
              STAY UP TO DATE ABOUT <br /> OUR LATEST OFFERS
            </h3>

            <div className="w-full md:w-100 flex flex-col gap-3">
              <div className="relative w-full">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Image
                    src="/mail.png"
                    width={20}
                    height={20}
                    alt="MAil"
                  />{" "}
                </span>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="email-input"
                />
              </div>

              <button className="subscribe-button">
                Subscribe to Newsletter
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 pt-16">
        <div className="footer-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
            <div className="lg:col-span-1 text-center sm:text-left">
              <Link href="/" className="text-2xl font-extrabold mb-4">
                SHOP.CO
              </Link>
              <p className="footer-text mb-6 max-w-sm mx-auto sm:mx-0">
                We have clothes that suit your style and which you&apos;re proud
                to wear. From women to men.
              </p>

              <div className="flex justify-center sm:justify-start gap-4">
                <Image
                  src="/twitter.png"
                  width={25}
                  height={25}
                  alt="Profile"
                />
                <Image
                  src="/facebook.png"
                  width={25}
                  height={25}
                  alt="Profile"
                />
                <Image
                  src="/instagram.png"
                  width={25}
                  height={25}
                  alt="Profile"
                />
                <Image src="/github.png" width={25} height={25} alt="Profile" />
              </div>
            </div>

            {[
              {
                title: "COMPANY",
                items: ["About", "Features", "Works", "Career"],
              },
              {
                title: "HELP",
                items: [
                  "Customer Support",
                  "Delivery Details",
                  "Terms & Conditions",
                  "Privacy Policy",
                ],
              },
              {
                title: "FAQ",
                items: ["Account", "Manage Deliveries", "Orders", "Payments"],
              },
              {
                title: "RESOURCES",
                items: [
                  "Free eBooks",
                  "Development Tutorial",
                  "How to - Blog",
                  "Youtube Playlist",
                ],
              },
            ].map((section) => (
              <div key={section.title} className="text-center sm:text-left">
                <h4 className="footer-title">{section.title}</h4>
                <ul className="footer-list">
                  {section.items.map((item) => (
                    <li key={item}>
                      <a className="hover:text-black">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-600 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-sm text-gray-500">
              Shop.co © 2000-2023, All Rights Reserved
            </p>
            <div className="flex flex-wrap justify-center md:justify-end gap-3">
              <div className="flex flex-wrap gap-6 bg-gray-100 p-6 rounded-xl">
                <div className="flex items-center justify-center w-20 h-10 bg-white rounded-xl shadow-md hover:shadow-lg transition">
                  <Image src="/visa.png" width={40} height={40} alt="Visa" />
                </div>

                <div className="flex items-center justify-center w-20 h-10 bg-white rounded-xl shadow-md hover:shadow-lg transition">
                  <Image
                    src="/mastercard.png"
                    width={40}
                    height={40}
                    alt="MasterCard"
                  />
                </div>

                <div className="flex items-center justify-center w-20 h-10 bg-white rounded-xl shadow-md hover:shadow-lg transition">
                  <Image
                    src="/paypal.png"
                    width={30}
                    height={30}
                    alt="PayPal"
                  />
                </div>

                <div className="flex items-center justify-center w-20 h-10 bg-white rounded-xl shadow-md hover:shadow-lg transition">
                  <Image
                    src="/apple-pay.png"
                    width={40}
                    height={40}
                    alt="ApplePay"
                  />
                </div>

                <div className="flex items-center justify-center w-20 h-10 bg-white rounded-xl shadow-md hover:shadow-lg transition">
                  <Image
                    src="/google-pay.png"
                    width={40}
                    height={40}
                    alt="GooglePay"
                  />{" "}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
