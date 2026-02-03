import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProposalPage from './components/ProposalPage';
import YesPage from './components/YesPage';

function App() {
  return (
    <Router>
      <div className="hearts-background" />
      <Routes>
        <Route path="/" element={<ProposalPage />} />
        <Route path="/yes" element={<YesPage />} />
      </Routes>
    </Router>
  );
}

export default App;
