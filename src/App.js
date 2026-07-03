import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StudentProvider } from "./context/StudentContext";

import Navbar from "./components/Navbar";
import StudentList from "./components/StudentList";
import FavouriteList from "./components/FavouriteList";

import "./App.css";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>

        <Navbar />

        <Routes>
          <Route path="/" element={<StudentList />} />

          <Route
            path="/favourites"
            element={<FavouriteList />}
          />
        </Routes>

      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;