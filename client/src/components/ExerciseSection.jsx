import walk from "../assets/11.jpg";
import yoga from "../assets/22.jpg";
import cycle from "../assets/33.jpg";

export default function Exercises() {
  const exercises = [
    { name: "Walking", img: walk },
    { name: "Cycling", img: cycle },
    { name: "Yoga", img: yoga },
  ];

  return (
    <section id="exercises" className="py-16 px-6 max-w-7xl mx-auto bg-white rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">
        Physical Exercises
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {exercises.map(({ name, img }, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer"
          >
            <img src={img} alt={name} className="w-full h-48 object-cover" />
            <p className="text-center font-semibold text-blue-800 py-4">{name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}