import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes";
import NavBar from "./components/NavBar";
import NavBarTailwind from "./components/NavBarTailwind";
import "./styles/styles.css";

export default function App() {
  return (
    <>
      <div className="mx-auto max-w-7xl">
        <NavBarTailwind />
        <Router>
          <AppRoutes />
        </Router>
      </div>
    </>
  );
}
