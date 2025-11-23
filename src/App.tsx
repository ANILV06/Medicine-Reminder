import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Reminder from "./Reminder";
import DrugSearch from "./DrugSearch";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/reminder" element={<Reminder />} />
        <Route path="/drug-info" element={<DrugSearch />} />
      </Routes>
    </Router>
  );
}

export default App;
