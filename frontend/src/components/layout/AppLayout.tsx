import { Outlet } from "react-router-dom";

import { Footer } from "./Footer";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

export function AppLayout() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", minHeight: "100vh" }}>
      <Sidebar />
      <section style={{ display: "grid", gridTemplateRows: "auto 1fr auto", padding: 16, gap: 16 }}>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </section>
    </div>
  );
}
