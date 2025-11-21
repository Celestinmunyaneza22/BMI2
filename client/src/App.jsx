// import { useState } from "react";

// export default function App() {
//   const [weight, setWeight] = useState("");
//   const [height, setHeight] = useState("");
//   const [bmiData, setBmiData] = useState(null);

//   const calculateBMI = () => {
//     if (!weight || !height) {
//       setBmiData({ error: "Please enter valid values!" });
//       return;
//     }

//     const bmi = (weight / (height * height)).toFixed(2);
//     const status =
//       bmi < 18.5
//         ? "Underweight"
//         : bmi < 25
//         ? "Normal"
//         : bmi < 30
//         ? "Overweight"
//         : "Obese";

//     setBmiData({
//       bmi,
//       status,
//       advice: getAdvice(status),
//     });
//   };

//   const getAdvice = (status) => {
//     switch (status) {
//       case "Underweight":
//         return {
//           icon: "🍽️",
//           color: "border-yellow-400 bg-yellow-50",
//           points: [
//             "Increase calorie intake with nutrient-dense foods.",
//             "Add lean proteins.",
//             "Eat more frequently.",
//             "Do strength training to gain muscle.",
//           ],
//         };

//       case "Normal":
//         return {
//           icon: "🌿",
//           color: "border-green-400 bg-green-50",
//           points: [
//             "Maintain a balanced diet.",
//             "Exercise 150 minutes weekly.",
//             "Include both cardio and strength training.",
//             "Stay hydrated.",
//           ],
//         };

//       case "Overweight":
//         return {
//           icon: "⚡",
//           color: "border-orange-400 bg-orange-50",
//           points: [
//             "Eat more vegetables and lean proteins.",
//             "Increase daily walking.",
//             "Avoid sugary drinks.",
//             "Add regular strength training.",
//           ],
//         };

//       case "Obese":
//         return {
//           icon: "💪",
//           color: "border-red-400 bg-red-50",
//           points: [
//             "Follow a whole-foods diet.",
//             "Limit sugar and processed foods.",
//             "Start low-impact exercises.",
//             "Increase activity slowly.",
//             "Seek professional guidance if possible.",
//           ],
//         };
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="font-sans">

//       {/* 🌟 NAVBAR */}
//       <nav className="bg-blue-700 text-white px-8 py-4 shadow-md flex justify-between">
//         <h1 className="text-xl font-bold">Health & BMI Guide</h1>
//         <div className="space-x-6 font-medium">
//           <a href="#bmi" className="hover:text-yellow-300">BMI Calculator</a>
//           <a href="#info" className="hover:text-yellow-300">BMI Info</a>
//           <a href="#foods" className="hover:text-yellow-300">Foods</a>
//           <a href="#exercises" className="hover:text-yellow-300">Exercises</a>
//         </div>
//       </nav>

//       {/* 🌟 HERO SECTION */}
//       <section className="bg-blue-50 text-center py-16 px-6">
//         <h2 className="text-4xl font-bold mb-4">Your Journey to Better Health</h2>
//         <p className="text-gray-700 max-w-2xl mx-auto">
//           Understand your body, learn what foods help you thrive, and discover the best exercises
//           for improving your health and fitness.
//         </p>
//       </section>

//       {/* 🌟 BMI CALCULATOR */}
//       <section id="bmi" className="py-16 px-6 flex justify-center">
//         <div className="bg-white shadow-xl rounded-xl p-8 max-w-md w-full">
//           <h2 className="text-2xl font-bold text-center mb-6">BMI Calculator</h2>

//           {/* Inputs */}
//           <label className="block text-gray-700 font-medium mb-1">Weight (kg)</label>
//           <input
//             type="number"
//             value={weight}
//             onChange={(e) => setWeight(e.target.value)}
//             className="w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
//           />

//           <label className="block text-gray-700 font-medium mb-1">Height (m)</label>
//           <input
//             type="number"
//             step="0.01"
//             value={height}
//             onChange={(e) => setHeight(e.target.value)}
//             className="w-full mb-4 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
//           />

//           <button
//             onClick={calculateBMI}
//             className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
//           >
//             Calculate BMI
//           </button>

//           {bmiData && (
//             <div className="mt-6 animate-slideIn space-y-4">
//               {bmiData.error && (
//                 <p className="text-red-500 font-semibold">{bmiData.error}</p>
//               )}

//               {!bmiData.error && (
//                 <>
//                   <div className="text-xl font-bold">BMI: {bmiData.bmi}</div>
//                   <div className="text-gray-700 font-medium">{bmiData.status}</div>

//                   <div className={`border-l-4 ${bmiData.advice.color} p-4 rounded-md`}>
//                     <div className="font-semibold text-lg mb-2">
//                       {bmiData.advice.icon} Advice for {bmiData.status}
//                     </div>
//                     <ul className="ml-5 list-disc space-y-1 text-gray-700">
//                       {bmiData.advice.points.map((p, i) => (
//                         <li key={i}>{p}</li>
//                       ))}
//                     </ul>
//                   </div>
//                 </>
//               )}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* 🌟 BMI INFORMATION */}
//       <section id="info" className="bg-gray-100 py-16 px-6">
//         <h2 className="text-3xl font-bold text-center mb-8">BMI Categories</h2>

//         <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
//           {[
//             { label: "Underweight", range: "< 18.5", color: "bg-yellow-100" },
//             { label: "Normal", range: "18.5 – 24.9", color: "bg-green-100" },
//             { label: "Overweight", range: "25 – 29.9", color: "bg-orange-100" },
//             { label: "Obese", range: "30+", color: "bg-red-100" },
//           ].map((c, i) => (
//             <div
//               key={i}
//               className={`${c.color} p-6 rounded-xl text-center shadow`}
//             >
//               <h3 className="text-xl font-bold">{c.label}</h3>
//               <p className="text-gray-700 mt-2">BMI: {c.range}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 🌟 FOOD CATEGORIES */}
//       <section id="foods" className="py-16 px-6">
//         <h2 className="text-3xl font-bold text-center mb-8">Healthy Food Groups</h2>

//         <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//           {[
//             {
//               title: "Protein Foods",
//               items: ["Chicken", "Beans", "Fish", "Eggs", "Greek yogurt"],
//             },
//             {
//               title: "Vegetables & Fruits",
//               items: ["Spinach", "Broccoli", "Carrots", "Apples", "Bananas"],
//             },
//             {
//               title: "Whole Grains",
//               items: ["Brown rice", "Oats", "Quinoa", "Whole-wheat bread"],
//             },
//           ].map((f, i) => (
//             <div className="border p-6 rounded-xl shadow bg-white" key={i}>
//               <h3 className="text-xl font-bold mb-3">{f.title}</h3>
//               <ul className="list-disc ml-5 space-y-1 text-gray-700">
//                 {f.items.map((item, j) => (
//                   <li key={j}>{item}</li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 🌟 PHYSICAL EXERCISES */}
//       <section id="exercises" className="bg-blue-50 py-16 px-6">
//         <h2 className="text-3xl font-bold text-center mb-8">Recommended Exercises</h2>

//         <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//           {[
//             {
//               title: "Cardio",
//               items: ["Walking", "Running", "Cycling", "Jump rope"],
//             },
//             {
//               title: "Strength Training",
//               items: ["Push-ups", "Weight lifting", "Squats", "Resistance bands"],
//             },
//             {
//               title: "Low-Impact",
//               items: ["Yoga", "Swimming", "Pilates", "Elliptical"],
//             },
//           ].map((e, i) => (
//             <div className="p-6 border rounded-xl bg-white shadow" key={i}>
//               <h3 className="text-xl font-bold mb-3">{e.title}</h3>
//               <ul className="list-disc ml-5 space-y-1 text-gray-700">
//                 {e.items.map((item, j) => (
//                   <li key={j}>{item}</li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* 🌟 FOOTER */}
//       <footer className="bg-blue-700 text-white text-center py-6 mt-10">
//         <p>© {new Date().getFullYear()} Health & BMI Guide — All rights reserved.</p>
//       </footer>

//       {/* Slide-in animation */}
//       <style>{`
//         .animate-slideIn {
//           animation: slideIn 0.45s ease-out;
//         }
//         @keyframes slideIn {
//           from { opacity: 0; transform: translateY(15px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>
//     </div>
//   );
// }

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BMICalculator from "./components/BMICalculator";
import BMIChart from "./components/BMIChart";
import BMIInfo from "./components/BMIInfo";
import Foods from "./components/FoodCategories";
import Exercises from "./components/ExerciseSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="pt-20"> 
        <Hero />
        <BMICalculator />
        <BMIChart />
        <BMIInfo />
        <Foods />
        <Exercises/>
      </div>
      <Footer />
    </div>
  );
}