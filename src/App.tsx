import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import HomePage from "./pages/HomePage";
import SitePage from "./pages/SitePage";
import InvoicePage from "./pages/InvoicePage";
import CheckoutPage from "./pages/CheckoutPage";
import SuccessPage from "./pages/SuccessPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";


function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/invoice" element={<InvoicePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/:type" element={<SitePage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
