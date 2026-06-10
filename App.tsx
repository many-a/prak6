import { Route, Routes } from 'react-router-dom';
import CarDetailsPage from './pages/CarDetailsPage';
import ChartsPage from './pages/ChartsPage';
import FilterSortPage from './pages/FilterSortPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/filter-sort" element={<FilterSortPage />} />
      <Route path="/charts" element={<ChartsPage />} />
      <Route path="/cars/:carId" element={<CarDetailsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
