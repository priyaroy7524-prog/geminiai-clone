import { anton, mono } from "../fonts";
import "./CreatineMyths.css";

const MYTHS = [
  {
    title: "You only need supplements if you’re a bodybuilder.",
    body: "Many supplements can support everyday health, fitness, recovery, or nutritional needs for a wide range of people, depending on individual goals.",
  },
  {
    title: "Creatine causes hair loss.",
    body: "There is no strong scientific evidence proving that creatine directly causes hair loss.",
  },
  {
    title: "Creatine increases DHT enough to cause baldness.",
    body: "There is no strong evidence that creatine consistently raises DHT to levels that cause hair loss.",
  },
  {
    title: "All supplements are the same.",
    body: "Ingredient quality, purity, manufacturing standards, and dosage can vary significantly between brands.",
  },
];

export default function CreatineMyths() {
  const mythLoop = [...MYTHS, ...MYTHS];

  return (
    <section className="creatine-myths-section">
      <div className="creatine-myths-container">
        {/* Left heading */}
        <div className="creatine-myths-heading">
          <span className={`${anton.className} myths-common`}>Common</span>

          <span className={`${anton.className} myths-title`}>
            Creatine Myths
          </span>
        </div>

        {/* Carousel */}
        <div className="myths-carousel">
          {/* Left fade */}
          <div className="myths-fade myths-fade-left" />

          {/* Right fade */}
          <div className="myths-fade myths-fade-right" />

          <div className="myth-marquee">
            {mythLoop.map((myth, index) => (
              <article key={`${myth.title}-${index}`} className="myth-card">
                <div className="myth-quote">“</div>

                <h3 className={`${anton.className} myth-card-title`}>
                  {myth.title}
                </h3>

                <p className={`${mono.className} myth-card-body`}>
                  {myth.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
