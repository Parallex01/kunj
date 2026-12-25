import { lazy, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route, NavLink, Link, useLocation, Navigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import "./index.css";
import { Home } from "./pages";
import { Amenities, Book, Location, Notices, About, Contact } from "./more";
const Tour = lazy(() => import("./tour"));
const nav = [["/tour","Room Tour"],["/amenities","Amenities"],["/location","Location Explorer"],["/about","About Us"],["/contact","Contact Us"]];

function App() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false); window.scrollTo(0,0);
    const nodes = document.querySelectorAll("main section, main article, main .note");
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: 0.08 });
    nodes.forEach(node => { node.classList.add("reveal-item"); observer.observe(node); });
    return () => observer.disconnect();
  }, [pathname]);
  return <>
    <nav><div className="bar"><Link to="/" className="logo" aria-label="Kunj home">Kunj</Link>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <div className={"links" + (open ? " open" : "")}>{nav.map(([to,l]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{l}</NavLink>)}</div></div></nav>
    <Suspense fallback={<p className="wrap">Loading…</p>}><Routes>
      <Route path="/" element={<Home/>}/><Route path="/stays" element={<Navigate to="/tour" replace/>}/><Route path="/stays/:id" element={<Navigate to="/tour" replace/>}/><Route path="/tour" element={<Tour/>}/>
      <Route path="/amenities" element={<Amenities/>}/><Route path="/food" element={<Navigate to="/amenities#food" replace/>}/><Route path="/book" element={<Book/>}/><Route path="/location" element={<Location/>}/>
      <Route path="/notices" element={<Notices/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/>
    </Routes></Suspense>
    <footer><div className="wrap footer-grid"><div><h2>Kunj</h2><p>A Place That Feels Like Home. Comfortable monthly stays for students and professionals.</p></div>
      <div className="footer-links"><Link to="/tour">Explore Rooms</Link>{[["/tour","3D Room Tour"],["/location","Location Explorer"],["/amenities","Amenities"],["/notices","Resident Updates"],["/about","About Us"],["/contact","Contact Us"]].map(([to,l]) => <Link key={to} to={to}>{l}</Link>)}</div>
      <div><p>+91 00000 00000 (sample)<br/>hello@kunj.example (sample)</p><p>© 2026 Kunj</p></div></div></footer>
  </>;
}
createRoot(document.getElementById("root")).render(<HashRouter><App/></HashRouter>);
