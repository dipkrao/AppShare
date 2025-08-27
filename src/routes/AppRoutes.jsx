import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navigation from "../components/Navigation";
import Home from "../pages/Home/Home";
import Upload from "../pages/Upload/Upload";
import FileDetails from "../pages/File/FileDetails";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/f/:id" element={<FileDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
