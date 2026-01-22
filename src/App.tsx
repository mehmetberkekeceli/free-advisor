import { Routes, Route } from "react-router-dom";
import Danismanlik from "./pages/Danismanlik";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Danismanlik />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
