import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SideCart } from '@/components/SideCart';
import { ToastProvider } from '@/components/ToastProvider';
import { Home } from '@/pages/Home';
import { Shop } from '@/pages/Shop';
import { Product } from '@/pages/Product';
import { About } from '@/pages/About';
import { Delivery } from '@/pages/Delivery';
import { Contacts } from '@/pages/Contacts';
import { Wishlist } from '@/pages/Wishlist';
import { Compare } from '@/pages/Compare';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F8F7F4]">
        <ToastProvider />
        <Header />
        <SideCart />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/compare" element={<Compare />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
