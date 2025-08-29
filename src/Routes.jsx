import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import CheckoutPaymentSecureTransactionEngine from './pages/checkout-payment-secure-transaction-engine';
import IndividualGamePage from './pages/individual-game-page-top-up-command-center';
import GameCatalogUniverseExplorer from './pages/game-catalog-universe-explorer';
import OrderTrackingPage from './pages/order-tracking-real-time-status-hub';
import Homepage from './pages/homepage-gaming-e-commerce-hub';
import UserDashboard from './pages/user-dashboard-gaming-command-center';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CheckoutPaymentSecureTransactionEngine />} />
        <Route path="/checkout-payment-secure-transaction-engine" element={<CheckoutPaymentSecureTransactionEngine />} />
        <Route path="/individual-game-page-top-up-command-center" element={<IndividualGamePage />} />
        <Route path="/game-catalog-universe-explorer" element={<GameCatalogUniverseExplorer />} />
        <Route path="/order-tracking-real-time-status-hub" element={<OrderTrackingPage />} />
        <Route path="/homepage-gaming-e-commerce-hub" element={<Homepage />} />
        <Route path="/user-dashboard-gaming-command-center" element={<UserDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
