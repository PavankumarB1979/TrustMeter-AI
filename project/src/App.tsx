import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import SearchResults from './pages/SearchResults';
import ProductDetail from './pages/ProductDetail';
import Insights from './pages/Insights';
import ComparisonAssistant from './components/ComparisonAssistant';
import { ProductProvider } from './context/ProductContext';

function App() {
  return (
    <ProductProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-6">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/insights" element={<Insights />} />
            </Routes>
          </main>
          <ComparisonAssistant />
        </div>
      </Router>
    </ProductProvider>
  );
}

export default App;