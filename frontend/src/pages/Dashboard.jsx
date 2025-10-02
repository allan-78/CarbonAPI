import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Line } from 'react-chartjs-2';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

// Climatiq API configuration
const CLIMATIQ_API_KEY = 'YOUR_CLIMATIQ_API_KEY'; // Replace with your actual API key
const CLIMATIQ_API_URL = 'https://beta3.api.climatiq.io';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

function Dashboard() {
  const { user } = useAuth();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const location = useLocation();
  const [stats, setStats] = useState({
    totalAPICalls: '0',
    carbonSaved: '0',
    efficiency: '0',
    activeEndpoints: '0'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to calculate carbon footprint for API calls
  const calculateCarbonFootprint = async (requests, dataSize) => {
    try {
      const response = await axios.post(
        `${CLIMATIQ_API_URL}/compute`,
        {
          emission_factor: {
            activity_id: 'data-transfer',
            source: 'climatiq',
            region: 'global',
          },
          parameters: {
            data: dataSize, // in GB
          },
        },
        {
          headers: {
            Authorization: `Bearer ${CLIMATIQ_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data.co2e;
    } catch (err) {
      console.error('Error calculating carbon footprint:', err);
      throw err;
    }
  };

  // Fetch stats and carbon data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simulate API calls data (replace with your actual API metrics)
        const mockApiCalls = 1234;
        const mockDataSize = 0.5; // GB

        // Calculate carbon footprint using Climatiq API
        const carbonFootprint = await calculateCarbonFootprint(mockApiCalls, mockDataSize);
        const optimizedFootprint = carbonFootprint * 0.7; // Assuming 30% optimization
        const carbonSaved = carbonFootprint - optimizedFootprint;

        setStats({
          totalAPICalls: mockApiCalls.toLocaleString(),
          carbonSaved: carbonSaved.toFixed(2),
          efficiency: Math.round((1 - optimizedFootprint / carbonFootprint) * 100),
          activeEndpoints: '12'
        });

        setLoading(false);
      } catch (err) {
        setError('Failed to fetch carbon footprint data');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const [carbonData, setCarbonData] = useState({
    labels: [],
    datasets: [
      {
        label: 'Carbon Footprint',
        data: [],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Carbon Saved',
        data: [],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  });

  // Fetch historical carbon data
  useEffect(() => {
    const fetchHistoricalData = async () => {
      try {
        // Generate last 6 months of data
        const months = Array.from({ length: 6 }, (_, i) => {
          const d = new Date();
          d.setMonth(d.getMonth() - i);
          return d.toLocaleString('default', { month: 'short' });
        }).reverse();

        const footprintData = [];
        const savedData = [];

        for (let i = 0; i < 6; i++) {
          const mockDataSize = 0.3 + Math.random() * 0.4; // Random data size between 0.3 and 0.7 GB
          const footprint = await calculateCarbonFootprint(1000, mockDataSize);
          const optimizedFootprint = footprint * 0.7;
          
          footprintData.push(footprint);
          savedData.push(footprint - optimizedFootprint);
        }

        setCarbonData({
          labels: months,
          datasets: [
            {
              ...carbonData.datasets[0],
              data: footprintData
            },
            {
              ...carbonData.datasets[1],
              data: savedData
            }
          ]
        });
      } catch (err) {
        console.error('Error fetching historical data:', err);
        setError('Failed to fetch historical carbon data');
      }
    };

    fetchHistoricalData();
  }, []);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="logo-section">
          <img src="/logo.svg" alt="CarbonAPI" />
          {!isSidebarCollapsed && <span>CarbonAPI</span>}
        </div>
        <button 
          className="sidebar-toggle"
          onClick={toggleSidebar}
          aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path fillRule="evenodd" d="M13.28 3.97a.75.75 0 010 1.06L6.31 12l6.97 6.97a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0zm6 0a.75.75 0 010 1.06L12.31 12l6.97 6.97a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z" clipRule="evenodd" />
          </svg>
        </button>
        
        <nav className="nav-section">
          <Link 
            to="/dashboard" 
            className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
              <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
            </svg>
            {!isSidebarCollapsed && 'Dashboard'}
          </Link>
          <Link 
            to="/endpoints" 
            className={`nav-item ${location.pathname === '/endpoints' ? 'active' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M14.447 3.027a.75.75 0 01.527.92l-4.5 16.5a.75.75 0 01-1.448-.394l4.5-16.5a.75.75 0 01.921-.526zM16.72 6.22a.75.75 0 011.06 0l5.25 5.25a.75.75 0 010 1.06l-5.25 5.25a.75.75 0 11-1.06-1.06L21.44 12l-4.72-4.72a.75.75 0 010-1.06zm-9.44 0a.75.75 0 010 1.06L2.56 12l4.72 4.72a.75.75 0 11-1.06 1.06L.97 12.53a.75.75 0 010-1.06l5.25-5.25a.75.75 0 011.06 0z" clipRule="evenodd" />
            </svg>
            {!isSidebarCollapsed && 'Endpoints'}
          </Link>
          <Link 
            to="/analytics" 
            className={`nav-item ${location.pathname === '/analytics' ? 'active' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z" />
            </svg>
            {!isSidebarCollapsed && 'Analytics'}
          </Link>
          <Link 
            to="/settings" 
            className={`nav-item ${location.pathname === '/settings' ? 'active' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 00-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 00-2.282.819l-.922 1.597a1.875 1.875 0 00.432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 000 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 00-.432 2.385l.922 1.597a1.875 1.875 0 002.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 002.28-.819l.923-1.597a1.875 1.875 0 00-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 000-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 00-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 00-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 00-1.85-1.567h-1.843zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" clipRule="evenodd" />
            </svg>
            {!isSidebarCollapsed && 'Settings'}
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className={`main-content ${isSidebarCollapsed ? 'expanded' : ''}`}>
        <header className="dashboard-header">
          <div className="header-left">
            <button className="menu-toggle" onClick={toggleSidebar} aria-label="Toggle menu">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z" clipRule="evenodd" />
              </svg>
            </button>
            <h1>Welcome back, {user?.name || 'Developer'}!</h1>
          </div>
          <div className="user-menu">
            <button className="user-profile">
              <span className="user-avatar">
                {user?.name?.[0] || 'D'}
              </span>
              {user?.name || 'Developer'}
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          {error && (
            <div className="error-banner">
              {error}
              <button onClick={() => window.location.reload()}>Retry</button>
            </div>
          )}
          
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Calculating carbon footprint...</p>
            </div>
          ) : (
            <>
              {/* Stats Grid */}
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Total API Calls</h3>
                  <div className="stat-value">{stats.totalAPICalls}</div>
                  <div className="stat-trend trend-up">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M12.577 4.878a.75.75 0 01.919-.53l4.78 1.281a.75.75 0 01.531.919l-1.281 4.78a.75.75 0 01-1.449-.387l.81-3.022a19.407 19.407 0 00-5.594 5.203.75.75 0 01-1.139.093L7 10.06l-4.72 4.72a.75.75 0 01-1.06-1.061l5.25-5.25a.75.75 0 011.06 0l3.074 3.073a20.923 20.923 0 015.545-4.931l-3.042-.815a.75.75 0 01-.53-.919z" clipRule="evenodd" />
                    </svg>
                    +12.5% this month
                  </div>
                </div>

                <div className="stat-card">
                  <h3>Carbon Saved (kg CO2)</h3>
                  <div className="stat-value">{stats.carbonSaved}</div>
                  <div className="stat-trend trend-up">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M12.577 4.878a.75.75 0 01.919-.53l4.78 1.281a.75.75 0 01.531.919l-1.281 4.78a.75.75 0 01-1.449-.387l.81-3.022a19.407 19.407 0 00-5.594 5.203.75.75 0 01-1.139.093L7 10.06l-4.72 4.72a.75.75 0 01-1.06-1.061l5.25-5.25a.75.75 0 011.06 0l3.074 3.073a20.923 20.923 0 015.545-4.931l-3.042-.815a.75.75 0 01-.53-.919z" clipRule="evenodd" />
                    </svg>
                    +8.3% this month
                  </div>
                </div>

                <div className="stat-card">
                  <h3>Efficiency Score</h3>
                  <div className="stat-value">{stats.efficiency}%</div>
                  <div className="stat-trend trend-up">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M12.577 4.878a.75.75 0 01.919-.53l4.78 1.281a.75.75 0 01.531.919l-1.281 4.78a.75.75 0 01-1.449-.387l.81-3.022a19.407 19.407 0 00-5.594 5.203.75.75 0 01-1.139.093L7 10.06l-4.72 4.72a.75.75 0 01-1.06-1.061l5.25-5.25a.75.75 0 011.06 0l3.074 3.073a20.923 20.923 0 015.545-4.931l-3.042-.815a.75.75 0 01-.53-.919z" clipRule="evenodd" />
                    </svg>
                    +2.1% this month
                  </div>
                </div>

                <div className="stat-card">
                  <h3>Active Endpoints</h3>
                  <div className="stat-value">{stats.activeEndpoints}</div>
                  <div className="stat-trend trend-up">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M12.577 4.878a.75.75 0 01.919-.53l4.78 1.281a.75.75 0 01.531.919l-1.281 4.78a.75.75 0 01-1.449-.387l.81-3.022a19.407 19.407 0 00-5.594 5.203.75.75 0 01-1.139.093L7 10.06l-4.72 4.72a.75.75 0 01-1.06-1.061l5.25-5.25a.75.75 0 011.06 0l3.074 3.073a20.923 20.923 0 015.545-4.931l-3.042-.815a.75.75 0 01-.53-.919z" clipRule="evenodd" />
                    </svg>
                    +1 new endpoint
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="chart-grid">
                <div className="chart-card">
                  <h2>Carbon Footprint Overview</h2>
                  <div style={{ height: "300px" }}>
                    <Line
                      data={carbonData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                          y: {
                            beginAtZero: true,
                            title: {
                              display: true,
                              text: 'CO₂ (kg)'
                            }
                          }
                        },
                        plugins: {
                          legend: {
                            position: 'top'
                          },
                          title: {
                            display: false
                          }
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="chart-card">
                  <h2>API Usage Distribution</h2>
                  <div style={{ height: "300px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <p>Coming soon...</p>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="activity-feed">
                <h2>Recent Activity</h2>
                <div className="activity-item">
                  <div className="activity-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
                    </svg>
                  </div>
                  <div className="activity-content">
                    <h4>New Endpoint Added</h4>
                    <p>/api/v1/calculate-emissions</p>
                    <span className="activity-time">2 hours ago</span>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path d="M15.98 1.804a1 1 0 00-1.96 0l-.24 1.192a1 1 0 01-.784.785l-1.192.238a1 1 0 000 1.962l1.192.238a1 1 0 01.785.785l.238 1.192a1 1 0 001.962 0l.238-1.192a1 1 0 01.785-.785l1.192-.238a1 1 0 000-1.962l-1.192-.238a1 1 0 01-.785-.785l-.238-1.192zM6.949 5.684a1 1 0 00-1.898 0l-.683 2.051a1 1 0 01-.633.633l-2.051.683a1 1 0 000 1.898l2.051.684a1 1 0 01.633.632l.683 2.051a1 1 0 001.898 0l.683-2.051a1 1 0 01.633-.633l2.051-.683a1 1 0 000-1.898l-2.051-.683a1 1 0 01-.633-.633L6.95 5.684zM13.949 13.684a1 1 0 00-1.898 0l-.184.551a1 1 0 01-.632.633l-.551.183a1 1 0 000 1.898l.551.183a1 1 0 01.633.633l.183.551a1 1 0 001.898 0l.184-.551a1 1 0 01.632-.633l.551-.183a1 1 0 000-1.898l-.551-.184a1 1 0 01-.633-.632l-.183-.551z" />
                    </svg>
                  </div>
                  <div className="activity-content">
                    <h4>Optimization Achieved</h4>
                    <p>Reduced response time by 15%</p>
                    <span className="activity-time">5 hours ago</span>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="activity-content">
                    <h4>Carbon Savings Milestone</h4>
                    <p>Reached 45kg CO2 savings</p>
                    <span className="activity-time">1 day ago</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;