import { useRoutes } from "react-router-dom";
import { routes } from "./routes.jsx";
import Footer from "./components/layout/Footer.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import { Analytics } from "@vercel/analytics/react"

export default function App() {
  const element = useRoutes(routes);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="pt-16">{element}</main>
      <Footer />
      <Analytics/>
    </div>
  );
}
