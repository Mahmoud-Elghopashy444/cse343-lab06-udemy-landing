import { hero } from "../data.js";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-art">
        <div className="blob b1"></div>
        <div className="blob b2"></div>
        <div className="blob b3"></div>
      </div>
      <div className="hero-card">
        <h1>{hero.title}</h1>
        <p>{hero.text}</p>
        <button className="btn btn-purple">{hero.button}</button>
      </div>
    </section>
  );
}
