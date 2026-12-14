import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Product from "./components/Product";
import Cart from "./components/cart";

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/shop" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default App;