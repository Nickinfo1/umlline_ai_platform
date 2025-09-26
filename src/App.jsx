// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import BusinessTypes from "./pages/BusinessTypes.jsx";
import BusinessTemplates from "./pages/BusinessTemplates.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Conversations from "./pages/Conversations.jsx";
import Requests from "./pages/Requests.jsx";
import RequestDetail from "./pages/RequestDetail.jsx";
import FlowEditor from "./pages/FlowEditor.jsx";
export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<BusinessTypes />} />
          <Route path="/business/:businessId" element={<BusinessTemplates />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/conversations" element={<Conversations />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/request/:requestId" element={<RequestDetail />} />
          <Route path="/flow/:templateId" element={<FlowEditor />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
