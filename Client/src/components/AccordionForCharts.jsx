import React from 'react';

import BarChart from '../charts/BarChart';
import PolarChart from '../charts/PolarChart';
import LineChart from '../charts/LineChart';
import RadarChart from '../charts/RadarChart';
import DoughnutChart from '../charts/DoughnutChart';
import PieChart from '../charts/PieChart';
import HorizontalBarChart from "../charts/HorizontalBarChart";
import StackedBarChart from "../charts/StackedBarChart";

const Widget = ({ title, className = "", children }) => {
  return (
    <div className={`chart-widget ${className}`}>
      <h5 className="widget-title">{title}</h5>
      <div className="widget-content">
        {children}
      </div>
    </div>
  );
};

const ChartsDashboard = ({ data }) => {
  return (
    <div className="dashboard-wrapper">
      <div className="custom-dashboard-grid">

        <Widget title="Polar Area Chart">
          <PolarChart serverData={data} />
        </Widget>

        <Widget title="Doughnut Chart">
          <DoughnutChart serverData={data} />
        </Widget>

        <Widget className="full-width" title="Horizontal Bar Chart - Region Analysis">
          <HorizontalBarChart serverData={data} />
        </Widget>

        <Widget className="full-width" title="Bar Chart - Projects per Sector">
          <BarChart serverData={data} />
        </Widget>

        <Widget title="Radar Chart">
          <RadarChart serverData={data} />
        </Widget>

        <Widget title="Pie Chart">
          <PieChart serverData={data} />
        </Widget>

        <Widget className="full-width" title="Line Chart - Projects per Pestle">
          <LineChart serverData={data} />
        </Widget>

        <Widget className="full-width" title="Stacked Bar Chart - Intensity per Sector">
          <StackedBarChart serverData={data} />
        </Widget>

      </div>
    </div>
  );
};

export default ChartsDashboard;
