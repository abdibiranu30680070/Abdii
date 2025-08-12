import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold mb-2">Abdi Biranu</h3>
            <p className="text-slate-400">Software Engineering Student | Full-Stack Developer</p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-slate-400 mb-2">
              © {new Date().getFullYear()} Abdi Biranu. All rights reserved.
            </p>
            <p className="text-sm text-slate-500">
              Made with ❤️ using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;