
import { useEffect, useState } from 'react';
import API from '../services/api';

export default function BackendTest() {
  const [message, setMessage] = useState('Connecting...');
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    API.get('/health')
      .then((response) => {
        setMessage(response.data.message);
        setStatus('success');
      })
      .catch((error) => {
        console.error('Backend connection error:', error);
        setMessage('Backend connection failed. Check your server.');
        setStatus('error');
      });
  }, []);

  return (
    <div style={{
      padding: '50px',
      textAlign: 'center',
      fontFamily: 'Arial'
    }}>
      <h1>Smart Xerox - Backend Test</h1>

      <h2>
        {status === 'loading' && 'Connecting to backend...'}
        {status === 'success' && 'Backend Connected Successfully!'}
        {status === 'error' && 'Connection Failed'}
      </h2>

      <p>{message}</p>
    </div>
  );
}
