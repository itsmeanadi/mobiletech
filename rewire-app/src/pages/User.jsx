import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EcoLogo from '../components/EcoLogo';

const CAT_NAME = {
  '90': 'Smartphones & Tablets',
  '70': 'Laptops & Computers',
  '35': 'Cables & Chargers',
  '30': 'Batteries & Power Banks',
  '20': 'Televisions & Monitors',
  '120': 'Circuit Boards & Components',
  '18': 'Keyboards, Mice & Peripherals',
  '15': 'Kitchen & Home Appliances',
  '45': 'Mixed E-Waste',
};

const SAMPLE_TXNS = [
  {
    item: 'Smartphones & Tablets (Sample)',
    date: 'Sample Entry',
    kg: '1.5 kg',
    pts: 135,
    isPending: false,
  },
  {
    item: 'Cables & Chargers (Sample)',
    date: 'Sample Entry',
    kg: '2.0 kg',
    pts: 'Pending',
    isPending: true,
  },
];

export default function User() {
  const navigate = useNavigate();
  const token = localStorage.getItem('rewireToken');

  const [form, setForm] = useState({ name: '', phone: '', area: '', date: '', cat: '', wt: '' });
  const [showRecyclers, setShowRecyclers] = useState(false);
  const [selectedRecycler, setSelectedRecycler] = useState('');
  const [statusMessage, setStatusMessage] = useState(null);

  const [balance, setBalance] = useState(token ? 0 : 135);
  const [pickups, setPickups] = useState(token ? 0 : 2);
  const [txns, setTxns] = useState(token ? [] : SAMPLE_TXNS);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!token) return;

    fetch('/api/user/profile', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Profile unavailable'))))
      .then((data) => {
        setBalance(data.points || 0);
        setForm((prev) => ({ ...prev, name: data.username || '' }));
      })
      .catch(() => {
        setStatusMessage({
          type: 'warn',
          text: 'Could not reach the backend profile API. Displaying static prototype preview.',
        });
      });

    fetch('/api/user/pickups', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Pickups unavailable'))))
      .then((data) => {
        if (!Array.isArray(data)) return;
        setPickups(data.length);
        const mappedTxns = data.map((d) => ({
          item: d.wasteType,
          date: new Date(d.createdAt).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
          kg: `${d.weight} kg`,
          pts: d.status === 'completed' ? d.estimatedPoints || d.weight * 10 : 'Pending',
          isPending: d.status !== 'completed',
        }));
        setTxns(mappedTxns);
      })
      .catch(() => {
        setTxns(SAMPLE_TXNS);
      });
  }, [token]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getReward = () => {
    const weight = parseFloat(form.wt);
    if (form.cat && weight > 0) {
      return Math.round(parseFloat(form.cat) * weight);
    }
    return 0;
  };

  const handleShowRecyclers = () => {
    if (!form.area) {
      setStatusMessage({ type: 'warn', text: 'Please select a locality in Indore first.' });
      return;
    }
    if (!form.cat) {
      setStatusMessage({ type: 'warn', text: 'Please select an e-waste category.' });
      return;
    }
    setStatusMessage(null);
    setShowRecyclers(true);
    setTimeout(() => {
      document.getElementById('recyclers-sec')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleRedeem = async (points, type) => {
    if (!points || points <= 0 || balance < points) {
      setStatusMessage({ type: 'warn', text: 'Insufficient prototype points for this sample redemption.' });
      return;
    }

    if (!token) {
      setStatusMessage({
        type: 'info',
        text: `Prototype Preview: ${points} points (${type}) redemption is simulated for demonstration only. Sign in with the backend server to record transactions.`,
      });
      return;
    }

    try {
      const res = await fetch('/api/user/redeem', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ pointsToRedeem: points }),
      });

      if (res.ok) {
        const data = await res.json();
        setBalance(data.remainingPoints);
        setStatusMessage({
          type: 'info',
          text: `Prototype redemption recorded (${points} points for ${type}). External payout integrations are disabled in prototype mode.`,
        });
      } else {
        setStatusMessage({ type: 'warn', text: 'Redemption request could not be completed.' });
      }
    } catch {
      setStatusMessage({ type: 'warn', text: 'Backend server unavailable. Cannot record redemption.' });
    }
  };

  const confirmPickup = async () => {
    const earned = getReward();
    if (!earned) {
      setStatusMessage({ type: 'warn', text: 'Please enter a category and weight above 0 kg.' });
      return;
    }
    if (!selectedRecycler) {
      setStatusMessage({ type: 'warn', text: 'Please select a sample recycling partner.' });
      return;
    }

    const wasteName = CAT_NAME[form.cat] || 'E-Waste';
    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    if (!token) {
      setPickups((prev) => prev + 1);
      setTxns([
        {
          item: `${wasteName} (Demo)`,
          date: dateStr,
          kg: `${form.wt} kg`,
          pts: 'Pending',
          isPending: true,
        },
        ...txns,
      ]);
      setStatusMessage({
        type: 'info',
        text: `Prototype Preview: Request for ${wasteName} (${form.wt} kg) with ${selectedRecycler} added to your local demo history. Connect the backend server to persist requests.`,
      });
      setTimeout(() => {
        document.querySelector('.txn-sec')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 200);
      return;
    }

    try {
      const res = await fetch('/api/user/request-pickup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          wasteType: wasteName,
          weight: Number(form.wt),
          area: form.area,
          estimatedPoints: earned,
        }),
      });

      if (res.ok) {
        setPickups((prev) => prev + 1);
        setTxns([
          {
            item: wasteName,
            date: dateStr,
            kg: `${form.wt} kg`,
            pts: 'Pending',
            isPending: true,
          },
          ...txns,
        ]);
        setStatusMessage({
          type: 'info',
          text: 'Pickup request saved. Present the generated QR preview code during collection verification.',
        });
        setTimeout(() => {
          document.querySelector('.wallet')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      } else {
        setStatusMessage({ type: 'warn', text: 'Failed to schedule pickup. Please try again.' });
      }
    } catch {
      setStatusMessage({ type: 'warn', text: 'Backend server error while submitting pickup request.' });
    }
  };

  return (
    <div className="page-top-pad">
      {!token && (
        <div className="demo-banner">
          <div>
            <strong>Static Prototype Preview:</strong> Exploring household valuation and pickup scheduling with
            sample Indore data. No real pickups or payments are processed.
          </div>
          <span className="demo-pill">Demo Mode</span>
        </div>
      )}

      <section className="u-hero">
        <div className="uh-l">
          <button type="button" className="back back-dk" onClick={() => navigate('/')}>
            ← Back to Home
          </button>
          <div className="lbl">For Students &amp; Households</div>
          <h1 className="sh sh-lg">Estimate &amp; schedule your e-waste pickup.</h1>
          <p className="sub" style={{ fontSize: '15px' }}>
            Select your Indore locality, choose an electronic waste category, and enter the estimated weight.
            Your indicative prototype value updates automatically as you fill out the form.
          </p>
        </div>
        <div className="uh-r">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80"
            alt="Household e-waste items sorted for collection"
          />
          <div className="uh-r-ov" />
        </div>
      </section>

      <section className="sched">
        <div className="lbl">Step 1 of 2</div>
        <h2 className="sh sh-md" style={{ marginBottom: '28px' }}>
          Identify your electronics &amp; check estimated value.
        </h2>
        <div className="sched-wrap">
          <div className="sched-form">
            <div className="f-row">
              <div className="f-g">
                <label htmlFor="pickup-name">Full Name</label>
                <input
                  id="pickup-name"
                  type="text"
                  name="name"
                  value={form.name}
                  placeholder="Your name"
                  onChange={handleChange}
                />
              </div>
              <div className="f-g">
                <label htmlFor="pickup-phone">Phone (Optional Demo)</label>
                <input
                  id="pickup-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  placeholder="+91 98XXX XXXXX"
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="f-row">
              <div className="f-g">
                <label htmlFor="pickup-area">Indore Locality (Prototype)</label>
                <select id="pickup-area" name="area" value={form.area} onChange={handleChange}>
                  <option value="">Select locality…</option>
                  <option>Vijay Nagar, Indore</option>
                  <option>Palasia, Indore</option>
                  <option>Bhawarkuan, Indore</option>
                  <option>Rajwada, Indore</option>
                  <option>Rau, Indore</option>
                  <option>Campus / Hostel Area, Indore</option>
                </select>
              </div>
              <div className="f-g">
                <label htmlFor="pickup-date">Preferred Date</label>
                <input id="pickup-date" type="date" name="date" value={form.date} onChange={handleChange} />
              </div>
            </div>
            <div className="f-row">
              <div className="f-g">
                <label htmlFor="pickup-cat">E-Waste Category</label>
                <select id="pickup-cat" name="cat" value={form.cat} onChange={handleChange}>
                  <option value="">Select category…</option>
                  <option value="90">Smartphones &amp; Tablets — ₹90/kg (Sample)</option>
                  <option value="70">Laptops &amp; Computers — ₹70/kg (Sample)</option>
                  <option value="35">Cables &amp; Chargers — ₹35/kg (Sample)</option>
                  <option value="30">Batteries &amp; Power Banks — ₹30/kg (Sample)</option>
                  <option value="20">Televisions &amp; Monitors — ₹20/kg (Sample)</option>
                  <option value="120">Circuit Boards — ₹120/kg (Sample)</option>
                  <option value="18">Keyboards &amp; Peripherals — ₹18/kg (Sample)</option>
                  <option value="15">Kitchen Appliances — ₹15/kg (Sample)</option>
                  <option value="45">Mixed E-Waste — ₹45/kg (Sample)</option>
                </select>
              </div>
              <div className="f-g">
                <label htmlFor="pickup-wt">Estimated Weight (kg)</label>
                <input
                  id="pickup-wt"
                  type="number"
                  name="wt"
                  value={form.wt}
                  placeholder="e.g. 2.5"
                  min="0.1"
                  step="0.1"
                  onChange={handleChange}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn btn-teal"
              style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
              onClick={handleShowRecyclers}
            >
              View Sample Recycling Partners →
            </button>

            {statusMessage && (
              <div className={`inline-notice ${statusMessage.type === 'warn' ? 'warn' : ''}`}>
                {statusMessage.text}
              </div>
            )}
          </div>

          <div className="preview-card">
            <div className="prev-title">Pickup &amp; Valuation Summary</div>
            <div className="prev-row">
              <div className="prev-lbl">Location</div>
              <div className="prev-val">{form.area || '—'}</div>
            </div>
            <div className="prev-row">
              <div className="prev-lbl">Category</div>
              <div className="prev-val">{form.cat ? CAT_NAME[form.cat] : '—'}</div>
            </div>
            <div className="prev-row">
              <div className="prev-lbl">Estimated Weight</div>
              <div className="prev-val">{form.wt ? `${form.wt} kg` : '—'}</div>
            </div>
            <div className="prev-row">
              <div className="prev-lbl">Sample Rate</div>
              <div className="prev-val">{form.cat ? `₹${form.cat}/kg` : '—'}</div>
            </div>
            <div
              className="prev-row"
              style={{ borderTop: '1px solid rgba(255,255,255,0.18)', paddingTop: '18px', marginTop: '4px' }}
            >
              <div className="prev-lbl" style={{ fontWeight: 700, color: '#FFFFFF' }}>
                Estimated Prototype Value
              </div>
              <div className="prev-reward">₹ {getReward() || '—'}</div>
            </div>
            <div className="prev-note">
              Values shown are illustrative estimates for this student prototype and are not guaranteed live
              payouts.
            </div>
          </div>
        </div>
      </section>

      {showRecyclers && (
        <section className="r-list" id="recyclers-sec">
          <div className="lbl">Step 2 of 2 · Sample Partner Directory (Demo)</div>
          <h2 className="sh sh-md">Choose an illustrative recycling partner.</h2>
          <p className="sub" style={{ fontSize: '14px', marginTop: '8px' }}>
            These sample partner cards demonstrate how users can compare collection options in Indore.
          </p>
          <div className="r-grid">
            <div
              className={`r-card ${selectedRecycler === 'Malwa Eco Collection (Demo)' ? 'sel' : ''}`}
              onClick={() => setSelectedRecycler('Malwa Eco Collection (Demo)')}
            >
              <div className="r-top">
                <div className="r-name">Malwa Eco Collection</div>
                <div className="r-b">Sample Partner</div>
              </div>
              <div className="r-meta">
                <span>Vijay Nagar Zone (Demo)</span>
                <span>Scheduled Slots</span>
              </div>
              <div className="r-rates">
                <div className="r-rr"><span className="r-rl">Smartphones</span><span className="r-rv">₹ 80/kg</span></div>
                <div className="r-rr"><span className="r-rl">Cables</span><span className="r-rv">₹ 30/kg</span></div>
                <div className="r-rr"><span className="r-rl">Batteries</span><span className="r-rv">₹ 25/kg</span></div>
              </div>
            </div>

            <div
              className={`r-card ${selectedRecycler === 'Indore Circular Hub (Demo)' ? 'sel' : ''}`}
              onClick={() => setSelectedRecycler('Indore Circular Hub (Demo)')}
            >
              <div className="r-top">
                <div className="r-name">Indore Circular Hub</div>
                <div className="r-b">Sample Partner</div>
              </div>
              <div className="r-meta">
                <span>Palasia Zone (Demo)</span>
                <span>Campus Drives</span>
              </div>
              <div className="r-rates">
                <div className="r-rr"><span className="r-rl">Smartphones</span><span className="r-rv">₹ 75/kg</span></div>
                <div className="r-rr"><span className="r-rl">Cables</span><span className="r-rv">₹ 28/kg</span></div>
                <div className="r-rr"><span className="r-rl">Batteries</span><span className="r-rv">₹ 22/kg</span></div>
              </div>
            </div>

            <div
              className={`r-card ${selectedRecycler === 'Narmada Green Recovery (Demo)' ? 'sel' : ''}`}
              onClick={() => setSelectedRecycler('Narmada Green Recovery (Demo)')}
            >
              <div className="r-top">
                <div className="r-name">Narmada Green Recovery</div>
                <div className="r-b">Sample Partner</div>
              </div>
              <div className="r-meta">
                <span>Bhawarkuan Zone (Demo)</span>
                <span>All Categories</span>
              </div>
              <div className="r-rates">
                <div className="r-rr"><span className="r-rl">Smartphones</span><span className="r-rv">₹ 90/kg</span></div>
                <div className="r-rr"><span className="r-rl">Cables</span><span className="r-rv">₹ 35/kg</span></div>
                <div className="r-rr"><span className="r-rl">Batteries</span><span className="r-rv">₹ 30/kg</span></div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '28px', display: 'flex', gap: '14px', alignItems: 'center' }}>
            <button type="button" className="btn btn-teal" onClick={confirmPickup}>
              {selectedRecycler ? `Submit Request with ${selectedRecycler} →` : 'Select a sample partner above'}
            </button>
          </div>
        </section>
      )}

      <section className="wallet">
        <div className="lbl">Prototype Wallet (Sample Data)</div>
        <div className="wcard">
          <div className="w-lbl">Illustrative Points Balance</div>
          <div className="w-bal">₹ {balance.toLocaleString('en-IN')}</div>
          <div className="w-eq">
            {balance} EcoCircuit Points · Across {pickups} recorded {pickups === 1 ? 'request' : 'requests'}
          </div>
          <div className="w-btns">
            <button
              type="button"
              className="w-btn"
              style={{ background: '#FFFFFF', color: '#183E2C' }}
              onClick={() => handleRedeem(500, 'UPI Transfer (Demo)')}
            >
              Simulate ₹500 Redemption
            </button>
            <button
              type="button"
              className="w-btn"
              style={{
                background: 'rgba(255,255,255,0.14)',
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.28)',
              }}
              onClick={() => handleRedeem(100, 'Voucher (Demo)')}
            >
              Simulate ₹100 Voucher
            </button>
          </div>
        </div>

        <div className="lbl" style={{ marginBottom: '14px' }}>
          Illustrative Redemption Options (Prototype Only)
        </div>
        <div className="redeem-grid">
          <div className="rd" onClick={() => handleRedeem(200, 'Food Voucher (Demo)')}>
            <div className="rd-icon">FD</div>
            <h4>Food Voucher</h4>
            <p>Sample ₹200 option</p>
          </div>
          <div className="rd" onClick={() => handleRedeem(500, 'Campus Store Credit (Demo)')}>
            <div className="rd-icon">CS</div>
            <h4>Store Credit</h4>
            <p>Sample ₹500 option</p>
          </div>
          <div className="rd" onClick={() => handleRedeem(1000, 'Eco Kit Voucher (Demo)')}>
            <div className="rd-icon">EK</div>
            <h4>Eco Voucher</h4>
            <p>Sample ₹1000 option</p>
          </div>
          <div className="rd" onClick={() => handleRedeem(balance > 0 ? balance : 0, 'Prototype Payout')}>
            <div className="rd-icon">PT</div>
            <h4>Prototype Balance</h4>
            <p>Simulated transfer</p>
          </div>
        </div>
      </section>

      <section className="txn-sec">
        <div className="lbl">Collection History</div>
        <h2 className="sh sh-md">Pickup Requests {!token && '(Sample Data)'}</h2>
        <div className="txn-tbl">
          <div className="txn-r txn-h">
            <div>Category</div>
            <div>Date</div>
            <div>Weight</div>
            <div>Status / Estimate</div>
          </div>
          {txns.length === 0 ? (
            <div className="txn-r">
              <div className="t-item">No pickup requests yet</div>
              <div className="t-date">—</div>
              <div className="t-kg">—</div>
              <div className="t-pts pending">Submit the form above to add a request</div>
            </div>
          ) : (
            txns.map((t, idx) => (
              <div className="txn-r" key={idx}>
                <div className="t-item">{t.item}</div>
                <div className="t-date">{t.date}</div>
                <div className="t-kg">{t.kg}</div>
                <div className={`t-pts ${t.isPending ? 'pending' : ''}`}>
                  {t.isPending ? 'Pending Verification' : `+₹ ${t.pts.toLocaleString('en-IN')}`}
                </div>
                {t.isPending && (
                  <div className="qr-cont">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=ecocircuit_pickup_${idx}`}
                      alt="Sample pickup verification QR code"
                    />
                    <span>Sample Pickup QR</span>
                  </div>
                )}
              </div>
            ))
          )}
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
            <a onClick={() => navigate('/recycler')}>Partner Dashboard</a>
          </div>
          <div className="fc">
            <h5>Workflow</h5>
            <a onClick={() => document.querySelector('.sched')?.scrollIntoView({ behavior: 'smooth' })}>
              Valuation Form
            </a>
            <a onClick={() => document.querySelector('.wallet')?.scrollIntoView({ behavior: 'smooth' })}>
              Prototype Wallet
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
