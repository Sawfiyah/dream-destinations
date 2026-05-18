import { BrowserRouter, Routes, Route } from "react-router-dom";
import Terminal from "./pages/Terminal";
import Onboarding from "./pages/Onboarding";
import Explore from "./pages/Explore";
import Departures from "./pages/Departures";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Terminal />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/departures" element={<Departures />} />
        <Route path="/country/:name" element={<div>Country Detail</div>} />
        <Route path="/dreamlist" element={<div>Dream List</div>} />
        <Route path="/quiz" element={<div>Quiz</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
