import { BrowserRouter } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import { CartProvider } from "./context/CartContext";
import { AdminDataProvider } from "./context/AdminDataContext";
import { AuthProvider } from "./context/AuthContext";
import SplashOverlay from "./components/SplashOverlay";

function AppShell() {
  const location = useLocation();
  const showSplash = location.pathname === "/home" || location.pathname === "/order";

  return (
    <>
      {showSplash && <SplashOverlay />}
      <AppRoutes />
    </>
  );
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <CartProvider>
        <AuthProvider>
          <AdminDataProvider>
            <BrowserRouter basename={__BASE_PATH__}>
              <AppShell />
            </BrowserRouter>
          </AdminDataProvider>
        </AuthProvider>
      </CartProvider>
    </I18nextProvider>
  );
}

export default App;
