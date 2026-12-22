import Backup from "./components/Backup";
import Crash from "./components/Crash";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Install from "./components/Install";
import Limit from "./components/Limit";
import Nav from "./components/Nav";
import Record from "./components/Record";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Dashboard />
        <Crash />
        <Backup />
        <Limit />
        <Record />
        <Install />
      </main>
      <Footer />
    </>
  );
}
