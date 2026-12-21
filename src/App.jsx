import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import AppRoutes from './Routers/AppRoutes';
import Navibar from './Components/Navibar.jsx';
import Footer from './Components/footer.jsx';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="app-shell">
          <Navibar />
          <AppRoutes />
          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
