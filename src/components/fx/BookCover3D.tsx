"use client";

import BookTilt from "@/components/fx/BookTilt";
import { site } from "@/content/site";

/**
 * Tactile 3D cloth-bound hardcover edition of "God's Grace" in warm rosewood
 * linen with cream embossed botanical artwork, stitched spine groove, natural
 * cream page edges, and soft daylight shadow — zero metallic gold.
 */
export default function BookCover3D({ size = "md" }: { size?: "md" | "lg" }) {
  const maxW = size === "lg" ? "max-w-[330px]" : "max-w-[290px]";

  return (
    <div className={`relative mx-auto w-full ${maxW}`}>
      <BookTilt className="relative">
        <div className="relative flex items-stretch">
          {/* Hardcover front board */}
          <div className="book-cloth relative z-10 aspect-[2/3] w-full rounded-r-[5px] rounded-l-[2px] overflow-hidden border border-walnut/20 shadow-[0_28px_60px_-20px_rgba(44,34,30,0.42),0_10px_24px_-12px_rgba(44,34,30,0.25)]">
            {/* Spine crease */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-7"
              style={{
                background:
                  "linear-gradient(90deg, rgba(25,12,12,0.45) 0%, rgba(255,245,235,0.12) 24%, rgba(25,12,12,0.3) 40%, transparent 100%)"
              }}
            />

            {/* Faint botanical illustration debossed on cloth cover */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 480"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Double blind-debossed frame */}
              <rect
                x="18"
                y="18"
                width="284"
                height="444"
                stroke="#f7f1e8"
                strokeOpacity="0.22"
                strokeWidth="0.9"
              />
              <rect
                x="24"
                y="24"
                width="272"
                height="432"
                stroke="#dfc7ba"
                strokeOpacity="0.14"
                strokeWidth="0.6"
              />
              {/* Delicate rising wildflower stem in blush cream */}
              <path
                d="M210 470 C 206 390, 226 320, 248 250 C 262 204, 260 155, 240 112"
                stroke="#dfc7ba"
                strokeOpacity="0.28"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <g transform="translate(238 110) rotate(-14)" stroke="#f7f1e8" strokeOpacity="0.3" strokeWidth="1">
                <ellipse cx="0" cy="-16" rx="6" ry="13" />
                <ellipse cx="15" cy="-5" rx="6" ry="13" transform="rotate(72 15 -5)" />
                <ellipse cx="9" cy="12" rx="6" ry="13" transform="rotate(144 9 12)" />
                <ellipse cx="-9" cy="12" rx="6" ry="13" transform="rotate(216 -9 12)" />
                <ellipse cx="-15" cy="-5" rx="6" ry="13" transform="rotate(288 -15 -5)" />
                <circle cx="0" cy="0" r="4.5" fill="#f7f1e8" fillOpacity="0.2" />
              </g>
              <path
                d="M236 286 C 262 276, 280 284, 288 300 C 266 302, 248 296, 236 286 Z"
                stroke="#dfc7ba"
                strokeOpacity="0.24"
                strokeWidth="1"
              />
              <path
                d="M222 356 C 198 344, 180 352, 174 368 C 194 370, 210 366, 222 356 Z"
                stroke="#dfc7ba"
                strokeOpacity="0.24"
                strokeWidth="1"
              />
            </svg>

            {/* Cream linen cover typography */}
            <div className="relative z-10 flex h-full flex-col justify-between p-6 pl-8 sm:p-8 sm:pl-10">
              <div className="flex items-center justify-between">
                <span className="mono text-[9px] uppercase tracking-[0.3em] text-petal/90">
                  A Memoir
                </span>
                <span className="mono text-[9px] uppercase tracking-[0.26em] text-linen/60">
                  2027
                </span>
              </div>

              <div className="my-auto py-3">
                <h2 className="display text-[1.45rem] leading-[1.22] text-cream">
                  God&apos;s grace brought me this face
                  <span className="mt-3 block italic text-petal">
                    and the same grace will carry me through
                  </span>
                </h2>
              </div>

              <div className="border-t border-linen/20 pt-4">
                <p className="mono text-[9.5px] uppercase tracking-[0.24em] text-cream/90">
                  {site.author}
                </p>
              </div>
            </div>
          </div>

          {/* Realistic cream paper page block */}
          <div
            aria-hidden="true"
            className="w-3.5 my-[4px] -ml-[1px] rounded-r-[3px] border-y border-r border-walnut/20"
            style={{
              background:
                "repeating-linear-gradient(90deg, #faf5ec 0px, #faf5ec 1px, #e3d6c3 1px, #e3d6c3 2px)",
              boxShadow: "inset 3px 0 6px rgba(44,34,30,0.22)"
            }}
          />
        </div>
      </BookTilt>

      {/* Soft sunlit surface shadow */}
      <div
        aria-hidden="true"
        className="mx-auto mt-5 h-3.5 w-3/4 rounded-full bg-walnut/20 blur-md"
      />
    </div>
  );
}
