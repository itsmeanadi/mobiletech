import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EcoLogo from '../components/EcoLogo';

const SAMPLE_REQUESTS = [
  {
    id: 'demo101',
    user: 'Sample Student User',
    location: 'Bhawarkuan, Indore',
    items: 'Laptops & Computers',
    kg: 3.2,
    type: 's-n',
    status: 'pending',
  },
  {
    id: 'demo102',
    user: 'Sample Household',
    location: 'Vijay Nagar, Indore',
    items: 'Cables & Chargers',
    kg: 1.8,
    type: 's-n',
    status: 'pending',
  },
  {
    id: 'demo103',
    user: 'Sample Individual',
    location: 'Palasia, Indore',
    items: 'Smartphones & Tablets',
    kg: 1.1,
    type: 's-n',
    status: 'pending',
  },
];

export default function Recycler() {
  const navigate = useNavigate();
  const token = localStorage.getItem('rewireToken');

  const [activeTab, setActiveTab] = useState('reqs');
  const [requests, setRequests] = useState(token ? [] : SAMPLE_REQUESTS);
  const [pending, setPending] = useState(token ? 0 : SAMPLE_REQUESTS.length);
  const [totalKg, setTotalKg] = useState(
    token ? 0 : SAMPLE_REQUESTS.reduce((acc, item) => acc + item.kg, 0)
  );
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!token) return;

    fetch('/api/recycler/pending', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Partner endpoint unavailable'))))
      .then((data) => {
        if (!Array.isArray(data)) return;
        const mappedRequests = data.map((d) => ({
          id: d._id,
          user: d.userId?.username || 'Registered User',
          location: d.area || 'Indore',
          items: d.wasteType,
          kg: d.weight,
          type: 's-n',
          status: d.status,
        }));
        setRequests(mappedRequests);
        setPending(mappedRequests.length);
        setTotalKg(mappedRequests.reduce((acc, curr) => acc + curr.kg, 0));
      })
      .catch(() => {
        setRequests(SAMPLE_REQUESTS);
        setPending(SAMPLE_REQUESTS.length);
        setTotalKg(SAMPLE_REQUESTS.reduce((acc, item) => acc + item.kg, 0));
        setNotice({
          type: 'warn',
          text: 'Could not load live partner queue (requires a recycler account and running backend). Showing sample data.',
        });
      });
  }, [token]);

  const handleAccept = async (id, kg) => {
    if (!token) {
      setRequests((prev) => prev.filter((r) => r.id !== id));
      setPending((prev) => Math.max(0, prev - 1));
      setTotalKg((prev) => Number((prev + kg).toFixed(1)));
      setNotice({
        type: 'info',
        text: 'Prototype Preview: Request marked complete locally in demo state. Connect the backend server with a recycler account to update database records.',
      });
      return;
    }

    try {
      const res = await fetch(`/api/recycler/pickup/${id}/complete`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setRequests((prev) => prev.filter((r) => r.id !== id));
        setPending((prev) => Math.max(0, prev - 1));
        setTotalKg((prev) => Number((prev + kg).toFixed(1)));
        setNotice({
          type: 'info',
          text: "Pickup marked complete. Estimated points have been credited to the user's account.",
        });
      } else {
        setNotice({ type: 'warn', text: 'Failed to update pickup status (recycler role required).' });
      }
    } catch {
      setNotice({ type: 'warn', text: 'Backend server unavailable.' });
    }
  };

  const handleSkip = (id) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    setPending((prev) => Math.max(0, prev - 1));
  };

  return (
    <div className="page-top-pad">
      {!token && (
        <div className="demo-banner">
          <div>
            <strong>Static Prototype Preview:</strong> Displaying sample Indore pickup requests and
            illustrative partner dashboard metrics.
          </div>
          <span className="demo-pill">Sample Data</span>
        </div>
      )}

      <section className="rec-hero">
        <div className="rh-l">
          <button type="button" className="back back-lt" onClick={() => navigate('/')}>
            ← Back to Home
          </button>
          <div className="lbl lbl-w">For Recycling Partners</div>
          <h1 className="sh sh-lg sh-w">Organized e-waste collection workflow.</h1>
          <p className="sub" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.82)' }}>
            EcoCircuit explores how digital tools can help recycling partners view pre-categorized e-waste
            requests, review estimated weights, and coordinate collection workflows across Indore.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => document.getElementById('partner-dash')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Demo Dashboard
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => document.getElementById('partner-plans')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Illustrative Partner Tiers
            </button>
          </div>
        </div>
        <div className="rh-r">
          <img
            src="https://t3.ftcdn.net/jpg/05/00/96/84/360_F_500968458_OGyQ9bVX0iG18R74csP1JBAvtxxaGYgs.jpg"
            alt="Electronic recycling sorting workflow"
          />
          <div className="rh-r-ov" />
        </div>
      </section>

      <section className="dash" id="partner-dash">
        <div className="dash-head">
          <div>
            <div className="lbl">Partner Dashboard (Sample Demo)</div>
            <h2 className="sh sh-md" style={{ marginBottom: '4px' }}>
              Indore Partner Workspace
            </h2>
            <p className="sub" style={{ fontSize: '14px' }}>
              Prototype metrics shown for academic demonstration — not live operational figures.
            </p>
          </div>
          <span className="demo-pill">Sample Demo Data</span>
        </div>

        <div className="kpis">
          <div className="kpi">
            <div className="kpi-lbl">Sample Weight Queue</div>
            <div className="kpi-val">{totalKg.toLocaleString('en-IN')} kg</div>
            <div className="kpi-ch">Illustrative total</div>
          </div>
          <div className="kpi">
            <div className="kpi-lbl">Pending Requests</div>
            <div className="kpi-val">{pending}</div>
            <div className="kpi-ch">Current queue</div>
          </div>
          <div className="kpi">
            <div className="kpi-lbl">Sample Completed</div>
            <div className="kpi-val">12</div>
            <div className="kpi-ch">Demo baseline</div>
          </div>
          <div className="kpi">
            <div className="kpi-lbl">Active Locality</div>
            <div className="kpi-val">Indore</div>
            <div className="kpi-ch">Prototype scope</div>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Partner dashboard sections">
          <button
            type="button"
            className={`tab ${activeTab === 'reqs' ? 'act' : ''}`}
            onClick={() => setActiveTab('reqs')}
          >
            Incoming Requests
          </button>
          <button
            type="button"
            className={`tab ${activeTab === 'agents' ? 'act' : ''}`}
            onClick={() => setActiveTab('agents')}
          >
            Collection Workflow
          </button>
          <button
            type="button"
            className={`tab ${activeTab === 'analytics' ? 'act' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            Sample Summary
          </button>
        </div>

        {notice && (
          <div className={`inline-notice ${notice.type === 'warn' ? 'warn' : ''}`}>{notice.text}</div>
        )}
      </section>

      {activeTab === 'reqs' && (
        <section className="reqs">
          <h2 className="sh sh-md" style={{ marginBottom: '12px' }}>
            Incoming Pickup Requests {!token && '(Sample Data)'}
          </h2>
          {requests.length === 0 ? (
            <div className="inline-notice">No pending requests remaining in the current view.</div>
          ) : (
            <div className="req-grid">
              {requests.map((req) => (
                <div className="req" key={req.id}>
                  <div className="req-top">
                    <div className="req-id">#{req.id.slice(-6).toUpperCase()}</div>
                    <div className={`req-st ${req.type}`}>{req.user}</div>
                  </div>
                  <div className="req-loc">{req.location}</div>
                  <div className="req-items">{req.items}</div>
                  <div className="req-foot">
                    <div className="req-kg">~{req.kg} kg</div>
                    <div className="req-acts">
                      <button type="button" className="r-skip" onClick={() => handleSkip(req.id)}>
                        Skip
                      </button>
                      <button type="button" className="r-acc" onClick={() => handleAccept(req.id, req.kg)}>
                        Complete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === 'agents' && (
        <section className="reqs">
          <div className="inline-notice">
            <strong>Collection Workflow (Prototype):</strong> In a full deployment, partners would assign
            verified collection staff to scheduled Indore localities and scan user pickup QR codes upon
            handover.
          </div>
        </section>
      )}

      {activeTab === 'analytics' && (
        <section className="reqs">
          <div className="inline-notice">
            <strong>Sample Summary (Prototype):</strong> Category-level weight summaries and monthly recovery
            logs are represented here as conceptual reporting tools for academic demonstration.
          </div>
        </section>
      )}

      <section className="plans" id="partner-plans">
        <div className="plan-img">
          <img
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=700&q=80"
            alt="Conceptual partner planning and coordination"
          />
        </div>
        <div>
          <div className="lbl">Illustrative Partner Tiers (Prototype)</div>
          <h2 className="sh sh-md">Conceptual partner plans.</h2>
          <p className="sub" style={{ fontSize: '14px', marginTop: '10px' }}>
            These sample tiers demonstrate how a recycling partner model could scale. Paid plans route to a
            Stripe sandbox test screen when the backend payment endpoint is active.
          </p>
          <div className="plan-cards">
            <div className="pcard" onClick={() => navigate('/checkout?plan=Starter')}>
              <div>
                <div className="p-name">Starter (Demo)</div>
                <div className="p-desc">Basic prototype listing · Small-scale demo queue</div>
              </div>
              <div className="p-price">Free</div>
            </div>
            <div className="pcard feat" onClick={() => navigate('/checkout?plan=Pro')}>
              <div>
                <div className="p-name">Pro (Test Tier)</div>
                <div className="p-desc">Extended sample capacity · Workflow summary</div>
              </div>
              <div className="p-price">
                ₹2,999 <span>/mo (Demo)</span>
              </div>
            </div>
            <div className="pcard" onClick={() => navigate('/checkout?plan=Enterprise')}>
              <div>
                <div className="p-name">Campus / Institutional (Test Tier)</div>
                <div className="p-desc">Multi-zone coordination concept · Sample reporting</div>
              </div>
              <div className="p-price">
                ₹15,000 <span>/mo (Demo)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="market">
        <div className="lbl lbl-w">Sustainability Context</div>
        <h2 className="sh sh-lg sh-w">Why structured e-waste collection matters.</h2>
        <div className="imp-grid" style={{ marginTop: '40px' }}>
          <div className="ic fade">
            <div className="ic-num">Structured Sourcing</div>
            <h4>Clearer handoff from homes to recyclers</h4>
            <p>
              Organizing electronics by category before collection reduces sorting friction and helps keep
              devices out of mixed municipal waste.
            </p>
          </div>
          <div className="ic fade d1">
            <div className="ic-num">Material Recovery</div>
            <h4>Preserving reusable metals and parts</h4>
            <p>
              Circuit boards, cables, and batteries contain materials that can be safely recovered when
              routed to proper processing channels.
            </p>
          </div>
          <div className="ic fade d2">
            <div className="ic-num">Community Awareness</div>
            <h4>Building better disposal habits</h4>
            <p>
              Digital transparency helps students and households understand what qualifies as e-waste and
              how responsible disposal works.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <div className="ft">
          <div className="fb">
            <EcoLogo size={32} dark />
            <p>
              EcoCircuit is a student-led sustainability project exploring digital solutions for responsible
              electronic waste management.
            </p>
            <p className="fb-tag">Better Technology. Less Waste. Greener Future.</p>
          </div>
          <div className="fc">
            <h5>Navigation</h5>
            <a onClick={() => navigate('/')}>Home</a>
            <a onClick={() => navigate('/user')}>Household Portal</a>
          </div>
          <div className="fc">
            <h5>Partner Tools</h5>
            <a onClick={() => document.getElementById('partner-dash')?.scrollIntoView({ behavior: 'smooth' })}>
              Demo Dashboard
            </a>
            <a onClick={() => document.getElementById('partner-plans')?.scrollIntoView({ behavior: 'smooth' })}>
              Sample Tiers
            </a>
          </div>
          <div className="fc">
            <h5>Project Scope</h5>
            <p>Indore, Madhya Pradesh, India</p>
            <p>Academic Prototype</p>
          </div>
        </div>
        <div className="fb-bot">
          <p>© 2026 EcoCircuit · Student-Led Environmental Sustainability Prototype</p>
          <p>Developed on top of ReWire (AsifQamar/rewire-app)</p>
        </div>
      </footer>
    </div>
  );
}
