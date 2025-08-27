import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

function ProductChart({ chartData }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const chartInstance = new Chart(canvasRef.current, {
      type: "line",
      data: {
        labels: chartData?.labels || [],
        datasets: [
          {
            label: "Sales",
            data: chartData?.values || [],
            borderColor: "green",
            backgroundColor: "rgba(0,200,0,0.2)",
            tension: 0.4,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { x: { grid: { display: false } }, y: { beginAtZero: true } },
      },
    });

    return () => chartInstance.destroy();
  }, [chartData]);

  return <canvas ref={canvasRef}></canvas>;
}

export default ProductChart;
