import Image from 'next/image';
import { anton, mono } from '../fonts';
import './PerformanceSachets.css';

export default function PerformanceSachets() {
  return (
    <section className="performance-sachets">
      
      <Image
        src="/images/home-3.png"
        alt="Daily performance sachets"
        fill
        sizes="100vw"
        className="performance-sachets-image"
      />

      <div className="performance-sachets-overlay" />

      <div className="performance-sachets-content">
        <h2 className={`${anton.className} performance-sachets-title`}>
          10 Daily
        </h2>

        <div className="performance-sachets-label">
          <span className={`${anton.className}`}>
            Performance Sachets
          </span>
        </div>

        <p className={`${mono.className} performance-sachets-description`}>
          Pre-measured for convenience.
          <br />
          No Scoop. No Mess.
        </p>
      </div>

    </section>
  );
}