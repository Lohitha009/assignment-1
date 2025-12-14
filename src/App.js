import { Routes, Route } from "react-router-dom";
import FormPage from "./pages/FormPage";
import ResultPage from "./pages/ResultPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<FormPage />} />
      <Route path="/result" element={<ResultPage />} />
    </Routes>
  );
}

export default App;
