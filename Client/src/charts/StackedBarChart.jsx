import React from 'react';
import { Bar } from 'react-chartjs-2';
import Chart from 'chart.js/auto';

const StackedBarChart = ({ serverData }) => {

  let uniqueSectors = [];

  serverData.forEach((item) => {
    if (!uniqueSectors.includes(item.sector) && item.sector !== "") {
      uniqueSectors.push(item.sector);
    }
  });

  const low = uniqueSectors.map(sec => 
    serverData.filter(i => i.sector === sec && i.intensity < 5).length
  );

  const medium = uniqueSectors.map(sec => 
    serverData.filter(i => i.sector === sec && i.intensity >= 5 && i.intensity <= 10).length
  );

  const high = uniqueSectors.map(sec => 
    serverData.filter(i => i.sector === sec && i.intensity > 10).length
  );

  return (
    <div className="chart-container">
      <Bar
        data={{
          labels: uniqueSectors,
          datasets: [
            {
              label: "Low Intensity",
              data: low,
              stack: "Stack 1"
            },
            {
              label: "Medium Intensity",
              data: medium,
              stack: "Stack 1"
            },
            {
              label: "High Intensity",
              data: high,
              stack: "Stack 1"
            }
          ]
        }}
        options={{
          maintainAspectRatio: false,
          responsive: true,
          scales: {
            x: {
              stacked: true
            },
            y: {
              stacked: true,
              beginAtZero: true
            }
          }
        }}
      />
    </div>
  );
};

export default StackedBarChart;
