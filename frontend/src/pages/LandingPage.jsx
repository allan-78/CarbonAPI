import './LandingPage.css';
import { HiOutlineChartBar, HiOutlineLightningBolt, HiOutlineGlobe, HiOutlineArrowRight, HiOutlineChevronDown } from 'react-icons/hi';
import { FaLeaf, FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { useState, useEffect } from 'react';

function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [stats] = useState({
    users: '50K+',
    co2Reduced: '1.2M',
    countries: '120+'
  });

  return (
    <div className="landing-page">
      <header className={`landing-header ${isScrolled ? 'scrolled' : ''}`}>
        <nav className="landing-nav">
          <div className="landing-logo">
            <FaLeaf className="logo-icon" />
            <span>CarbonPlay</span>
          </div>
          <div className="nav-links">
            <a href="/features" className="nav-link">Features</a>
            <a href="/about" className="nav-link">About</a>
            <a href="/docs" className="nav-link">Docs</a>
            <a href="/login" className="login-btn">Sign In</a>
            <a href="/register" className="register-btn">Get Started</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🌟 New</span> Carbon Impact API v2.0 Released
            </div>
            <h1>Track & Reduce Your<br /><span className="highlight">Carbon Footprint</span></h1>
            <p>Join thousands of developers and companies making a real impact on climate change. Use our comprehensive API and interactive tools to understand and reduce your environmental impact.</p>
            <div className="cta-buttons">
              <a href="/register" className="cta-primary">
                Start For Free
                <HiOutlineArrowRight className="arrow-icon" />
              </a>
              <a href="#features" className="cta-secondary">
                See How It Works
                <HiOutlineChevronDown className="arrow-icon" />
              </a>
            </div>
            <div className="hero-trust">
              <p>Trusted by leading companies worldwide</p>
              <div className="trust-logos">
                {/* Replace with actual company logos */}
                <div className="logo-placeholder">Company 1</div>
                <div className="logo-placeholder">Company 2</div>
                <div className="logo-placeholder">Company 3</div>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1617791160505-6f00504e3519?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80" 
              alt="Carbon footprint visualization" 
              className="main-image" 
            />
            <div className="stats-card">
              <div className="stat">
                <h4>Global Impact</h4>
                <p>{stats.users}</p>
                <span>Active Users</span>
              </div>
              <div className="stat">
                <h4>CO₂ Reduced</h4>
                <p>{stats.co2Reduced}</p>
                <span>Tons</span>
              </div>
              <div className="stat">
                <h4>Coverage</h4>
                <p>{stats.countries}</p>
                <span>Countries</span>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="features-section">
          <div className="section-header">
            <h2>Why Choose CarbonPlay?</h2>
            <p>Powerful features to help you make a difference</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <HiOutlineChartBar className="feature-icon" />
              <h3>Real-Time Analytics</h3>
              <p>Track your carbon footprint in real-time with detailed analytics and interactive dashboards. Get instant insights into your environmental impact.</p>
              <a href="/features/analytics" className="feature-link">
                Learn more <HiOutlineArrowRight />
              </a>
            </div>
            <div className="feature-card">
              <HiOutlineLightningBolt className="feature-icon" />
              <h3>Smart Recommendations</h3>
              <p>Get personalized, AI-powered suggestions to reduce your environmental impact effectively. Based on your unique usage patterns.</p>
              <a href="/features/ai" className="feature-link">
                Learn more <HiOutlineArrowRight />
              </a>
            </div>
            <div className="feature-card">
              <HiOutlineGlobe className="feature-icon" />
              <h3>Global Community</h3>
              <p>Join a worldwide community of developers and companies committed to fighting climate change together. Share insights and best practices.</p>
              <a href="/community" className="feature-link">
                Learn more <HiOutlineArrowRight />
              </a>
            </div>
          </div>
        </section>

        <section className="how-it-works">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get started in minutes with our simple integration process</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Register API Key</h3>
              <p>Sign up for a free account and get your API key instantly. No credit card required to start.</p>
              <code className="code-snippet">
                const apiKey = 'your-api-key';
              </code>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Integrate SDK</h3>
              <p>Add our lightweight SDK to your application with just a few lines of code.</p>
              <code className="code-snippet">
                npm install @carbonplay/sdk
              </code>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Track Impact</h3>
              <p>Start tracking your carbon footprint and get real-time insights.</p>
              <code className="code-snippet">
                await carbonplay.track(activity);
              </code>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-content">
            <h2>Ready to Make an Impact?</h2>
            <p>Join thousands of developers who are already making a difference.</p>
            <div className="cta-buttons">
              <a href="/register" className="cta-primary">
                Get Started Free
                <HiOutlineArrowRight className="arrow-icon" />
              </a>
              <a href="/contact" className="cta-secondary">
                Contact Sales
                <HiOutlineArrowRight className="arrow-icon" />
              </a>
            </div>
          </div>
        </section>

        <footer className="landing-footer">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
                <FaLeaf className="logo-icon" />
                <span>CarbonPlay</span>
              </div>
              <p>Making carbon footprint reduction interactive and engaging for developers worldwide.</p>
              <div className="social-links">
                <a href="https://github.com/carbonplay" target="_blank" rel="noopener noreferrer">
                  <FaGithub />
                </a>
                <a href="https://twitter.com/carbonplay" target="_blank" rel="noopener noreferrer">
                  <FaTwitter />
                </a>
                <a href="https://linkedin.com/company/carbonplay" target="_blank" rel="noopener noreferrer">
                  <FaLinkedin />
                </a>
              </div>
            </div>
            <div className="footer-links">
              <div className="link-group">
                <h4>Product</h4>
                <a href="/features">Features</a>
                <a href="/pricing">Pricing</a>
                <a href="/about">About Us</a>
                <a href="/case-studies">Case Studies</a>
              </div>
              <div className="link-group">
                <h4>Developers</h4>
                <a href="/docs">Documentation</a>
                <a href="/api-reference">API Reference</a>
                <a href="/sdk">SDKs</a>
                <a href="/changelog">Changelog</a>
              </div>
              <div className="link-group">
                <h4>Resources</h4>
                <a href="/blog">Blog</a>
                <a href="/help">Help Center</a>
                <a href="/community">Community</a>
                <a href="/contact">Contact</a>
              </div>
              <div className="link-group">
                <h4>Legal</h4>
                <a href="/privacy">Privacy Policy</a>
                <a href="/terms">Terms of Service</a>
                <a href="/security">Security</a>
                <a href="/compliance">Compliance</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} CarbonPlay. All rights reserved.</p>
            <div className="footer-badges">
              <span className="badge">SOC 2 Type II</span>
              <span className="badge">ISO 27001</span>
              <span className="badge">GDPR Compliant</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default LandingPage;