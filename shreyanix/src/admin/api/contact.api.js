import adminApi from "./adminApi";

/* ================= ADMIN CONTACT APIs ================= */

// Get all enquiries
export const getEnquiries = () => {
  return adminApi.get("/api/contact");
};

// Get single enquiry by id (optional – future use)
export const getEnquiryById = (id) => {
  return adminApi.get(`/api/contact/${id}`);
};
