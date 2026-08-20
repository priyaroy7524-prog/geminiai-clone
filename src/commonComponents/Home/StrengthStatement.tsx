"use client";

import { useEffect, useRef, useState } from "react";
import { anton, mono } from "../fonts";
import "./StrengthStatement.css";

export default function StrengthStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const section = sectionRef.current;

      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      /*
        DESCRIPTION ANIMATION

        Section screen par aayega:
        → Description hidden rahega

        Jab section ko scroll karke uske
        bottom ki taraf pahunchoge:
        → Description bottom se upar aayega
      */

      const sectionHeight = rect.height;

      // Section ke andar scroll progress
      const startPoint = viewportHeight * 0.80;
const endPoint = viewportHeight * 0.20;

const totalDistance = startPoint - endPoint;

const currentDistance = startPoint - rect.bottom;

let value = currentDistance / totalDistance;

value = Math.max(0, Math.min(1, value));

setProgress(value);

      /*
        IMPORTANT:
        Description ko tab tak hide rakho
        jab tak section properly scroll na ho.
      */

      if (rect.top >= viewportHeight * 0.75) {
        value = 0;
      }

      /*
        Section leave hone ke time
        description fully visible.
      */

      if (rect.bottom <= viewportHeight * 0.15) {
        value = 1;
      }

      setProgress(value);
    };

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why"
      className="strength-statement"
    >
      <h2 className={`${anton.className} strength-statement-title`}>
        <span>Elevate Your Strength</span>
        <br />

        <span>And Dominate</span>
        <br />

        <span>Every Training Session</span>
        <br />

        <span>Today</span>
      </h2>

      <div className="strength-description-wrapper">
        <p
          className={`${mono.className} strength-statement-description`}
          style={{
            transform: `translateY(${100 - progress * 100}%)`,
            opacity: progress,
          }}
        >
          Unlock your full athletic potential with premium Creatine
          Monohydrate, formulated to help increase strength, improve power
          output, and support lean muscle growth.
        </p>
      </div>
    </section>
  );
}