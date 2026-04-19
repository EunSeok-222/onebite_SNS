import "./App.css";
import { Routes, Route, Outlet } from "react-router";
import IndexPage from "./page/index-page";
import SignInPage from "./page/sign-in-page";
import SignUpPage from "./page/sign-up-page";

function AuthLayout() {
  return (
    <div>
      <header>Auth!</header>
      <Outlet />
    </div>
  );
}

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route element={<AuthLayout />}>
          <Route path="sign-in" element={<SignInPage />} />
          <Route path="sign-up" element={<SignUpPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
