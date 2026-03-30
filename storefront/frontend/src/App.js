import React, { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('pk_test_your_public_key_here');

const fetchJson = async (url, set, token = null) => {
  try {
    const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
    const response = await fetch(url, { headers });
    const data = await response.json();
    set(data);
  } catch (error) {
    console.error('API fetch error', url, error);
  }
};

function App() {
  const [developers, setDevelopers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      fetchJson('/api/developers/', setDevelopers, token);
      fetchJson('/api/requests/', setRequests, token);
    }
  }, [token]);

  const handleLogin = async () => {
    const response = await fetch('/api/token/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'strongPassword123' }),
    });
    const data = await response.json();
    setToken(data.access);
    localStorage.setItem('token', data.access);
  };

  const handlePayment = async (request) => {
    const stripe = await stripePromise;
    const response = await fetch('/payments/create-session/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project_name: request.project_description, amount: request.budget }),
    });
    const session = await response.json();
    await stripe.redirectToCheckout({ sessionId: session.id });
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <h1>PrimeDevelopers</h1>
          <p>Your Gateway to Elite Talent at Our Premier DC Delivery Center</p>
        </div>
        {!token && <button onClick={handleLogin} className="btn">Login</button>}
      </header>
      <main className="app-main container">
        <section className="hero-card">
          <h2>Unlock World-Class Developers Instantly</h2>
          <p>At PrimeDevelopers, we connect visionary clients with top-tier developers from our cutting-edge DC delivery center. Experience seamless collaboration, rapid deployment, and unparalleled expertise that drives your projects to success. Join thousands of satisfied clients who trust us for reliable, high-quality talent delivery.</p>
          <ul>
            <li><strong>Elite Talent Pool:</strong> Access vetted developers with proven track records in the latest technologies.</li>
            <li><strong>Lightning-Fast Matching:</strong> Our AI-driven system pairs you with the perfect developer in minutes, not weeks.</li>
            <li><strong>Secure & Scalable:</strong> Built on robust infrastructure at our state-of-the-art DC delivery center for maximum reliability.</li>
            <li><strong>Transparent Pricing:</strong> No hidden fees – clear budgets and milestone-based payments ensure fair deals.</li>
            <li><strong>Global Reach:</strong> Developers from around the world, delivered locally through our advanced network.</li>
          </ul>
        </section>
        <section className="partners">
          <h3>Trusted by Industry Leaders</h3>
          <div className="partner-grid">
            <div className="partner">Google</div>
            <div className="partner">Microsoft</div>
            <div className="partner">GitHub</div>
            <div className="partner">Stack Overflow</div>
            <div className="partner">AWS</div>
            <div className="partner">Meta</div>
          </div>
        </section>
        <section className="grid-box">
          <article className="list-card">
            <h3>Elite Developers ({developers.length})</h3>
            <p>Discover our curated selection of world-class developers ready to elevate your projects.</p>
            <div className="list-items">
              {developers?.length ? developers.map((dev) => (
                <div key={dev.id} className="item">
                  <strong>{dev.name}</strong>
                  <span>{dev.email}</span>
                  <p>{dev.skills}</p>
                  <span className={dev.availability ? 'status available' : 'status unavailable'}>{dev.availability ? 'Available Now' : 'Currently Engaged'}</span>
                </div>
              )) : <p>Our talent pool is expanding – check back soon for exclusive developer profiles!</p>}
            </div>
          </article>

          <article className="list-card">
            <h3>Client Opportunities ({requests.length})</h3>
            <p>Explore exciting projects waiting for your expertise. Secure payments and guaranteed delivery.</p>
            <div className="list-items">
              {requests?.length ? requests.map((req) => (
                <div key={req.id} className="item">
                  <strong>{req.client_name}</strong>
                  <span>${req.budget} – Premium Opportunity</span>
                  <p>{req.project_description}</p>
                  <span className="metadata">Assigned: {req.developer_name || 'Open for Bidding'}</span>
                  <button onClick={() => handlePayment(req)} className="btn">Secure This Project</button>
                </div>
              )) : <p>No active requests – but great opportunities are coming soon!</p>}
            </div>
          </article>
        </section>
      </main>
      <footer className="app-footer">
        <p>PrimeDevelopers | Premier DC Delivery Center | Empowering Innovation Worldwide</p>
      </footer>
    </div>
  );
}

export default App;