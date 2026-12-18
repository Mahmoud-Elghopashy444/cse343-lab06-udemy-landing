import { companies } from "../data.js";

export default function TrustedCompanies() {
  return (
    <section className="trusted">
      <p>Trusted by over 16,000 companies and millions of learners around the world</p>
      <div className="logos">
        {companies.map((c) => (
          <span key={c} className="logo-text">
            {c}
          </span>
        ))}
      </div>
    </section>
  );
}
