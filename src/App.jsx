import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ExploreFoodPage from './pages/ExploreFoodPage';
import FoodDetailPage from './pages/FoodDetailPage';
import ChefsPage from './pages/ChefsPage';
import ChefProfilePage from './pages/ChefProfilePage';
import CategoriesPage from './pages/CategoriesPage';
import StoryPage from './pages/StoryPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import ChefDashboardPage from './pages/ChefDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import BecomeChefPage from './pages/BecomeChefPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExploreFoodPage />} />
            <Route path="/food/:id" element={<FoodDetailPage />} />
            <Route path="/chefs" element={<ChefsPage />} />
            <Route path="/chefs/:id" element={<ChefProfilePage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/login" element={<AuthPage initialMode="login" />} />
            <Route path="/signup" element={<AuthPage initialMode="signup" />} />
            <Route path="/forgot-password" element={<AuthPage initialMode="forgot" />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/track-order" element={<OrderTrackingPage />} />
            <Route path="/orders/:id" element={<OrderTrackingPage />} />
            <Route path="/become-a-chef" element={<BecomeChefPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="/chef-dashboard" element={<ChefDashboardPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
