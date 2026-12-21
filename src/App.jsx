import { BrowserRouter, Routes, Route } from "react-router";

import { CartProvider } from "./context/CartContext";
import { AdminAuthProvider } from "./context/AdminAuthContext";

import PublicLayout from "./components/layout/PublicLayout";
import AdminLayout from "./components/admin/AdminLayout";
import AdminProtectedRoute from "./components/admin/AdminProtectedRoute";

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Services from "./pages/public/Services";
import Contact from "./pages/public/Contact";
import Shop from "./pages/public/Shop";
import ProductDetails from "./pages/public/ProductDetails";
import Cart from "./pages/public/Cart";
import Checkout from "./pages/public/Checkout";
import OrderSuccess from "./pages/public/OrderSuccess";
import Request from "./pages/public/Request";
import NotFound from "./pages/public/NotFound";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";
import AdminProductDetails from "./pages/admin/ProductDetails";
import ManageOrders from "./pages/admin/ManageOrders";
import AdminSettings from "./pages/admin/AdminSettings";
import ManageProducts from "./pages/admin/ManageProducts";
import OrderDetails from "./pages/admin/OrderDetails";

function App() {
  return (
    <AdminAuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            {/* Public website */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
            </Route>

            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/request" element={<Request />} />

            {/* Admin login */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Protected admin area */}
            <Route element={<AdminProtectedRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />

                <Route path="products/new" element={<AddProduct />} />

                <Route
                  path="products/:productId"
                  element={<AdminProductDetails />}
                />

                <Route
                  path="products/:productId/edit"
                  element={<EditProduct />}
                />

                <Route path="orders" element={<ManageOrders />} />

                <Route path="orders/:orderId" element={<OrderDetails />} />

                <Route path="products" element={<ManageProducts />} />

                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AdminAuthProvider>
  );
}

export default App;
