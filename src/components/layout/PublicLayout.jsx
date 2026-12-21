import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

function PublicLayout() {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default PublicLayout;
