
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  RefreshCw,
  FileText,
  User,
  Phone,
  Clock,
  Download,
  Printer,
  CheckCircle2,
  AlertCircle,
  Package,
  CalendarDays,
  Loader2,
  LogOut
} from 'lucide-react';

import API from '../../services/api';
import supabase from '../../lib/supabase';
import './Dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [updatingOrder, setUpdatingOrder] = useState('');
  const [downloadingDocument, setDownloadingDocument] = useState('');

  // LOGOUT
  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      navigate('/admin-login', { replace: true });
    } catch (err) {
      console.error('Logout error:', err);
      alert('Unable to logout. Please try again.');
    }
  };

  // FETCH ORDERS
  const fetchOrders = async (manual = false) => {
    try {
      if (manual) setRefreshing(true);

      setError('');

      const response = await API.get('/orders');

      setOrders(response.data.orders || []);
    } catch (err) {
      console.error('Error fetching orders:', err);

      setError(
        'Unable to load orders. Please check your backend server.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // UPDATE ORDER STATUS
  const updateOrderStatus = async (orderToken, newStatus) => {
    try {
      setUpdatingOrder(orderToken);

      await API.patch(`/orders/${orderToken}/status`, {
        status: newStatus
      });

      await fetchOrders();
    } catch (err) {
      console.error('Status update error:', err);

      alert(
        err.response?.data?.message ||
        'Unable to update order status.'
      );
    } finally {
      setUpdatingOrder('');
    }
  };

  // DOWNLOAD PDF
  const downloadPDF = async (orderToken, index, fileName) => {
    const key = `${orderToken}-${index}`;

    try {
      setDownloadingDocument(key);

      const response = await API.get(
        `/orders/${orderToken}/documents/${index}/download`
      );

      const link = document.createElement('a');

      link.href = response.data.downloadUrl;
      link.download = fileName || 'document.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      document.body.appendChild(link);

      link.click();
      link.remove();
    } catch (err) {
      console.error('PDF download error:', err);

      alert(
        err.response?.data?.message ||
        'Unable to download PDF.'
      );
    } finally {
      setDownloadingDocument('');
    }
  };

  // LOAD ORDERS WHEN DASHBOARD OPENS
  useEffect(() => {
    fetchOrders();
  }, []);

  // ORDER STATISTICS
  const pendingCount = orders.filter(
    order => order.status === 'Pending'
  ).length;

  const processingCount = orders.filter(
    order => order.status === 'Processing'
  ).length;

  const completedCount = orders.filter(
    order => order.status === 'Completed'
  ).length;

  // STATUS CSS CLASS
  const getStatusClass = (status) => {
    const classes = {
      Pending: 'pending',
      Processing: 'processing',
      'Ready for Collection': 'ready',
      Completed: 'completed',
      Cancelled: 'cancelled'
    };

    return classes[status] || 'pending';
  };

  return (
    <div className="admin-dashboard">

      {/* HEADER */}
      <header className="admin-header">

        <div className="admin-header-left">

          <div className="admin-logo">
            <Printer size={25} />
          </div>

          <div>
            <h1>EasyPrint Admin</h1>
            <p>Print order management</p>
          </div>

        </div>

        {/* HEADER BUTTONS */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >

          <button
            className="admin-refresh-btn"
            onClick={() => fetchOrders(true)}
            disabled={refreshing}
          >
            <RefreshCw
              size={17}
              className={refreshing ? 'spinning' : ''}
            />

            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '11px 16px',
              border: '1px solid #fecaca',
              borderRadius: '10px',
              background: '#fff1f2',
              color: '#be123c',
              fontWeight: 600,
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>

      </header>

      <main className="admin-main">

        {/* WELCOME */}
        <section className="admin-welcome">

          <div>
            <span className="admin-eyebrow">
              OVERVIEW
            </span>

            <h2>Order Dashboard</h2>

            <p>
              Track and manage all customer print orders.
            </p>
          </div>

          <div className="admin-date">
            <CalendarDays size={17} />

            {new Date().toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}
          </div>

        </section>

        {/* STATISTICS */}
        <section className="admin-stats">

          <div className="admin-stat-card">
            <div className="admin-stat-icon blue">
              <FileText size={22} />
            </div>

            <div>
              <span>Total Orders</span>
              <h3>{orders.length}</h3>
              <small>All received orders</small>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon orange">
              <Clock size={22} />
            </div>

            <div>
              <span>Pending</span>
              <h3>{pendingCount}</h3>
              <small>Awaiting processing</small>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon purple">
              <Package size={22} />
            </div>

            <div>
              <span>Processing</span>
              <h3>{processingCount}</h3>
              <small>Currently in progress</small>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon green">
              <CheckCircle2 size={22} />
            </div>

            <div>
              <span>Completed</span>
              <h3>{completedCount}</h3>
              <small>Successfully completed</small>
            </div>
          </div>

        </section>

        {/* ORDERS */}
        <section className="admin-orders-section">

          <div className="admin-section-heading">

            <div>
              <h2>Customer Orders</h2>

              <p>
                Manage customer documents and print requests.
              </p>
            </div>

            <span className="admin-order-count">
              {orders.length} Orders
            </span>

          </div>

          {/* LOADING */}
          {loading && (
            <div className="admin-message">
              <Loader2
                className="spinning"
                size={25}
              />

              <p>Loading customer orders...</p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="admin-message admin-error">

              <AlertCircle size={25} />

              <p>{error}</p>

              <button onClick={() => fetchOrders(true)}>
                Try Again
              </button>

            </div>
          )}

          {/* EMPTY ORDERS */}
          {!loading && !error && orders.length === 0 && (
            <div className="admin-message">

              <FileText size={35} />

              <h3>No orders yet</h3>

              <p>
                New customer orders will appear here.
              </p>

            </div>
          )}

          {/* ORDER LIST */}
          {!loading && !error && orders.map((order) => {

            const documents = Array.isArray(order.documents)
              ? order.documents
              : [];

            return (

              <article
                className="admin-order-card"
                key={order.orderToken}
              >

                {/* ORDER TOP */}
                <div className="admin-order-top">

                  <div className="admin-order-identity">

                    <div className="admin-order-icon">
                      <FileText size={21} />
                    </div>

                    <div>
                      <span className="admin-order-label">
                        ORDER ID
                      </span>

                      <h3>{order.orderToken}</h3>
                    </div>

                  </div>

                  <div className="admin-order-status-area">

                    <span
                      className={`admin-status-badge ${getStatusClass(order.status)}`}
                    >
                      {order.status}
                    </span>

                    <select
                      className="admin-status-select"
                      value={order.status}
                      disabled={
                        updatingOrder === order.orderToken
                      }
                      onChange={(e) =>
                        updateOrderStatus(
                          order.orderToken,
                          e.target.value
                        )
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Ready for Collection">
                        Ready for Collection
                      </option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                  </div>

                </div>

                {/* CUSTOMER DETAILS */}
                <div className="admin-customer-info">

                  <div className="admin-info-item">

                    <div className="admin-info-icon">
                      <User size={17} />
                    </div>

                    <div>
                      <span>Customer Name</span>
                      <strong>{order.customerName}</strong>
                    </div>

                  </div>

                  <div className="admin-info-item">

                    <div className="admin-info-icon">
                      <Phone size={17} />
                    </div>

                    <div>
                      <span>Mobile Number</span>
                      <strong>{order.mobile}</strong>
                    </div>

                  </div>

                  <div className="admin-info-item">

                    <div className="admin-info-icon">
                      <CalendarDays size={17} />
                    </div>

                    <div>
                      <span>Order Date</span>

                      <strong>
                        {new Date(order.createdAt).toLocaleString('en-IN')}
                      </strong>
                    </div>

                  </div>

                </div>

                {/* DOCUMENTS */}
                <div className="admin-documents-section">

                  <div className="admin-documents-heading">

                    <h4>
                      <FileText size={18} />
                      Uploaded Documents
                    </h4>

                    <span>
                      {documents.length} Files
                    </span>

                  </div>

                  {documents.map((doc, index) => {

                    const key = `${order.orderToken}-${index}`;
                    const settings = doc.settings || {};

                    return (

                      <div
                        className="admin-document-card"
                        key={`${order.orderToken}-${index}`}
                      >

                        <div className="admin-document-header">

                          <div className="admin-pdf-icon">
                            <FileText size={23} />
                          </div>

                          <div className="admin-document-name">
                            <strong>{doc.fileName || 'Untitled PDF'}</strong>
                            <span>PDF Document</span>
                          </div>

                          <button
                            className="admin-download-btn"
                            onClick={() =>
                              downloadPDF(
                                order.orderToken,
                                index,
                                doc.fileName
                              )
                            }
                            disabled={
                              downloadingDocument === key
                            }
                          >

                            {downloadingDocument === key ? (
                              <Loader2
                                size={17}
                                className="spinning"
                              />
                            ) : (
                              <Download size={17} />
                            )}

                            {downloadingDocument === key
                              ? 'Preparing'
                              : 'Download'}

                          </button>

                        </div>

                        {/* PRINT SETTINGS */}
                        <div className="admin-print-settings">

                          <div>
                            <span>Copies</span>
                            <strong>{settings.copies ?? '-'}</strong>
                          </div>

                          <div>
                            <span>Paper Size</span>
                            <strong>{settings.paperSize ?? '-'}</strong>
                          </div>

                          <div>
                            <span>Print Side</span>
                            <strong>{settings.printSide ?? '-'}</strong>
                          </div>

                          <div>
                            <span>Colour</span>
                            <strong>{settings.colourMode ?? '-'}</strong>
                          </div>

                          <div>
                            <span>Pages / Sheet</span>
                            <strong>{settings.pagesPerSheet ?? '-'}</strong>
                          </div>

                          <div>
                            <span>Orientation</span>
                            <strong>{settings.orientation ?? '-'}</strong>
                          </div>

                          <div>
                            <span>Page Range</span>
                            <strong>{settings.pageRange ?? '-'}</strong>
                          </div>

                          {settings.pageRange === 'custom' && (
                            <div>
                              <span>Custom Pages</span>
                              <strong>{settings.customPages ?? '-'}</strong>
                            </div>
                          )}

                        </div>

                      </div>

                    );
                  })}

                </div>

              </article>

            );
          })}

        </section>

      </main>

    </div>
  );
}
