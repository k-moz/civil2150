import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Labs from "./pages/Labs.jsx";
import MiniProject from "./pages/MiniProject.jsx";
import NotFound from "./pages/NotFound.jsx";
import { miniProjects } from "./data/drawings.js";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="labs" element={<Labs />} />
        {miniProjects.map((project) => (
          <Route key={project.id} path={project.path.slice(1)} element={<MiniProject project={project} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
