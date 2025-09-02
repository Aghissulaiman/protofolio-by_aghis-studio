import {
  Github,
  Linkedin,
  Mail,
  Figma,
  Instagram
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300 px-8 py-16 font-mono border-t border-blue-500">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-blue-400 drop-shadow-[0_0_10px_#3b82f6]">
            Aghis Sulaiman
          </h2>
          <p className="text-sm text-gray-400">
            Frontend Developer | UI Designer | Pelajar
          </p>
          <p className="text-sm text-gray-500">
            Fokus pada pengalaman pengguna & desain antarmuka modern.
          </p>
        </div>

        {/* Navigation */}
        <div className="space-y-3">
          <h3 className="text-lg text-blue-400 font-semibold mb-2">
            Navigasi
          </h3>
          <ul className="space-y-1 text-sm">
            <li><a href="#home" className="hover:text-blue-400">Beranda</a></li>
            <li><a href="#about" className="hover:text-blue-400">Tentang Saya</a></li>
            <li><a href="#projects" className="hover:text-blue-400">Proyek</a></li>
            <li><a href="#contact" className="hover:text-blue-400">Kontak</a></li>
          </ul>
        </div>

        {/* Media Sosial */}
        <div className="space-y-4">
          <h3 className="text-lg text-blue-400 font-semibold mb-2">
            Terhubung
          </h3>
          <div className="flex space-x-4">
            <a href="https://github.com/aghis-sulaiman" target="_blank" rel="noreferrer">
              <Github className="w-6 h-6 text-gray-300 hover:text-blue-400 transition drop-shadow-[0_0_5px_#3b82f6]" />
            </a>
            <a href="https://www.linkedin.com/in/aghis-sulaiman" target="_blank" rel="noreferrer">
              <Linkedin className="w-6 h-6 text-gray-300 hover:text-blue-400 transition drop-shadow-[0_0_5px_#3b82f6]" />
            </a>
            <a href="mailto:aghis@example.com">
              <Mail className="w-6 h-6 text-gray-300 hover:text-blue-400 transition drop-shadow-[0_0_5px_#3b82f6]" />
            </a>
            <a href="https://www.figma.com/@aghis" target="_blank" rel="noreferrer">
              <Figma className="w-6 h-6 text-gray-300 hover:text-blue-400 transition drop-shadow-[0_0_5px_#3b82f6]" />
            </a>
            <a href="https://www.instagram.com/aghis.sulaiman" target="_blank" rel="noreferrer">
              <Instagram className="w-6 h-6 text-gray-300 hover:text-blue-400 transition drop-shadow-[0_0_5px_#3b82f6]" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="text-center mt-12 border-t border-blue-800 pt-6 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Aghis Sulaiman. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
