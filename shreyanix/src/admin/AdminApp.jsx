import { Routes, Route } from "react-router-dom";
import { AdminAuthProvider } from "./context/AdminAuthContext";
import AdminRoute from "./routes/AdminRoute";
import AdminLayout from "./layout/AdminLayout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Blogs from "./pages/Blogs";
import Careers from "./pages/Careers";
import Enquiries from "./pages/Enquiries";
import EnquiryDetail from "./pages/EnquiryDetail";

const AdminApp = () => {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />

        <Route
          path="/"
          element={
            <AdminRoute>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </AdminRoute>
          }
        />

        <Route
          path="projects"
          element={
            <AdminRoute>
              <AdminLayout>
                <Projects />
              </AdminLayout>
            </AdminRoute>
          }
        />

        <Route
          path="blogs"
          element={
            <AdminRoute>
              <AdminLayout>
                <Blogs />
              </AdminLayout>
            </AdminRoute>
          }
        />

        <Route
          path="careers"
          element={
            <AdminRoute>
              <AdminLayout>
                <Careers />
              </AdminLayout>
            </AdminRoute>
          }
        />

<Route
  path="enquiries"
  element={
    <AdminRoute>
              <AdminLayout>
                <Enquiries />
              </AdminLayout>
            </AdminRoute>
  }
/>
<Route
  path="enquiries/:id"
  element={
    <AdminRoute>
              <AdminLayout>
                <EnquiryDetail />
              </AdminLayout>
            </AdminRoute>
  }
/>
<Route
  path="blogs"
  element={
    <AdminRoute>
      <AdminLayout>
        <Blogs />
      </AdminLayout>
    </AdminRoute>
  }
/>

      </Routes>
    </AdminAuthProvider>
  );
};

export default AdminApp;
