import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getEnquiries } from "../api/contact.api";
import EnquiryList from "../components/EnquiryList";

const Enquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadEnquiries();
  }, []);

  const loadEnquiries = async () => {
    try {
      const res = await getEnquiries();
      setEnquiries(res.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white p-6">
      <h1
        className="text-2xl font-semibold mb-6
        bg-gradient-to-r from-[#FF8F00] to-[#E53935]
        bg-clip-text text-transparent"
      >
        Contact Enquiries
      </h1>

      <EnquiryList
        enquiries={enquiries}
        loading={loading}
        onSelect={(id) => navigate(`/admin/enquiries/${id}`)}
      />
    </div>
  );
};

export default Enquiries;
