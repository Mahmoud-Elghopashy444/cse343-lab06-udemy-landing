import Header from "./components/Header.jsx";
import CategoryBar from "./components/CategoryBar.jsx";
import Hero from "./components/Hero.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import TrustedCompanies from "./components/TrustedCompanies.jsx";

export default function App() {
  return (
    <>
      <Header />
      <CategoryBar />
      <main>
        <Hero />
        <SkillsSection />
        <TrustedCompanies />
      </main>
    </>
  );
}
