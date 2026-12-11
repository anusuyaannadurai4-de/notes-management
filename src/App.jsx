
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import useLocalStorage from "./hooks/useLocalStorage";

import "./App.css";

function App() {
  const [notes, setNotes] = useLocalStorage("notes", []);

  return (
    <BrowserRouter>

      <div className="app">

        <Header />

        <Routes>

          <Route
            path="/"
            element={
              <Home
                notes={notes}
                setNotes={setNotes}
              />
            }
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

        <footer className="footer">
          <p>© 2026 NoteSpace. All rights reserved.</p>
          <p>Made with React ❤️</p>
        </footer>

      </div>

    </BrowserRouter>
  );
}

export default App;
