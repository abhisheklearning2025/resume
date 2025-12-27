import { useState, useEffect } from 'react';
import Editor from './Editor';
import ResumePreview from './ResumePreview';
import './App.css';

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/resume-data.json')
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Resume Builder</h1>
      </header>
      <div className="app-content">
        <div className="editor-panel">
          <Editor data={data} setData={setData} />
        </div>
        <div className="preview-wrapper">
          <ResumePreview data={data} />
        </div>
      </div>
    </div>
  );
}

export default App;
