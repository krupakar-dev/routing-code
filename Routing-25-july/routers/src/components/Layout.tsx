import Footer from "./Footer";
import Navbar from "./Navbar";
import { Outlet } from "react-router";

export default function ROOT_LAYOUT() {
    return (
 <>
      <Navbar />

      <main style={{ minHeight: "80vh" }}>
        <Outlet />
      </main>

      <Footer />
    </>
    )
}