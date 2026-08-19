"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { anton } from "../fonts";
import "./FlavoursSection.css";
import Link from "next/link";

type Flavour = {
  title: string;
  image: string;
  link: string;
};

const FLAVOURS: Flavour[] = [
  {
    title: "Blueberry",
    link: "/carddetail/blueberry",
    image: "/images/30-freaking-flavours/blue.jpg",
  },
  {
    title: "Mango",
    link: "/carddetail/mango",
    image: "/images/image 404.jpg",
  },
  {
    title: "Strawberry",
    link: "/carddetail/strawberry",
    image: "/images/image 405.jpg",
  },
  {
    title: "green-apple",
    link: "/carddetail/strawberry",
    image: "/images/image 403.jpg",
  },
];

export default function FlavoursSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="flavours-section">
      <div className="flavours-container">
        {/* LEFT — HEADING */}

        <div className="flavours-heading">
          <h2
            className={`flavours-main-title flavours-hover-text ${anton.className}`}
          >
            We Have 30
          </h2>

          <div className="flavours-highlight">
            <span
              className={`flavours-highlight-text flavours-hover-highlight ${anton.className}`}
            >
              Freaking
            </span>
          </div>

          <h2
            className={`flavours-main-title flavours-hover-text ${anton.className}`}
          >
            Delicious Flavours
          </h2>
        </div>

        {/* RIGHT — SLIDER */}

        <div className="flavours-slider">
          <div className="flavours-scroll">
            {FLAVOURS.map((flavour) => (
  <div className="flavour-slide" key={flavour.title}>
    <Link
      href={flavour.link}
      className={`flavour-image-wrapper ${
        flavour.title === "Blueberry" ? "blueberry-image" : ""
      }`}
    >
      <Image
        src={flavour.image}
        alt={`${flavour.title} creatine`}
        fill
        sizes="(max-width: 768px) 100vw, 65vw"
        className="flavour-image"
      />
    </Link>
  </div>
))}
          </div>
        </div>


        
      </div>
    </section>
  );
}
