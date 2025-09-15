// src/components/Footer.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  const location = useLocation();

  // Define your navigation links
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/committees", label: "Committees" },
    { path: "/schedule", label: "Schedule" },
    { path: "/register", label: "Register" },
  ];

  // Filter out the current page
  const filteredLinks = navLinks.filter(
    (link) => link.path !== location.pathname
  );

  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold mb-4">CMRCET MUN 2025</h3>
            <p className="text-gray-400 mb-4">
              Empowering young minds to become global leaders through diplomacy
              and debate.
            </p>
            <div className="flex space-x-4">
              {/* Social Media Icons */}
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                <FaTwitter />
              </a>
              <a
                href="https://www.instagram.com/cmrcet_mun/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {filteredLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info with Secretariat */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li>Email: mun@cmrcet.org</li>
              <li>
                Name: TBD <br />
                Phone: +91 987654321
              </li>
              <li>
                Name: TBD <br />
                Phone: +91 789654321
              </li>
            </ul>
          </div>

          {/* Find Us (Map) */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Find Us</h4>
            <div className="rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7744.738180042269!2d78.48241899230044!3d17.600702883292936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb850bb545e95b%3A0x4367e509f5ff38e5!2sCMR%20College%20of%20Engineering%20%26%20Technology%2C%20Hyderabad%20(CMRCET%2FCMRK)!5e1!3m2!1sen!2sin!4v1757951810604!5m2!1sen!2sin"
                width="100%"
                height="150"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="CMRCET Location"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-zinc-800 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 CMRCET MUN. All rights reserved. | Designed with ❤️ by CMRCET
            Students
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
