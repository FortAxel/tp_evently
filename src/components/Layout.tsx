import { Outlet } from "react-router-dom";
import { Header } from "./Header";

export const Layout = () => {
  return (
    <div className="app">
      <Header />
      <div className="container">
        <Outlet />
      </div>
    </div>
  );
}