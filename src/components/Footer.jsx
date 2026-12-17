import React from "react";

function Footer() {
  return (
    <footer id="contact" className="border-t border-gray-800 bg-gray-950 px-4 py-12 text-white">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="mb-3 text-2xl font-semibold">Let's connect</h2>
        <p className="mb-6 text-gray-400">Interested in Python, AWS, backend engineering, or data platforms? Find me here.</p>
        <div className="flex flex-wrap justify-center gap-6">
          <a href="https://github.com/santosh843" target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-teal-200">GitHub</a>
          <a href="https://www.linkedin.com/in/sai-santosh-bankuru-9713a9169/" target="_blank" rel="noopener noreferrer" className="text-teal-300 hover:text-teal-200">LinkedIn</a>
        </div>
        <p className="mt-10 text-sm text-gray-500">© {new Date().getFullYear()} Sai Santosh. Built with React.</p>
      </div>
    </footer>
  );
}

export default Footer;
