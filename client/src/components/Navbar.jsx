import { useEffect, useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "bmi", "chart", "foods", "exercises"];

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (!el) continue;

        const rect = el.getBoundingClientRect();
        if (rect.top <= 80 && rect.bottom >= 80) {
          setActive(sec);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItem = (id, label) => (
    <a
      href={`#${id}`}
      className={`cursor-pointer px-3 py-2 rounded-md font-medium transition-colors duration-200 ${
        active === id
          ? "text-yellow-400 font-semibold"
          : "text-white hover:text-yellow-400"
      }`}
    >
      {label}
    </a>
  );

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-700 shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <div className="text-white font-bold text-xl select-none">
          Health & BMI Guide
        </div>

        <div className="hidden md:flex space-x-6">
          {navItem("home", "Home")}
          {navItem("bmi", "BMI Calculator")}
          {navItem("chart", "BMI Chart")}
          {navItem("foods", "Foods")}
          {navItem("exercises", "Exercises")}
        </div>
      </div>
    </nav>
  );
}