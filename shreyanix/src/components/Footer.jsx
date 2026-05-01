import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaWhatsapp,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#0F172A] pt-24">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-10">

        {/* ================= TOP FOOTER ================= */}
        <div className="grid gap-10 md:grid-cols-4 pb-16">

          {/* Logo & About */}
          <div>
            <Link to="/">
              <img
                src={logo}
                alt="ShreyaNix Solutions Logo"
                className="h-24 md:h-28 mb-5 cursor-pointer"
              />
            </Link>

            <p className="text-[17px] md:text-[18px] text-gray-200 leading-relaxed">
              ShreyaNix Solutions is a modern IT services and consulting company
              helping businesses build scalable, secure, and future-ready
              digital products.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[18px] font-semibold text-white mb-4">
              Quick Links
            </h4>

            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Careers", path: "/career" },
                { name: "Blogs", path: "/blogs" },
                { name: "Contact", path: "/contact" },
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    to={item.path}
                    className="
                      group relative inline-block
                      text-[17px] md:text-[18px]
                      text-gray-200
                      origin-left
                      transition-transform duration-300
                      hover:scale-[1.06]
                    "
                  >
                    {item.name}

                    {/* Underline */}
                    <span
                      className="
                        absolute left-0 -bottom-1
                        h-[2px] w-0
                        bg-gradient-to-r from-[#FF8F00] to-[#E53935]
                        transition-all duration-300
                        group-hover:w-full
                      "
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[18px] font-semibold text-white mb-4">
              Our Services
            </h4>

            <ul className="space-y-2">
              {[
              { name: "Website Development", path: "/services", id: "web-development" },
{ name: "Mobile App Development", path: "/services", id: "mobile-app" },
{ name: "Maintenance & Support", path: "/services", id: "maintenance" },
{ name: "UI / UX Design", path: "/services", id: "ui-ux" },
{ name: "Cloud Infrastructure", path: "/services", id: "cloud" },
{ name: "SEO & Digital Marketing", path: "/services", id: "seo" },
              ].map((service, i) => (
                <li key={i}>
                  <Link
                    to={service.path}
                    state={{ scrollTo: service.id }}
                    className="
                      group relative inline-block
                      text-[17px] md:text-[18px]
                      text-gray-200
                      origin-left
                      transition-transform duration-300
                      hover:scale-[1.06]
                    "
                  >
                    {service.name}

                    {/* Underline */}
                    <span
                      className="
                        absolute left-0 -bottom-1
                        h-[2px] w-0
                        bg-gradient-to-r from-[#FF8F00] to-[#E53935]
                        transition-all duration-300
                        group-hover:w-full
                      "
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info + Social */}
          <div>
            <h4 className="text-[18px] font-semibold text-white mb-4">
              Contact Info
            </h4>

            {/* Contact Info (Scale + Underline ENABLED) */}
            <ul className="space-y-3 mb-6">
              {[
                { icon: <Mail size={18} />, text: "contact@shreyanix.com" },
                { icon: <Phone size={18} />, text: "+91 6398452846" },
                { icon: <MapPin size={18} />, text: "Uttar Pradesh" },
              ].map((item, i) => (
                <li
                  key={i}
                  className="
                    group relative flex items-center gap-3
                    text-[17px] md:text-[18px]
                    text-gray-200
                    origin-left
                    transition-transform duration-300
                    hover:scale-[1.06]
                  "
                >
                  {item.icon}
                  {item.text}

                  {/* Underline */}
                  <span
                    className="
                      absolute left-0 -bottom-1
                      h-[2px] w-0
                      bg-gradient-to-r from-[#FF8F00] to-[#E53935]
                      transition-all duration-300
                      group-hover:w-full
                    "
                  />
                </li>
              ))}
            </ul>

            {/* Social Media (MODERN ICONS — NO UNDERLINE) */}
            <div className="flex items-center gap-4">

              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className="
                  w-12 h-12
                  rounded-full
                  bg-white
                  flex items-center justify-center
                  text-[#25D366]
                  origin-left
                  transition-all duration-300
                  hover:scale-110
                  hover:shadow-xl
                "
              >
                <FaWhatsapp size={20} />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="
                  w-12 h-12
                  rounded-full
                  bg-white
                  flex items-center justify-center
                  text-[#E1306C]
                  origin-left
                  transition-all duration-300
                  hover:scale-110
                  hover:shadow-xl
                "
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
                className="
                  w-12 h-12
                  rounded-full
                  bg-white
                  flex items-center justify-center
                  text-black
                  origin-left
                  transition-all duration-300
                  hover:scale-110
                  hover:shadow-xl
                "
              >
                <FaXTwitter size={18} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="
                  w-12 h-12
                  rounded-full
                  bg-white
                  flex items-center justify-center
                  text-[#0A66C2]
                  origin-left
                  transition-all duration-300
                  hover:scale-110
                  hover:shadow-xl
                "
              >
                <FaLinkedinIn size={20} />
              </a>

            </div>
          </div>
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="border-t border-white/10 py-7 flex flex-col md:flex-row items-center justify-between gap-5">

          <p className="text-[15px] md:text-[16px] text-gray-200">
            © {new Date().getFullYear()} ShreyaNix Solutions. All Rights Reserved.
          </p>

          {/* CTA Button */}
          <Link
            to="/contact"
            className="
              group relative overflow-hidden
              px-7 py-3 rounded-full
              border border-white/20
              text-[17px]
              text-white
              transition-all duration-300
            "
          >
            <span
              className="
                absolute inset-0
                bg-gradient-to-r from-[#FF8F00] to-[#E53935]
                translate-x-[-100%]
                group-hover:translate-x-0
                transition-transform duration-500
              "
            />

            <span className="relative z-10">
              Get Free Consultation
            </span>
          </Link>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
