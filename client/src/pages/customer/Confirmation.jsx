
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Printer } from 'lucide-react';

export default function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.order;

  if (!order) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2>No order information found.</h2>
        <button onClick={() => navigate('/upload')}>
          Start Again
        </button>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ textAlign: 'center' }}>
      <CheckCircle size={60} color="green" />

      <h1>Order Placed Successfully!</h1>

      <p>Your print order has been submitted successfully.</p>

      <h2>Your Order Token</h2>

      <h1 style={{ color: '#7c3aed' }}>
        {order.orderToken}
      </h1>

      <p>Please save this token to track your order.</p>

      <hr />

      <h2>Order Details</h2>

      <p><strong>Name:</strong> {order.customerName}</p>
      <p><strong>Mobile:</strong> {order.mobile}</p>
      <p><strong>Status:</strong> {order.status}</p>
      <p><strong>Total Documents:</strong> {order.documents.length}</p>

      <h3>Uploaded Documents</h3>

      {order.documents.map((doc, index) => (
        <div key={index} className="document-card">
          <p>{doc.fileName}</p>
          <p>Copies: {doc.settings.copies}</p>
          <p>Paper Size: {doc.settings.paperSize}</p>
        </div>
      ))}

      <p>
        <Printer size={18} style={{ verticalAlign: 'middle' }} />
        {' '}Visit the shop to collect your prints when they are ready.
      </p>

      <button onClick={() => navigate('/')}>
        Back to Home
      </button>
    </div>
  );
}
