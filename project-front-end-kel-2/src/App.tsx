import { Routes, Route } from "react-router-dom";
import { OrderProvider } from "./context/OrderContext";
import { PaymentProvider } from "./context/PaymentContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MarketKantin from "./pages/MarketKantin";
import OrderHistory from "./pages/OrderHistory";
import TableManagement from "./pages/TableManagement";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <PaymentProvider>
      <OrderProvider>
        <div className="min-h-screen bg-gray-50 text-gray-800">
          <Navbar />
          <div className="p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/market-kantin" element={<MarketKantin />} />
              <Route path="/order-history" element={<OrderHistory />} />
              <Route path="/table-management" element={<TableManagement />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
      </OrderProvider>
    </PaymentProvider>
  );
}

export default App;
