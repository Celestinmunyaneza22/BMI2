// import { useState } from "react";

// export default function BMICalculator() {
//   const [weight, setWeight] = useState("");
//   const [height, setHeight] = useState("");
//   const [bmiData, setBmiData] = useState(null);

//   const calculate = () => {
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
//     const map = {
//       Underweight: {
//         color: "border-yellow-400 bg-yellow-50",
//         icon: "🍽️",
//         tips: [
//           "Increase healthy calories.",
//           "Add lean proteins.",
//           "Eat more frequently.",
//           "Strength training helps gain weight.",
//         ],
//       },
//       Normal: {
//         color: "border-green-400 bg-green-50",
//         icon: "🌿",
//         tips: [
//           "Maintain a balanced diet.",
//           "Exercise regularly.",
//           "Stay hydrated.",
//           "Keep monitoring your BMI.",
//         ],
//       },
//       Overweight: {
//         color: "border-orange-400 bg-orange-50",
//         icon: "⚡",
//         tips: [
//           "Avoid sugary drinks.",
//           "Increase vegetables.",
//           "Walk more often.",
//           "Add strength training.",
//         ],
//       },
//       Obese: {
//         color: "border-red-400 bg-red-50",
//         icon: "💪",
//         tips: [
//           "Eat whole foods.",
//           "Avoid processed sugars.",
//           "Start low-impact exercises.",
//           "Increase intensity slowly.",
//         ],
//       },
//     };
//     return map[status];
//   };
//   const predictFutureBMI = async () => {
//   const response = await fetch("http://127.0.0.1:8000/predict", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       weight: Number(weight),
//       height: Number(height),
//       age: 25,
//       calories: 2500,
//       exercise: 3,
//       sleep: 7,
//       stress: 5,
//     }),
//   });

//   const result = await response.json();
//   setBmiData({
//     bmi: result.future_bmi,
//     status: result.risk_category,
//     advice: getAdvice(result.risk_category),
//   });
// };


//   return (
//     <section
//       id="bmi"
//       className="py-16 px-6 flex justify-center bg-white max-w-7xl mx-auto"
//     >
//       <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">
//         <h2 className="text-3xl font-bold text-center mb-6 text-blue-900">
//           BMI Calculator
//         </h2>

//         <label className="block font-medium mb-1 text-blue-800">Weight (kg)</label>
//         <input
//           type="number"
//           className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           value={weight}
//           onChange={(e) => setWeight(e.target.value)}
//           placeholder="e.g., 70"
//         />

//         <label className="block font-medium mb-1 text-blue-800">Height (m)</label>
//         <input
//           type="number"
//           step="0.01"
//           className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           value={height}
//           onChange={(e) => setHeight(e.target.value)}
//           placeholder="e.g., 1.75"
//         />

//         <button
//           onClick={calculate}
//           className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition"
//         >
//           Calculate BMI
//         </button>
//         <button
//   onClick={predictFutureBMI}
//   className="w-full bg-green-600 text-white mt-4 py-3 rounded-lg hover:bg-green-700 transition"
// >
//   Predict Future BMI with AI
// </button>

//         {bmiData && (
//           <div className="mt-6 animate-slideIn">
//             {bmiData.error ? (
//               <p className="text-red-500 font-semibold">{bmiData.error}</p>
//             ) : (
//               <>
//                 <p className="text-xl font-bold text-blue-900">
//                   BMI: {bmiData.bmi} ({bmiData.status})
//                 </p>

//                 <div
//                   className={`mt-4 p-4 rounded-lg border-l-4 ${bmiData.advice.color}`}
//                 >
//                   <p className="font-bold text-lg mb-2">{bmiData.advice.icon} Advice</p>
//                   <ul className="list-disc ml-6 space-y-1 text-blue-800">
//                     {bmiData.advice.tips.map((tip, i) => (
//                       <li key={i}>{tip}</li>
//                     ))}
//                   </ul>
//                 </div>
//               </>
//             )}
//           </div>
//         )}

//         <style>{`
//           .animate-slideIn {
//             animation: slideIn 0.4s ease-out;
//           }
//           @keyframes slideIn {
//             from { opacity: 0; transform: translateY(15px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
//         `}</style>
//       </div>
//     </section>
//   );
// }



import { useState } from "react";

export default function BMICalculator() {
  // User inputs
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  // Additional inputs for ML prediction
  const [age, setAge] = useState(25);
  const [calories, setCalories] = useState(2500);
  const [exercise, setExercise] = useState(3);
  const [sleep, setSleep] = useState(7);
  const [stress, setStress] = useState(5);

  // Results
  const [bmi, setBmi] = useState(null);
  const [bmiStatus, setBmiStatus] = useState("");
  const [bmiAdvice, setBmiAdvice] = useState("");

  const [prediction, setPrediction] = useState(null);
  const [predictionAdvice, setPredictionAdvice] = useState("");

  // UI states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Advice function for BMI categories
  const getAdvice = (status) => {
    switch (status) {
      case "Underweight":
        return "You may need to increase your calorie intake with nutritious foods. Focus on strength training to build muscle mass. Consider consulting a nutritionist to ensure balanced intake.";

      case "Healthy":
        return "Great job! Maintain your current habits. Keep a balanced diet, regular exercise, and consistent sleep. Monitor your BMI every few months to track changes.";

      case "Overweight":
        return "Try increasing your physical activity level gradually. Reduce sugary foods and focus on whole grains, vegetables, and lean proteins. Aim for small, steady improvements in lifestyle to lower BMI over time.";

      case "Obese":
        return "A structured diet and exercise program can significantly help. Consider walking or low-impact cardio for 30 minutes daily. Consult a healthcare professional for personalized guidance.";

      default:
        return "";
    }
  };

  // Calculate BMI locally
  const calculateBMI = () => {
  if (!weight || !height) {
    setError("Please enter weight and height.");
    return;
  }

  setError("");

  // Convert cm to meters ONCE
  const h = Number(height) / 100;  

  const bmiValue = Number(weight) / (h * h);

  setBmi(bmiValue.toFixed(2));

  let status = "";
  if (bmiValue < 18.5) status = "Underweight";
  else if (bmiValue < 25) status = "Healthy";
  else if (bmiValue < 30) status = "Overweight";
  else status = "Obese";

  setBmiStatus(status);
  setBmiAdvice(getAdvice(status));
};

  // Call FastAPI ML backend
  const predictFutureBMI = async () => {
    if (!weight || !height) {
      setError("Please enter weight and height before predicting.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weight: Number(weight),
          height: Number(height) / 100, // convert to meters
          age: Number(age),
          calories: Number(calories),
          exercise: Number(exercise),
          sleep: Number(sleep),
          stress: Number(stress),
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setPrediction({
          futureBMI: result.future_bmi,
          risk: result.risk_category,
        });

        setPredictionAdvice(getAdvice(result.risk_category));
      } else {
        setError(result.detail || "Something went wrong.");
      }
    } catch (err) {
      console.error(err);
      setError("Unable to connect to the server.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto p-8 bg-white shadow-lg rounded-xl mt-8">
      <h1 className="text-2xl font-bold text-center mb-6">BMI Calculator + AI Prediction</h1>

      {/* ---------------- INPUT FORM ---------------- */}
      <div className="space-y-4">
        <div>
          <label className="block font-medium">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full mt-2 p-3 border rounded"
            placeholder="Enter weight in kg"
          />
        </div>

        <div>
          <label className="block font-medium">Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full mt-2 p-3 border rounded"
            placeholder="Enter height in cm"
          />
        </div>

        {/* ML Inputs */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Age</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full mt-2 p-3 border rounded"
            />
          </div>

          <div>
            <label className="block font-medium">Daily Calories</label>
            <input
              type="number"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="w-full mt-2 p-3 border rounded"
            />
          </div>

          <div>
            <label className="block font-medium">Weekly Exercise (hrs)</label>
            <input
              type="number"
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
              className="w-full mt-2 p-3 border rounded"
            />
          </div>

          <div>
            <label className="block font-medium">Daily Sleep (hrs)</label>
            <input
              type="number"
              value={sleep}
              onChange={(e) => setSleep(e.target.value)}
              className="w-full mt-2 p-3 border rounded"
            />
          </div>

          <div>
            <label className="block font-medium">Stress (1–10)</label>
            <input
              type="number"
              value={stress}
              onChange={(e) => setStress(e.target.value)}
              className="w-full mt-2 p-3 border rounded"
            />
          </div>
        </div>

        {/* ---------------- BUTTONS ---------------- */}
        <button
          onClick={calculateBMI}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Calculate BMI
        </button>
      </div>
               <button
          type="button" onClick={predictFutureBMI}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
        >
          Predict Future BMI (AI)
        </button>
      {/* ---------------- ERROR ---------------- */}
      {error && (
        <p className="text-red-600 text-center mt-4">{error}</p>
      )}

      {/* ---------------- CURRENT BMI ---------------- */}
      {bmi && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <h2 className="text-lg font-bold text-center">Your BMI</h2>
          <p className="text-2xl font-semibold text-center">{bmi}</p>
          <p className="mt-2 text-center">Status: <strong>{bmiStatus}</strong></p>

          <div className="mt-3 text-sm text-gray-700">{bmiAdvice}</div>
        </div>
      )}

      {/* ---------------- AI PREDICTION ---------------- */}
      {prediction && (
        <div className="mt-6 p-4 bg-green-100 rounded-lg">
          <h2 className="text-lg font-bold text-center">AI Predicted BMI (1 Year)</h2>
          <p className="text-2xl font-semibold text-center">{prediction.futureBMI}</p>
          <p className="mt-2 text-center">
            Predicted Status: <strong>{prediction.risk}</strong>
          </p>

          <div className="mt-3 text-sm text-gray-700">{predictionAdvice}</div>
        </div>
      )}

      {/* ---------------- LOADING ---------------- */}
      {loading && (
        <p className="text-center text-gray-600 mt-4">Predicting...</p>
      )}
    </div>
  );
}