import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const ActiveUsersChart = ({ userData }) => {
  const data = {
    labels: userData?.labels || [],
    datasets: [
      {
        label: "Active Users",
        data: userData?.values || [],
        fill: false,
        borderColor: "#42a5f5",
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
    },
  };
<>
    
</>
  return <Line data={data} options={options} />;
};

export default ActiveUsersChart;
