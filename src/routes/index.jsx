import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home/Home";
import MineralResource from "../pages/MineralResource/MineralResource";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/mineral-resource" element={<MineralResource />} />
  </Routes>
);

export default AppRoutes;
