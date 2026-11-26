import React from "react";
export default function Footer() {
  return (
    <footer className="bg-orange-700 text-white text-center py-4 mt-12">
      © {new Date().getFullYear()} EduMotivate. All rights reserved.
    </footer>
  );
}
