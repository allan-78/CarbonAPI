import { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Simulator() {
  const [simulationData, setSimulationData] = useState({
    transport: {
      type: 'car',
      distance: 0,
    },
    diet: {
      meatConsumption: 'medium',
      localProduce: false,
    },
    energy: {
      electricityUsage: 0,
      renewablePercentage: 0,
    },
  });

  const [comparisonData, setComparisonData] = useState({
    labels: ['Current', 'Simulated'],
    datasets: [
      {
        label: 'Carbon Footprint (CO₂e)',
        data: [0, 0],
        backgroundColor: ['rgba(255, 99, 132, 0.5)', 'rgba(75, 192, 192, 0.5)'],
      },
    ],
  });

  const handleInputChange = (category, field, value) => {
    setSimulationData(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value,
      },
    }));
  };

  const runSimulation = () => {
    // TODO: Implement API calls to Climatiq and CoolClimate APIs
    // This will be implemented when we set up the backend
  };

  return (
    <div className="simulator">
      <h1>Carbon Footprint Simulator</h1>
      
      <div className="simulation-form">
        <section className="transport-section">
          <h2>Transport</h2>
          <select 
            value={simulationData.transport.type}
            onChange={(e) => handleInputChange('transport', 'type', e.target.value)}
          >
            <option value="car">Car</option>
            <option value="bus">Bus</option>
            <option value="bike">Bike</option>
            <option value="walk">Walk</option>
          </select>
          
          <input
            type="number"
            placeholder="Distance (km)"
            value={simulationData.transport.distance}
            onChange={(e) => handleInputChange('transport', 'distance', Number(e.target.value))}
          />
        </section>

        <section className="diet-section">
          <h2>Diet</h2>
          <select
            value={simulationData.diet.meatConsumption}
            onChange={(e) => handleInputChange('diet', 'meatConsumption', e.target.value)}
          >
            <option value="high">High Meat Consumption</option>
            <option value="medium">Medium Meat Consumption</option>
            <option value="low">Low Meat Consumption</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
          </select>
          
          <label>
            <input
              type="checkbox"
              checked={simulationData.diet.localProduce}
              onChange={(e) => handleInputChange('diet', 'localProduce', e.target.checked)}
            />
            Use Local Produce
          </label>
        </section>

        <section className="energy-section">
          <h2>Energy</h2>
          <input
            type="number"
            placeholder="Monthly Electricity Usage (kWh)"
            value={simulationData.energy.electricityUsage}
            onChange={(e) => handleInputChange('energy', 'electricityUsage', Number(e.target.value))}
          />
          
          <input
            type="range"
            min="0"
            max="100"
            value={simulationData.energy.renewablePercentage}
            onChange={(e) => handleInputChange('energy', 'renewablePercentage', Number(e.target.value))}
          />
          <label>Renewable Energy: {simulationData.energy.renewablePercentage}%</label>
        </section>

        <button onClick={runSimulation}>Run Simulation</button>
      </div>

      <div className="simulation-results">
        <h2>Simulation Results</h2>
        <div className="chart-container">
          <Bar data={comparisonData} />
        </div>
      </div>
    </div>
  );
}

export default Simulator;