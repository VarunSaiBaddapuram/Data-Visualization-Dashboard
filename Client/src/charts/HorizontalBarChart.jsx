import React from 'react';
import { Bar } from 'react-chartjs-2';
import Chart from 'chart.js/auto';

const HorizontalBarChart = ({ serverData }) => {

  let uniqueRegions = [];

  serverData.forEach((item) => {
    if (!uniqueRegions.includes(item.region) && item.region !== "") {
      uniqueRegions.push(item.region);
    }
  });

  const regionCount = uniqueRegions.map(region => ({
    region: region,
    count: serverData.filter(i => i.region === region).length
  }));

  return (
    <div className="chart-container">
      <Bar
        data={{
          labels: uniqueRegions,
          datasets: [
            {
              label: "Projects per Region",
              data: regionCount.map(i => i.count),
              borderWidth: 1,
            }
          ]
        }}
        options={{
          indexAxis: 'y', // Makes it horizontal
          maintainAspectRatio: false,
          responsive: true,
          scales: {
            x: {
              beginAtZero: true
            }
          }
        }}
      />
    </div>
  );
};

export default HorizontalBarChart;
