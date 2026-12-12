
import { useState } from 'react';
import {
  Upload,
  FileText,
  Trash2,
  Settings,
  Plus,
  ArrowRight,
  ArrowLeft,
  Files,
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const defaultSettings = {
  printSide: 'single',
  paperSize: 'A4',
  colourMode: 'bw',
  copies: 1,
  pagesPerSheet: '1',
  orientation: 'portrait',
  pageRange: 'all',
  customPages: ''
};

export default function UploadPage() {
  const [documents, setDocuments] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFiles = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    setError('');

    const validFiles = selectedFiles.filter(
      file => file.type === 'application/pdf' ||
      file.name.toLowerCase().endsWith('.pdf')
    );

    if (validFiles.length !== selectedFiles.length) {
      setError('Only PDF files are allowed.');
    }

    const oversizedFiles = validFiles.filter(
      file => file.size > 10 * 1024 * 1024
    );

    if (oversizedFiles.length > 0) {
      setError('Each PDF must be smaller than 10 MB.');
    }

    const acceptedFiles = validFiles.filter(
      file => file.size <= 10 * 1024 * 1024
    );

    setDocuments(previous => {
      const newDocuments = acceptedFiles.map(file => ({
        id: `${Date.now()}-${Math.random()}`,
        file,
        settings: { ...defaultSettings }
      }));

      return [...previous, ...newDocuments];
    });

    event.target.value = '';
  };

  const updateSetting = (id, field, value) => {
    setDocuments(previous =>
      previous.map(doc =>
        doc.id === id
          ? {
              ...doc,
              settings: {
                ...doc.settings,
                [field]: value
              }
            }
          : doc
      )
    );
  };

  const removeDocument = (id) => {
    setDocuments(previous =>
      previous.filter(doc => doc.id !== id)
    );
  };

  const totalSize = documents.reduce(
    (total, doc) => total + doc.file.size,
    0
  );

  const formatSize = (bytes) => {
    return bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(1)} KB`
      : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const continueToSummary = () => {
    if (documents.length === 0) {
      setError('Please upload at least one PDF document.');
      return;
    }

    navigate('/order-summary', {
      state: { documents }
    });
  };

  return (
    <div className="upload-page">
      <div className="upload-header">
        <button className="back-button" onClick={() => navigate('/')}>
          <ArrowLeft size={18} /> Back to Home
        </button>

        <div className="upload-heading">
          <span className="section-tag">PRINT YOUR DOCUMENTS</span>
          <h1>Upload Your Documents</h1>
          <p>Upload PDF files and customize printing settings for each document.</p>
        </div>
      </div>

      <div className="upload-container">
        <div className="upload-box">
          <div className="upload-icon">
            <Upload size={35} />
          </div>

          <h2>Upload PDF Documents</h2>
          <p>Drag and drop your files here or browse your device.</p>

          <label className="browse-button">
            <Plus size={18} /> Choose PDF Files
            <input
              type="file"
              accept=".pdf,application/pdf"
              multiple
              hidden
              onChange={handleFiles}
            />
          </label>

          <span className="upload-note">
            PDF format only • Maximum 10 MB per file
          </span>
        </div>

        {error && <div className="upload-error">{error}</div>}

        <div className="documents-header">
          <div>
            <h2><Files size={21} /> Uploaded Documents</h2>
            <p>Configure each document separately.</p>
          </div>

          <span className="document-count">
            {documents.length} Files
          </span>
        </div>

        {documents.length === 0 ? (
          <div className="empty-documents">
            <FileText size={45} />
            <h3>No documents uploaded yet</h3>
            <p>Your uploaded PDF files will appear here.</p>
          </div>
        ) : (
          <div className="document-list">
            {documents.map((doc, index) => (
              <div className="document-card" key={doc.id}>
                <div className="document-top">
                  <div className="document-info">
                    <div className="pdf-icon">
                      <FileText size={25} />
                    </div>

                    <div>
                      <h3>{doc.file.name}</h3>
                      <p>
                        {formatSize(doc.file.size)} • Document {index + 1}
                      </p>
                    </div>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeDocument(doc.id)}
                    title="Remove document"
                  >
                    <Trash2 size={19} />
                  </button>
                </div>

                <div className="settings-heading">
                  <Settings size={18} />
                  <h4>Printing Settings</h4>
                </div>

                <div className="settings-grid">
                  <label>
                    Print Sides
                    <select
                      value={doc.settings.printSide}
                      onChange={e => updateSetting(doc.id, 'printSide', e.target.value)}
                    >
                      <option value="single">Single Side</option>
                      <option value="double">Double Side</option>
                    </select>
                  </label>

                  <label>
                    Paper Size
                    <select
                      value={doc.settings.paperSize}
                      onChange={e => updateSetting(doc.id, 'paperSize', e.target.value)}
                    >
                      <option value="A4">A4</option>
                      <option value="A3">A3</option>
                      <option value="A5">A5</option>
                      <option value="Legal">Legal</option>
                    </select>
                  </label>

                  <label>
                    Colour Mode
                    <select
                      value={doc.settings.colourMode}
                      onChange={e => updateSetting(doc.id, 'colourMode', e.target.value)}
                    >
                      <option value="bw">Black & White</option>
                      <option value="colour">Colour</option>
                    </select>
                  </label>

                  <label>
                    Number of Copies
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={doc.settings.copies}
                      onChange={e => updateSetting(
                        doc.id,
                        'copies',
                        Math.max(1, Math.min(100, Number(e.target.value) || 1))
                      )}
                    />
                  </label>

                  <label>
                    Pages Per Sheet
                    <select
                      value={doc.settings.pagesPerSheet}
                      onChange={e => updateSetting(doc.id, 'pagesPerSheet', e.target.value)}
                    >
                      {['1', '2', '4', '6', '9', '16'].map(value => (
                        <option key={value} value={value}>{value} Page(s)</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Orientation
                    <select
                      value={doc.settings.orientation}
                      onChange={e => updateSetting(doc.id, 'orientation', e.target.value)}
                    >
                      <option value="portrait">Portrait</option>
                      <option value="landscape">Landscape</option>
                    </select>
                  </label>

                  <label>
                    Page Selection
                    <select
                      value={doc.settings.pageRange}
                      onChange={e => updateSetting(doc.id, 'pageRange', e.target.value)}
                    >
                      <option value="all">All Pages</option>
                      <option value="custom">Custom Pages</option>
                    </select>
                  </label>

                  {doc.settings.pageRange === 'custom' && (
                    <label>
                      Custom Page Range
                      <input
                        type="text"
                        placeholder="Example: 1-5, 8, 10-12"
                        value={doc.settings.customPages}
                        onChange={e => updateSetting(doc.id, 'customPages', e.target.value)}
                      />
                    </label>
                  )}
                </div>

                <div className="settings-saved">
                  <CheckCircle size={15} />
                  Settings saved for this document
                </div>
              </div>
            ))}
          </div>
        )}

        {documents.length > 0 && (
          <div className="upload-summary">
            <div>
              <strong>{documents.length} Documents</strong>
              <span>Total upload size: {formatSize(totalSize)}</span>
            </div>

            <button
              className="continue-button"
              onClick={continueToSummary}
            >
              Continue to Summary <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
