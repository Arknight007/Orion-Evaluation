import React from 'react';
import StarBackground from './components/StarBackground';
import Header from './components/Header';
import EvaluatorDashboard from './components/EvaluatorDashboard';

import SnowBackground from './components/SnowBackground';

function App() {
  return (
    <>
      <SnowBackground />
      <Header />
      <main>
        <EvaluatorDashboard />
      </main>
    </>
  );
}

export default App;
