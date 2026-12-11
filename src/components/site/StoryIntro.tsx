import Image from "next/image";
import type { ReactNode } from "react";

export default function StoryIntro({
  photo,
  label,
  title,
  children
}: {
  photo: "flowers" | "writing" | "corridor";
  label: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="sunlit-linen pt-28 pb-12 sm:pt-36 sm:pb-20">
      <div className="story-width grid items-center gap-9 md:grid-cols-[3fr_2fr] lg:gap-20">
        <div>
          <p className="story-label text-terracotta-deep">{label}</p>
          <h1 className="display mt-5 mb-6 text-balance text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
          {children}
        </div>
        <div className="story-print relative mx-auto aspect-[1.85] w-[96%] md:aspect-[1.1]">
          <Image src={`/story/${photo}.webp`} alt="" fill priority sizes="(min-width: 768px) 35vw, 90vw" />
        </div>
      </div>
    </section>
  );
}
