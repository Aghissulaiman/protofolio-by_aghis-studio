import bgHome from '../assets/Image/Beground-HomeC.jpg';

function HomeC() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center text-white flex items-center justify-center px-6"
      style={{ backgroundImage: `url(${bgHome})` }}
    >
      {/* Overlay hitam transparan */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      {/* Konten teks dengan efek neon dan latar blur */}
      <div className="relative z-10 text-center backdrop-blur-md bg-black/20 p-8 rounded-2xl shadow-xl animate-fade-in">
        <h2 className="text-4xl md:text-6xl font-bold text-blue-400 drop-shadow-[0_0_15px_#3b82f6] font-mono mb-4">
          Halo, Saya Aghis
        </h2>
        <p className="text-lg md:text-xl text-gray-300 font-light font-mono max-w-2xl mx-auto">
          Frontend Developer yang membangun UI bergaya neon modern. 
          Mahir menggunakan React, Tailwind, dan Vite untuk menciptakan web interaktif dan stylish.
        </p>
      </div>
    </section>
  );
}

export default HomeC;
