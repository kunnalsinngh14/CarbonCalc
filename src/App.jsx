import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Calculators from './pages/Calculators';
import Chatbot from './pages/Chatbot';
import About from './pages/About';
import Tips from './pages/Tips';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-on-background font-body flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/about" element={<About />} />
            <Route path="/tips" element={<Tips />} />
            <Route path="/calculators" element={<Calculators />} />
            <Route path="/chatbot" element={<Chatbot />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
