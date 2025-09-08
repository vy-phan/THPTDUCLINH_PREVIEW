import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Navbar from './component/Navbar';
import Footer from './component/Footer';

import Home from './page/Home';
import About from './page/About';
import NotFound from './page/NotFound';
import Login from './page/Login';
import News from './page/News';
import Register from './page/Register';
import FloatingButtons from './component/FloatingButtons';
import ThongBao from './page/ThongBao';
import ThuVien from './page/ThuVien';


function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Router>
        <Toaster position="bottom-right" reverseOrder={false} />

        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gioi-thieu" element={<About />} />
            <Route path="/tin-tuc" element={<News />} />
            <Route path='/thong-bao' element={<ThongBao />} />
            <Route path='/thu-vien' element={<ThuVien />} />

            <Route path="/dang-ky" element={<Register/>} />
            <Route path="/dang-nhap" element={<Login/>} />
            <Route path="/dangnhap" element={<Login/>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />

        <FloatingButtons />
      </Router>
    </div>
  );
}

export default App;