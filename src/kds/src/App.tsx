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
    <div className="min-h-screen bg-neutral-800 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">KDS</h1>
        <p className="text-lg text-neutral-300 mb-2">Kitchen Display System</p>
        <p className="text-sm text-neutral-500">API Status: <span className={apiStatus === 'ok' ? 'text-green-400' : 'text-red-400'}>{apiStatus}</span></p>
      </div>
    </div>
  );
}

export default App;
