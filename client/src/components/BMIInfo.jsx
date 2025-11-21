export default function BMIInfo() {
  const categories = [
    { label: "Underweight", range: "< 18.5", color: "bg-yellow-100" },
    { label: "Normal", range: "18.5 – 24.9", color: "bg-green-100" },
    { label: "Overweight", range: "25 – 29.9", color: "bg-orange-100" },
    { label: "Obese", range: "30+", color: "bg-red-100" },
  ];

  return (
    <section id="info" className="bg-gray-100 py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">BMI Categories</h2>

      <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {categories.map((c, i) => (
          <div
            key={i}
            className={`${c.color} p-6 rounded-xl text-center shadow`}
          >
            <h3 className="text-xl font-bold">{c.label}</h3>
            <p className="text-gray-700 mt-2">BMI: {c.range}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
