import "./App.css";

import { Navbar } from "./Components/Navbar/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useCategoriesQuery } from "./Hooks/useCategoriesQuery";
import type { Category } from "./types/types";
import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Shop from "./Pages/Shop";
import { ToastContainer } from "react-toastify";
import AuthProvider from "react-auth-kit";
import createStore from "react-auth-kit/createStore";
import { AuthStatusProvider } from "./Context/AuthStatusContext";
import { ShoppingCartProvider } from "./Context/ShoppingCartContext";
import Checkout from "./Pages/Checkout";

import Orders from "./Pages/Orders";
import AdminProductsPage from "./Pages/ProductManagement";
import AuthDialogWrapper from "./Components/Wrappers/AuthDialogWrapper";
import GoogleAuthRedirect from "./GoogleAuthRedirect";
import OrdersManagement from "./Pages/OrdersManagement";

export const store = createStore({
  authName: "_auth",
  authType: "cookie",
  cookieDomain: window.location.hostname,
  cookieSecure: window.location.protocol === "https:",
});

function App() {
  const { data } = useCategoriesQuery();

  return (
    <AuthProvider store={store}>
      <AuthStatusProvider>
        <ShoppingCartProvider>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<Shop />} />
              {data?.map((category: Category) => {
                return (
                  <Route
                    key={category.id}
                    path={"/".concat(
                      category.name.toLocaleLowerCase().replace(/ /g, "-")
                    )}
                    element={<ShopCategory category={category} />}
                  />
                );
              })}
              <Route path="/product" element={<Product />}>
                <Route path=":productId" element={<Product />} />
              </Route>

              <Route path={"/checkout"} element={<Checkout />} />

              <Route path="/orders" element={<Orders />} />
              <Route path="/admin">
                <Route
                  path="products-managment"
                  element={<AdminProductsPage />}
                />
                <Route
                  path="orders-managment"
                  element={<OrdersManagement />}
                />
              </Route>
              <Route path="/auth" element={<AuthDialogWrapper />} />
              <Route
                path="/auth/google/callback"
                element={<GoogleAuthRedirect />}
              />
            </Routes>
          </BrowserRouter>
          <ToastContainer />
        </ShoppingCartProvider>
      </AuthStatusProvider>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored" // or "dark" / "light"
        
      />
    </AuthProvider>
  );
}

export default App;
