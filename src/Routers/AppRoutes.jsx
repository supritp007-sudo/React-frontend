import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Homepage from '../pages/Home/Homepage';
import Aboutpage from '../pages/About/Aboutpage';
import Contactpage from '../pages/Contact/Contactpage';
import Productpage from '../pages/Product/Productpage';
import Cartpage from '../pages/Cart/Cartpage';
import Checkoutpage from '../pages/Checkout/Checkoutpage';
import Faqpage from '../pages/FAQ/Faqpage';
import Termspage from '../pages/Terms/Termspage';
import Privacypage from '../pages/Privacy/Privacypage';
import Loginpage from '../pages/Login/Loginpage';
import OrderConfirmationpage from '../pages/OrderConfirmation/OrderConfirmationpage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppRouter() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/contact" element={<Contactpage />} />
        <Route path="/products" element={<Productpage />} />
        <Route path="/cart" element={<Cartpage />} />
        <Route path="/checkout" element={<Checkoutpage />} />
        <Route path="/faq" element={<Faqpage />} />
        <Route path="/terms" element={<Termspage />} />
        <Route path="/privacy" element={<Privacypage />} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/order-confirmation" element={<OrderConfirmationpage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default AppRouter;
