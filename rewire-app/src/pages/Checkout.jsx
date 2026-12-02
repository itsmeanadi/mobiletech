import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(
  'pk_test_51TU92FAQ1kEgk6MPplsFyP6dyjZ3zRDDdrbFpF6U4KlhIPxmanytf755yHLkBbpSgjXrhaqbMQLPT2nGcHqfMiMQ001HfjMpq3'
);

const CheckoutForm = ({ amount, planName }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setMessage(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/recycler?payment=success`,
      },
      redirect: 'if_required',
    });

    if (error) {
      setMessage(error.message);
      setIsError(true);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      setMessage('Test payment succeeded in Stripe sandbox mode.');
      setIsError(false);
      setTimeout(() => navigate('/recycler'), 2500);
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-card">
      <div className="demo-pill" style={{ marginBottom: '12px' }}>
        Stripe Test Mode Only
      </div>
      <h2 className="checkout-title">Prototype Checkout</h2>
      <p className="checkout-sub">Illustrative partner tier preview: {planName}</p>

      <div className="checkout-summary">
        <div className="cs-row">
          <span>Selected Tier</span>
          <span>{planName}</span>
        </div>
        <div className="cs-row">
          <span>Billing Cycle</span>
          <span>Monthly (Demo)</span>
        </div>
        <div className="cs-row">
          <span>Test Amount</span>
          <span>₹{amount.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="stripe-element-container">
        <PaymentElement />
      </div>

      <button disabled={isProcessing || !stripe || !elements} className="btn btn-teal checkout-btn">
        {isProcessing ? 'Processing...' : `Test Pay ₹${amount.toLocaleString('en-IN')}`}
      </button>

      <div style={{ marginTop: '14px', fontSize: '12px', color: 'var(--text-secondary)', textAlign: 'center' }}>
        Sandbox test card only: 4242 4242 4242 4242. No real financial transaction is performed.
      </div>

      {message && (
        <div className={`checkout-msg ${isError ? 'msg-error' : 'msg-success'}`}>{message}</div>
      )}
    </form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState('');
  const [apiError, setApiError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const plan = queryParams.get('plan') || 'Pro';
  const amount = plan === 'Enterprise' ? 15000 : plan === 'Starter' ? 0 : 2999;
  const token = localStorage.getItem('rewireToken');

  const staticReason =
    amount === 0
      ? 'Starter is a free illustrative prototype tier and does not require Stripe checkout.'
      : !token
        ? 'Stripe sandbox checkout requires signing in with a running backend server configured with a Stripe test secret key.'
        : '';

  useEffect(() => {
    if (amount === 0 || !token) return;

    fetch('/api/payment/create-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ amountInRupees: amount }),
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Intent error'))))
      .then((data) => {
        if (data.clientSecret) setClientSecret(data.clientSecret);
        else setApiError('Stripe test client secret was not returned by the backend.');
      })
      .catch(() => {
        setApiError(
          'Payment backend is not connected in static preview mode. Start rewire-backend with STRIPE_SECRET_KEY to test Stripe sandbox checkout.'
        );
      });
  }, [amount, token]);

  const offlineReason = staticReason || apiError;

  return (
    <div className="checkout-page">
      {clientSecret ? (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm amount={amount} planName={plan} />
        </Elements>
      ) : (
        <div className="checkout-card" style={{ textAlign: 'center' }}>
          <div className="demo-pill" style={{ marginBottom: '14px' }}>
            Stripe Sandbox Preview
          </div>
          <h2 className="checkout-title">{plan} Tier Preview</h2>
          <p className="sub" style={{ fontSize: '14px', marginTop: '10px', marginBottom: '22px' }}>
            {offlineReason || 'Initialising Stripe test session...'}
          </p>
          <button type="button" className="btn btn-teal" onClick={() => navigate('/recycler')}>
            ← Return to Partner Portal
          </button>
        </div>
      )}
    </div>
  );
}
