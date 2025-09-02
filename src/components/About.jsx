function About() {
  return (
    <section className="relative min-h-screen bg-[#0f0f0f] text-white px-6 py-20 flex items-center justify-center">
      <div className="relative z-10 backdrop-blur-md bg-black/30 p-8 rounded-2xl shadow-2xl max-w-4xl text-center animate-fade-in">
        <h2 className="text-4xl md:text-6xl font-extrabold text-blue-400 drop-shadow-[0_0_15px_#3b82f6] font-mono mb-6">
          Tentang Saya
        </h2>
        <p className="text-base md:text-lg text-gray-300 font-mono leading-loose">
          Halo! Saya <span className="text-blue-400 font-bold">Aghis Sulaiman</span>, seorang Frontend Developer yang sangat antusias terhadap dunia web development, khususnya desain antarmuka yang interaktif dan modern. Kecintaan saya terhadap teknologi berawal sejak SMK, di mana saya mulai belajar HTML dan CSS secara otodidak sebelum akhirnya jatuh cinta pada <span className="text-blue-300">JavaScript</span> dan <span className="text-blue-300">React</span>.
          <br /><br />
          Saat ini saya fokus membangun website yang tidak hanya responsif, tetapi juga menyenangkan untuk digunakan. Saya percaya bahwa desain bukan hanya soal estetika, tapi juga tentang bagaimana pengguna merasa saat mengakses produk kita.
          <br /><br />
          Saya terbiasa menggunakan stack seperti <span className="text-blue-300">React + Vite</span>, <span className="text-blue-300">Tailwind CSS</span>, dan <span className="text-blue-300">Figma</span> untuk desain UI. Saya juga sedang mendalami bidang <span className="text-blue-400 font-semibold">UI/UX</span> agar bisa menciptakan solusi digital yang lebih matang secara fungsional dan visual.
          <br /><br />
          Di luar coding, saya suka mendesain, membaca artikel teknologi, dan menonton video tentang pengembangan diri. Visi saya adalah menjadi developer yang tidak hanya handal secara teknis, tapi juga mampu bekerja dalam tim dan terus belajar teknologi baru.
          <br /><br />
          <span className="text-blue-400 font-semibold">Terima kasih sudah berkunjung ke portofolio saya!</span> 🚀
        </p>
      </div>
    </section>
  );
}

export default About;
