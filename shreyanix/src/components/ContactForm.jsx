import { useState } from "react";

import { sendContact } from "../services/api";

import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const ContactForm = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  const { fullName, email, phone, subject, message } = form;

  if (!fullName || !email || !phone || !subject || !message) {
    return setError("Please fill all fields");
  }

  try {
    setLoading(true);

    // 🔑 BACKEND-COMPATIBLE PAYLOAD
    const payload = {
      name: fullName,   // 🔥 IMPORTANT FIX
      email,
      phone,
      subject,
      message,
    };

    await sendContact(payload);

    setForm({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });

    setShowSuccess(true);
  } catch (err) {
    setError("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      <section className="py-20 px-4 bg-gradient-to-br from-[#3b6f72] via-[#2f5f63] to-[#244a4e]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 rounded-3xl overflow-hidden shadow-2xl">

          {/* LEFT INFO */}
          <div className="p-10 sm:p-12 text-[#f4f1ec] space-y-6">
            <h2 className="text-3xl sm:text-4xl font-semibold
              bg-gradient-to-r from-[#FF8F00] to-[#E53935]
              bg-clip-text text-transparent">
              Let’s get in touch
            </h2>

            <p className="text-[#e6e2da] leading-relaxed max-w-md">
              Have a question or business enquiry?
              Fill the form and our team will reach out shortly.
            </p>

            <div className="space-y-4">
              <Info icon="📍" text="India · IT Services Division" />
              <Info icon="✉️" text="contact@shreyanix.com" />
              <Info icon="📞" text="+91 XXXXX XXXXX" />
            </div>

            <div className="pt-4">
              <p className="font-medium mb-3">Connect with us</p>
              <div className="flex gap-4">
                <Social icon={<FaInstagram />} color="#E4405F" />
                <Social icon={<FaFacebookF />} color="#1877F2" />
                <Social icon={<FaLinkedinIn />} color="#0A66C2" />
                <Social icon={<FaTwitter />} color="#1DA1F2" />
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="bg-[#f7f3ee] p-10 sm:p-12">
            <h2 className="text-3xl font-semibold mb-8
              bg-gradient-to-r from-[#FF8F00] to-[#E53935]
              bg-clip-text text-transparent">
              Contact Us
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input label="Full Name" name="fullName" value={form.fullName} onChange={handleChange} />
              <Input label="Email" name="email" value={form.email} onChange={handleChange} />
              <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
              <Input label="Subject" name="subject" value={form.subject} onChange={handleChange} />
              <Textarea label="How can we help you?" name="message" value={form.message} onChange={handleChange} />

              {error && <p className="text-red-600 text-sm">{error}</p>}

              <button
                disabled={loading}
                className="group relative overflow-hidden
                px-10 py-3 rounded-full font-semibold text-white
                bg-gradient-to-r from-[#FF8F00] to-[#E53935]
                hover:shadow-xl transition-all duration-300"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {showSuccess && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur flex items-center justify-center px-4">
          <div className="bg-[#f7f3ee] rounded-2xl p-8 max-w-md w-full text-center shadow-xl">
            <div className="text-4xl mb-3">✅</div>
            <h3 className="text-xl font-semibold mb-2">Message Sent</h3>
            <p className="text-gray-600 mb-6">
              Thank you! Our team will contact you shortly.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="px-6 py-2 rounded-full
              bg-gradient-to-r from-[#FF8F00] to-[#E53935]
              text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

/* ====== SMALL COMPONENTS ====== */

const Input = ({ label, value, ...props }) => {
  const isFilled = value?.length > 0;
  return (
    <div className="relative group">
      <input {...props} value={value} placeholder=" "
        className="w-full rounded-full px-4 py-3 bg-[#fbf9f6] border border-[#d6cec3]" />
      <label className={`absolute left-4 px-1 bg-[#f7f3ee]
        ${isFilled ? "top-0 text-xs text-[#FF8F00]" : "top-1/2 -translate-y-1/2"}
        group-focus-within:top-0 group-focus-within:text-xs`}>
        {label}
      </label>
    </div>
  );
};

const Textarea = ({ label, value, ...props }) => {
  const isFilled = value?.length > 0;
  return (
    <div className="relative group">
      <textarea {...props} value={value} rows="4" placeholder=" "
        className="w-full rounded-2xl px-4 py-3 bg-[#fbf9f6] border border-[#d6cec3]" />
      <label className={`absolute left-4 px-1 bg-[#f7f3ee]
        ${isFilled ? "-top-2 text-xs text-[#FF8F00]" : "top-3"}
        group-focus-within:-top-2 group-focus-within:text-xs`}>
        {label}
      </label>
    </div>
  );
};

const Info = ({ icon, text }) => (
  <div className="flex items-center gap-3">
    <span>{icon}</span>
    <span>{text}</span>
  </div>
);

const Social = ({ icon, color }) => (
  <a href="#" className="w-11 h-11 flex items-center justify-center rounded-full bg-white hover:scale-110 transition" style={{ color }}>
    {icon}
  </a>
);

export default ContactForm;
