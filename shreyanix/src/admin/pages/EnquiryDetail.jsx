import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEnquiryById } from "../api/contact.api";

const EnquiryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [enquiry, setEnquiry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEnquiry();
  }, [id]);

  const loadEnquiry = async () => {
    try {
      const res = await getEnquiryById(id);
      setEnquiry(res.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-gray-400 p-6">
        Loading enquiry…
      </div>
    );
  }

  if (!enquiry) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-gray-400 p-6">
        Enquiry not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white p-6 max-w-4xl mx-auto">
      {/* BACK */}
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-gray-400 hover:text-white mb-6"
      >
        ← Back to enquiries
      </button>

      {/* HEADER */}
      <h1
        className="text-2xl font-semibold mb-2
        bg-gradient-to-r from-[#FF8F00] to-[#E53935]
        bg-clip-text text-transparent"
      >
        {enquiry.name}
      </h1>

      <p className="text-gray-400">{enquiry.email}</p>
      <p className="text-gray-400 mb-8">{enquiry.phone}</p>

      {/* SUBJECT */}
      <div className="mb-6">
        <p className="text-sm text-gray-500 mb-1">Subject</p>
        <p className="text-lg">{enquiry.subject}</p>
      </div>

      {/* MESSAGE */}
      <div>
        <p className="text-sm text-gray-500 mb-2">Message</p>
        <p className="leading-relaxed text-gray-300 whitespace-pre-line">
          {enquiry.message}
        </p>
      </div>

      <p className="text-xs text-gray-500 mt-10">
        Received on {new Date(enquiry.createdAt).toLocaleString()}
      </p>
    </div>
  );
};

export default EnquiryDetail;
