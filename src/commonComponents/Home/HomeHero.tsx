import Image from 'next/image';
import { anton, mono } from '../fonts';
import NavigationMenu from '../NavigationMenu';
import './HomeHero.css';

export default function HomeHero() {
  return (
    <section className="home-hero">
      {/* Background */}
      <Image
        src="/images/hero-home.png"
        alt="Creatine Monohydrate"
        fill
        priority
        sizes="100vw"
        className="home-hero-background"
      />

      <div className="home-hero-overlay" />

      {/* Global Navigation */}
      <NavigationMenu backgroundImage="/images/hero-home.png" />

      {/* Logo */}
      <header className="home-hero-header">
        <Image
          src="/images/real-logo.png"
          alt="The Creatine Company"
          width={125}
          height={99}
          className="home-hero-logo"
        />
      </header>

      {/* Hero Copy */}
      <div className="home-hero-copy hero-copy-animation">
        <h1 className={`${anton.className} home-hero-title`}>
          THE ₹10 CREATINE YOU CAN CHECK
        </h1>

        <div className="home-hero-highlight">
          <span className={`${anton.className} home-hero-highlight-text`}>
            Single-serve sachets. 3g creatine
          </span>
        </div>

        <p className={`${mono.className} home-hero-description`}>
          A. It leads with the behaviour change daily,low-commitment that is the brand's actual innovation; <br />B. leads with price alone, which invites a price war
        </p>

        <a
          href="#why"
          className={`${anton.className} home-hero-button`}
        >
          KNOW MORE <span>→</span>
        </a>
      </div>
    </section>
  );
}