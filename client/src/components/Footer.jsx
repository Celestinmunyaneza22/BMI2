export default function Footer() {
  return (
    <footer className="bg-blue-700 text-white text-center py-6 mt-16">
      <p className="text-lg">
        © {new Date().getFullYear()} (Health & BMI) Celestin - All right reserved.
      </p>
    </footer>
  );
}