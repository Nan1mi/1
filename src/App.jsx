import { Routes, Route, Navigate } from 'react-router';
import { StoreLayout } from './components/layout/StoreLayout.jsx';
import { AdminLayout } from './components/layout/AdminLayout.jsx';

import { HomePage }       from './pages/store/HomePage.jsx';
import { CategoryPage }   from './pages/store/CategoryPage.jsx';
import { ProductPage }    from './pages/store/ProductPage.jsx';
import { CartPage }       from './pages/store/CartPage.jsx';
import { CheckoutPage }   from './pages/store/CheckoutPage.jsx';
import { TrackOrderPage } from './pages/store/TrackOrderPage.jsx';
import { ProfilePage }    from './pages/store/ProfilePage.jsx';
import { SupportPage }    from './pages/store/SupportPage.jsx';

import { AuthPage } from './pages/auth/AuthPage.jsx';

import { AdminDashboard }  from './pages/admin/AdminDashboard.jsx';
import { AdminProducts }   from './pages/admin/AdminProducts.jsx';
import { AdminOrders }     from './pages/admin/AdminOrders.jsx';
import { AdminNewProduct } from './pages/admin/AdminNewProduct.jsx';
import { AdminCategories } from './pages/admin/AdminCategories.jsx';
import { AdminChat }       from './pages/admin/AdminChat.jsx';

export default function App() {
  return (
    <Routes>
      {/* Store Routes */}
      <Route path="/"                    element={<StoreLayout><HomePage /></StoreLayout>} />
      <Route path="/category/:categoryId" element={<StoreLayout><CategoryPage /></StoreLayout>} />
      <Route path="/products/:productId"  element={<StoreLayout><ProductPage /></StoreLayout>} />
      <Route path="/cart"                element={<StoreLayout><CartPage /></StoreLayout>} />
      <Route path="/checkout"            element={<StoreLayout><CheckoutPage /></StoreLayout>} />
      <Route path="/track/:orderId"      element={<StoreLayout><TrackOrderPage /></StoreLayout>} />
      <Route path="/profile"             element={<StoreLayout><ProfilePage /></StoreLayout>} />
      <Route path="/support"             element={<StoreLayout><SupportPage /></StoreLayout>} />

      {/* Auth */}
      <Route path="/login"    element={<AuthPage />} />
      <Route path="/register" element={<AuthPage />} />

      {/* Admin Routes */}
      <Route path="/admin"                    element={<AdminLayout><AdminDashboard /></AdminLayout>} />
      <Route path="/admin/products"           element={<AdminLayout><AdminProducts /></AdminLayout>} />
      <Route path="/admin/categories"         element={<AdminLayout><AdminCategories /></AdminLayout>} />
      <Route path="/admin/orders"             element={<AdminLayout><AdminOrders /></AdminLayout>} />
      <Route path="/admin/products/new"       element={<AdminLayout><AdminNewProduct /></AdminLayout>} />
      <Route path="/admin/products/:id"       element={<AdminLayout><AdminNewProduct /></AdminLayout>} />
      <Route path="/admin/chat"               element={<AdminLayout><AdminChat /></AdminLayout>} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}