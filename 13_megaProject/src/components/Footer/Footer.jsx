import { Link } from "react-router-dom";
import { Logo } from "../logo";

function Footer() {
  return (
    <footer className="bg-gray-300 border-t-2 border-black">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <Logo width="120px" />

            <p className="text-sm leading-relaxed text-gray-700 max-w-xs">
              A modern blogging platform built to share ideas, stories, and
              knowledge with the world.
            </p>

            <p className="text-sm text-gray-600">
              © 2026 DevUI. All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-800">
              Company
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Features
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Pricing
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Affiliate Program
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Press Kit
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-800">
              Support
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Account
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Help Center
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Customer Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-800">
              Legal
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-gray-700 transition-all duration-200 hover:text-black hover:pl-1"
                >
                  Licensing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="mt-12 border-t border-gray-500 pt-6">
          <p className="text-center text-sm text-gray-600">
            Built with React, Appwrite & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;