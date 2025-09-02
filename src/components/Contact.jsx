import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative min-h-screen bg-[#0f0f0f] text-white px-6 py-20 flex items-center justify-center"
    >
      <div className="relative z-10 backdrop-blur-md bg-black/30 p-8 rounded-2xl shadow-2xl max-w-4xl w-full text-center animate-fade-in">
        <h2 className="text-4xl md:text-6xl font-extrabold text-blue-400 drop-shadow-[0_0_15px_#3b82f6] font-mono mb-6">
          Kontak Saya
        </h2>
        <p className="text-base md:text-lg text-gray-300 font-mono leading-loose mb-10">
          Tertarik untuk bekerja sama atau sekadar menyapa? Jangan ragu untuk menghubungi saya melalui kontak di bawah ini. Saya selalu terbuka untuk peluang baru, diskusi, atau kolaborasi seru.
        </p>

        <div className="grid md:grid-cols-3 gap-6 text-sm md:text-base mb-12 font-mono">
          <div className="flex flex-col items-center">
            <Mail className="w-8 h-8 text-blue-400 mb-2 drop-shadow-[0_0_10px_#3b82f6]" />
            <p className="text-gray-300">aghis@example.com</p>
          </div>
          <div className="flex flex-col items-center">
            <Phone className="w-8 h-8 text-blue-400 mb-2 drop-shadow-[0_0_10px_#3b82f6]" />
            <p className="text-gray-300">+62 812-3456-7890</p>
          </div>
          <div className="flex flex-col items-center">
            <MapPin className="w-8 h-8 text-blue-400 mb-2 drop-shadow-[0_0_10px_#3b82f6]" />
            <p className="text-gray-300">Palembang, Indonesia</p>
          </div>
        </div>

        <form className="grid gap-4 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Nama kamu"
            className="p-3 rounded-lg bg-black/40 border border-blue-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 font-mono"
          />
          <input
            type="email"
            placeholder="Email kamu"
            className="p-3 rounded-lg bg-black/40 border border-blue-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 font-mono"
          />
          <textarea
            rows="4"
            placeholder="Pesan kamu"
            className="p-3 rounded-lg bg-black/40 border border-blue-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 font-mono"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg transition font-bold font-mono drop-shadow-[0_0_10px_#3b82f6]"
          >
            Kirim Pesan 
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
