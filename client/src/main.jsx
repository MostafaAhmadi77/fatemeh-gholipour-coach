// Browser entry: mounts <App /> into #root.
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/App';
import './styles/index.css';
import { installStaleBuildGuard } from './app/staleBuildGuard';

installStaleBuildGuard();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
