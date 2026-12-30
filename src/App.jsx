
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import AddTrip from "./pages/AddTrip";
import TripDetails from "./pages/TripDetails";
import EditTrip from "./pages/EditTrip";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddTrip />} />
        <Route path="/trip/:id" element={<TripDetails />} />
        <Route path="/edit/:id" element={<EditTrip />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

    </div>
  );
}

export default App;
