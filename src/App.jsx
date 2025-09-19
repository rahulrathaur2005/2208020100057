import { useState } from 'react';
import Navigation from './components/Navigation';
import URLShort from './components/URLShortner';
import Statistics from './components/Statics';

function App() {
  const [currentPage, setCurrentPage] = useState('shortener');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'shortener' && <URLShort />}
      {currentPage === 'statistics' && <Statistics />}
    </div>
  );
}

export default App;