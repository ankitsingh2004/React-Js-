import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo";

function Footer() {
  return (
    <section className="relative overflow-hidden py-10 bg-gray-400 border border-t-2 border-t-black">
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="m-6 flex flex-wrap">
          <div className="w-full p-6 md:w-1/2 lg:w-5/12">
            <div className="flex h-full flex-col justify-between">
              <div className="mb-4 inline-flex items-center">
                <Logo width="100px" />
              </div>
              <p className="text-sm text-gray-600">
                &copy; Copyright 2025. All rights reserved by DevUI.
              </p>
            </div>
          </div>

          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div className="h-full">
              <h3 className="tracking-px mb-4 text-xs font-semibold uppercase text-gray-500">
                Company
              </h3>
              <ul>
                <li className="mb-2">
                  <Link to="/" className="text-base font-medium text-gray-900 hover:text-gray-700">
                    Features
                  </Link>
                </li>
                <li className="mb-2">
                  <Link to="/" className="text-base font-medium text-gray-900 hover:text-gray-700">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="w-full p-6 md:w-1/2 lg:w-2/12">
            <div className="h-full">
              <h3 className="tracking-px mb-4 text-xs font-semibold uppercase text-gray-500">
                Support
              </h3>
              <ul>
                <li className="mb-2">
                  <Link to="/" className="text-base font-medium text-gray-900 hover:text-gray-700">
                    Help
                  </Link>
                </li>
                <li className="mb-2">
                  <Link to="/" className="text-base font-medium text-gray-900 hover:text-gray-700">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="w-full p-6 md:w-1/2 lg:w-3/12">
            <div className="h-full">
              <h3 className="tracking-px mb-4 text-xs font-semibold uppercase text-gray-500">
                Legal
              </h3>
              <ul>
                <li className="mb-2">
                  <Link to="/terms" className="text-base font-medium text-gray-900 hover:text-gray-700">
                    Terms & Conditions
                  </Link>
                </li>
                <li className="mb-2">
                  <Link to="/privacy" className="text-base font-medium text-gray-900 hover:text-gray-700">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Footer;