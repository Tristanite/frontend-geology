import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home/Home";
import Geology from "../pages/Geology/Geology";
import GradeControl from "../pages/Geology/GradeControl/GradeControl";
import MineralResource from "../pages/Geology/MineralResource/MineralResource";
import Exploration from "../pages/Geology/Exploration/Exploration";
import PitOperations from "../pages/Geology/PitOperations/PitOperations";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/geology" element={<Geology />} />
    <Route path="/geology/grade-control" element={<GradeControl />} />
    <Route path="/geology/mineral-resource" element={<MineralResource />} />
    <Route path="/geology/exploration" element={<Exploration />} />
    <Route path="/geology/pit-operations" element={<PitOperations />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
