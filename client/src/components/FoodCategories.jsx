import proteins from "../assets/proteins.jpg";
import fruits from "../assets/fruits.jpg";
import grains from "../assets/grains.jpg";

export default function Foods() {
  const foods = [
    {
      title: "Proteins",
      img: proteins,
      items: ["Chicken", "Fish", "Eggs", "Beans"],
    },
    {
      title: "Fruits & Vegetables",
      img: fruits,
      items: ["Spinach", "Apples", "Carrots", "Broccoli"],
    },
    {
      title: "Whole Grains",
      img: grains,
      items: ["Oats", "Quinoa", "Brown Rice", "Whole Wheat"],
    },
  ];

  return (
    <section id="foods" className="py-16 px-6 bg-blue-50">
      <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">
        Healthy Foods
      </h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {foods.map(({ title, img, items }, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
          >
            <img src={img} alt={title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-blue-900 mb-3">{title}</h3>
              <ul className="list-disc ml-5 space-y-1 text-blue-800">
                {items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}