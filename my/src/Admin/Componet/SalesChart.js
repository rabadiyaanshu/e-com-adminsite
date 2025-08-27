import { useEffect } from "react";
import Chart from "chart.js/auto";

function useChart(canvasRef, labels, dataset) {
  useEffect(() => {
    if (!canvasRef.current) return;

    const chartInstance = new Chart(canvasRef.current, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Sales",
            data: dataset,
            borderColor: "blue",
            backgroundColor: "rgba(0,123,255,0.3)",
            tension: 0.4, 
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false, 
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
          },
          y: {
            beginAtZero: true,
          },
        },
      },
    });

    
    return () => chartInstance.destroy();
  }, [canvasRef, labels, dataset]);
}

export default useChart;
