
import React, { useState } from 'react';
import './App.css';

const TABS = [
  { label: 'Youtube', key: 'youtube' },
  { label: 'Instagram', key: 'instagram' },
  { label: 'Facebook', key: 'facebook' },
  { label: 'Twitter', key: 'twitter' },
];


function App() {
  const [activeTab, setActiveTab] = useState('youtube');
  const [urlInputs, setUrlInputs] = useState({
    youtube: '',
    instagram: '',
    facebook: '',
    twitter: '',
  });

  const handleInputChange = (e) => {
    setUrlInputs({
      ...urlInputs,
      [activeTab]: e.target.value,
    });
  };


  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setDownloadUrl('');
    setError('');
    const url = urlInputs[activeTab];
    try {
      if (activeTab === 'youtube') {
        // Directly set the download URL for YouTube
        setDownloadUrl(`http://localhost:5000/api/youtube/download?url=${encodeURIComponent(url)}`);
      } else {
        const res = await fetch(`http://localhost:5000/api/${activeTab}?url=${encodeURIComponent(url)}`);
        const data = await res.json();
        if (res.ok && data.downloadUrl) {
          setDownloadUrl(data.downloadUrl);
        } else {
          setError(data.error || 'No downloadable video found.');
        }
      }
    } catch (err) {
      setError('Failed to connect to backend.');
    }
    setLoading(false);
  };

  return (
    <div className="downloader-app">
      <header className="downloader-header">
        <h1>Universal Video Downloader</h1>
      </header>
      <div className="tab-container">
        {TABS.map(tab => (
          <button
            key={tab.key}
            className={`tab-btn${activeTab === tab.key ? ' active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tab-content">
        <h2>{TABS.find(t => t.key === activeTab).label} Downloader</h2>
        <form className="url-form" onSubmit={handleSubmit}>
          <input
            type="url"
            placeholder={`Paste ${TABS.find(t => t.key === activeTab).label} video URL here`}
            value={urlInputs[activeTab]}
            onChange={handleInputChange}
            required
            className="url-input"
          />
          <button type="submit" className="fetch-btn">Fetch Download Link</button>
        </form>
        {loading && <div style={{ marginTop: 16 }}>Fetching download link...</div>}
        {downloadUrl && (
          <div style={{ marginTop: 18 }}>
            <a
              href={downloadUrl}
              className="fetch-btn"
              style={{ textDecoration: 'none', display: 'inline-block' }}
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Video
            </a>
          </div>
        )}
        {error && <div style={{ color: 'red', marginTop: 16 }}>{error}</div>}
      </div>
    </div>
  );
}

export default App;
