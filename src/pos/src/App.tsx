import axios from 'axios';
import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../shared/src/config';

function App() {
  const [apiStatus, setApiStatus] = useState<string>('checking...');

  useEffect(() => {
    axios.get(`${API_BASE_URL}/api/health`)
      .then(res => setApiStatus(res.data.status))
      .catch(() => setApiStatus('offline'));
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-neutral-900 mb-4">POS</h1>
        <p className="text-lg text-neutral-600 mb-2">Point of Sale System</p>
        <p className="text-sm text-neutral-500">API Status: <span className={apiStatus === 'ok' ? 'text-success' : 'text-danger'}>{apiStatus}</span></p>
      </div>
    </div>
  );
}

export default App;
