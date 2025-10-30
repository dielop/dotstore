import { createBrowserRouter } from "react-router-dom";
import StoreLayout from "./layout/StoreLayout";
import MainPage from "./pages/main/MainPage";
import ErrorBoundary from "./ErrorBoundary";
import LoginPage from "./pages/login/LoginPage";
import RegisterPage from "./pages/register/RegisterPage";
import CartPage from "./pages/cart/CartPage";

const routes = [
  {
    path: "/",
    element: <StoreLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <MainPage /> },
      { path: "/cart", element: <CartPage /> },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
    errorElement: <ErrorBoundary />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
    errorElement: <ErrorBoundary />,
  },
];

const router = createBrowserRouter(routes);

export { router };
