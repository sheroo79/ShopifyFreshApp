import React from "react";
import { Button } from "@shopify/polaris";
import { AdjustIcon } from "@shopify/polaris-icons";
import TestimonialSection from "./TestimonialSection";

export default function PreviewBody() {
  return (
    <div className="p-6 bg-gray-200">
      <div className="p-6 bg-white rounded-md shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Customer Reviews</h2>

        <div className="flex items-start gap-6">
          <div>
            <div className="text-4xl font-bold">4.6</div>
            <div className="flex text-yellow-400 my-1">
              {Array.from({ length: 5 }, (_, i) => (
                <svg
                  key={`rating-${i}`}
                  className={`w-5 h-5 ${
                    i < 4 ? "fill-yellow-400" : "fill-gray-200"
                  }`}
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09L5.64 12 1 7.91l6.061-.88L10 2l2.939 5.03 6.061.88L14.36 12l1.518 6.09z" />
                </svg>
              ))}
            </div>
            <div className="text-sm text-gray-600">50 reviews</div>

            <div className="flex gap-2 mt-4">
              <Button className="px-3 py-2 border rounded-md text-sm font-medium hover:bg-gray-50">
                Write a review
              </Button>
              <Button className="px-3 py-2 border rounded-md text-sm font-medium hover:bg-gray-50 flex items-center gap-1">
                <AdjustIcon className="w-4 h-4 text-gray-600" />
              </Button>
            </div>
          </div>

          <div className="flex-1">
            {[
              { label: "5 Star", count: 102, percent: "90%" },
              { label: "4 Star", count: 10, percent: "10%" },
              { label: "3 Star", count: 0, percent: "0%" },
              { label: "2 Star", count: 0, percent: "0%" },
              { label: "1 Star", count: 0, percent: "0%" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-sm mb-1"
              >
                <span className="w-14">{item.label}</span>
                <div className="flex-1 bg-gray-200 rounded h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded"
                    style={{ width: item.percent }}
                  ></div>
                </div>
                <span className="w-8 text-right">{item.count}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              "https://www.justmylook.com/cdn/shop/articles/Introducing-Korean-Skin-Care.png?v=1725350079",
              "https://derma.pk/cdn/shop/files/Cosmetics_895d7349-25fa-4ca0-a905-013af5b4f5ba.jpg?v=1751971439&width=750",
              "https://www.bellobello.my/wp-content/uploads/2022/08/boldlipessentials-2.jpg",
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-U4as6jk-NXNzQjsOcuw-3ICpmiMnbWQ8yg&s",
              "https://www.orogoldcosmetics.com/wp-content/uploads/2023/02/skin-care-products-orogold.jpg",
              "https://cdn.media.amplience.net/i/elfcosmetics/all-skincare-2025-5-plp-IMAGE-1_D?fmt=auto&w=820",
            ].map((src, idx) => (
              <img
                key={`preview-${idx}`}
                src={src}
                alt="review"
                className="w-16 h-16 rounded object-cover"
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-6">
          <div>
            <div className="text-sm font-medium mb-1">Shipping Speed</div>
            <div className="flex items-center">
              <span className="text-xs text-gray-500 mr-2">Slow</span>
              <div className="flex-1 bg-gray-200 h-1 rounded relative">
                <div className="absolute left-1/2 top-0 w-2 h-2 rounded-full bg-black transform -translate-x-1/2 -translate-y-1/2"></div>
              </div>
              <span className="text-xs text-gray-500 ml-2">Fast</span>
            </div>
          </div>

          <div>
            <div className="text-sm font-medium mb-1">Size Fit</div>
            <div className="flex items-center">
              <span className="text-xs text-gray-500 mr-2">Too small</span>
              <div className="flex-1 bg-gray-200 h-1 rounded relative">
                <div className="absolute left-2/3 top-0 w-2 h-2 rounded-full bg-black transform -translate-x-1/2 -translate-y-1/2"></div>
              </div>
              <span className="text-xs text-gray-500 ml-2">Too large</span>
            </div>
          </div>
        </div>

        <div className="border-t border-1 mt-10 mb-5" />
        <TestimonialSection />
      </div>
    </div>
  );
}
