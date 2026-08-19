import { anton, mono } from '../fonts';
import './StrengthStatement.css';

export default function StrengthStatement() {
  return (
    <section id="why" className="strength-statement">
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
  <p className={`${mono.className} strength-statement-description`}>
    Unlock your full athletic potential with premium Creatine
    Monohydrate, formulated to help increase strength, improve power
    output, and support lean muscle growth.
  </p>
</div>
    </section>
  );
}