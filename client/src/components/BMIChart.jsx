import { Line } from "react-chartjs-2";
import { Chart, LineElement, PointElement, CategoryScale, LinearScale } from "chart.js";

Chart.register(LineElement, PointElement, CategoryScale, LinearScale);

export default function BMIChart() {
  const data = {
    labels: ["Underweight", "Normal", "Overweight", "Obese"],
    datasets: [
      {
        label: "BMI Range",
        data: [18.5, 24.9, 29.9, 35],
        borderColor: "#2563EB",
        backgroundColor: "rgba(37,99,235,0.3)",
        fill: true,
        tension: 0.3,
      },
    ],
  };


    return (
    <section id="chart" className="py-16 px-6 max-w-4xl mx-auto bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-900">MBI Chart</h2>

      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
        <Line data={data} />
      </div>
    </section>
  );
}
