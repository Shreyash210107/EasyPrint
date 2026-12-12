
import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import {
  FileText,
  Printer,
  User,
  Phone,
  CheckCircle,
  ArrowLeft,
  Loader2
} from 'lucide-react';

import API from '../../services/api';

export default function OrderSummary() {
  const location = useLocation();
  const navigate = useNavigate();

  const documents = location.state?.documents || [];

  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!customerName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!documents.length) {
      setError('No documents found. Please upload your PDFs again.');
      return;
    }

    const invalidDocument = documents.find(
      (doc) =>
        !doc.file ||
        !(doc.file instanceof File) ||
        doc.file.type !== 'application/pdf'
    );

    if (invalidDocument) {
      setError('One or more documents are invalid. Please upload your PDFs again.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append('customerName', customerName.trim());
      formData.append('mobile', mobile);

      const documentDetails = documents.map((doc) => ({
        fileName: doc.file.name,
        fileSize: doc.file.size,
        settings: doc.settings
      }));

      formData.append('documents', JSON.stringify(documentDetails));

      documents.forEach((doc) => {
        formData.append('files', doc.file);
      });

      const response = await API.post('/orders', formData);

      if (response.data?.success && response.data?.order) {
        navigate('/confirmation', {
          replace: true,
          state: {
            order: response.data.order
          }
        });
      } else {
        setError(
          response.data?.message ||
          'Order could not be completed. Please try again.'
        );
      }

    } catch (err) {
      console.error('Order submission failed:', {
        message: err.message,
        status: err.response?.status,
        response: err.response?.data,
        url: err.config?.baseURL
          ? `${err.config.baseURL}${err.config.url || ''}`
          : 'Unknown API URL'
      });

      if (!err.response) {
        setError(
          'Unable to connect to the printing server. Please try again in a moment.'
        );
      } else {
        setError(
          err.response.data?.message ||
          'Unable to place your order. Please try again.'
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="order-summary-page">
      <div className="order-summary-container">

        <div className="mb-8">
          <button
            type="button"
            onClick={() => navigate('/upload')}
            className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-800 mb-5"
          >
            <ArrowLeft size={18} />
            Back to Upload
          </button>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Review Your Order
          </h1>

          <p className="text-slate-500 mt-2">
            Check your printing preferences and enter your contact details.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-7">

          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
              <FileText size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Uploaded Documents
              </h2>

              <p className="text-sm text-slate-500">
                {documents.length} PDF file(s)
              </p>
            </div>
          </div>

          {documents.map((doc, index) => (
            <div
              key={doc.id || index}
              className="border border-slate-200 rounded-xl p-5 mb-4 last:mb-0"
            >
              <div className="flex flex-col items-center gap-2 mb-5 text-center">
                <div className="bg-red-50 text-red-500 p-3 rounded-lg">
                  <FileText size={25} />
                </div>

                <div className="w-full text-center">
                  <h3 className="font-semibold text-slate-800 break-all">
                    {doc.file?.name || 'Document'}
                  </h3>

                  <p className="text-sm text-slate-500 mt-1">
                    {doc.file
                      ? `${(doc.file.size / 1024).toFixed(2)} KB`
                      : ''}
                  </p>
                </div>
              </div>

              <div className="print-settings-grid">
                <div>
                  <p className="text-xs text-slate-500">Print Side</p>
                  <p className="font-medium text-slate-800">
                    {doc.settings?.printSide === 'single'
                      ? 'Single Side'
                      : 'Double Side'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Paper Size</p>
                  <p className="font-medium text-slate-800">
                    {doc.settings?.paperSize}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Colour Mode</p>
                  <p className="font-medium text-slate-800">
                    {doc.settings?.colourMode === 'bw'
                      ? 'Black & White'
                      : 'Colour'}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Copies</p>
                  <p className="font-medium text-slate-800">
                    {doc.settings?.copies}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Pages Per Sheet</p>
                  <p className="font-medium text-slate-800">
                    {doc.settings?.pagesPerSheet}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Orientation</p>
                  <p className="font-medium text-slate-800 capitalize">
                    {doc.settings?.orientation}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Page Range</p>
                  <p className="font-medium text-slate-800">
                    {doc.settings?.pageRange === 'all'
                      ? 'All Pages'
                      : doc.settings?.customPages}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">

          <div className="flex items-center gap-3 mb-6">
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
              <User size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Customer Details
              </h2>

              <p className="text-sm text-slate-500">
                Enter your details so the shop can contact you.
              </p>
            </div>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-5">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                required
                maxLength={100}
                placeholder="Enter your full name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                <Phone size={16} />
                Mobile Number
              </label>

              <input
                type="tel"
                required
                inputMode="numeric"
                maxLength={10}
                placeholder="Enter your 10-digit mobile number"
                value={mobile}
                onChange={(e) =>
                  setMobile(
                    e.target.value.replace(/\D/g, '').slice(0, 10)
                  )
                }
                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="bg-red-50 border border-red-200 text-red-600 rounded-xl p-4 text-sm"
              >
                {error}
              </div>
            )}

            <div className="bg-blue-50 rounded-xl p-4 flex gap-3">
              <CheckCircle
                className="text-blue-600 shrink-0"
                size={21}
              />

              <p className="text-sm text-blue-800">
                Please verify your details before placing your order.
                Your order token will be generated after successful submission.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || documents.length === 0}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-4 rounded-xl shadow-md hover:shadow-lg transition flex items-center justify-center gap-3 cursor-pointer disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 size={21} className="animate-spin" />
                  Placing Your Order...
                </>
              ) : (
                <>
                  <Printer size={21} />
                  Place Order
                </>
              )}
            </button>

          </form>
        </div>

        <p className="text-center text-sm text-slate-400 mt-6">
          Smart Xerox · Simple and convenient printing
        </p>

      </div>
    </div>
  );
}
