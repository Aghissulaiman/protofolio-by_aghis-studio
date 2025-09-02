import project1 from '../assets/Image/Project1.png';
import project2 from '../assets/Image/Project2.png';
import project3 from '../assets/Image/Project3.png';
import project4 from '../assets/Image/Project4.png';
import project5 from '../assets/Image/Project5.png';
import project6 from '../assets/Image/Project6.png';
import project7 from '../assets/Image/Project7.png';
import project8 from '../assets/Image/Project8.png';
import project9 from '../assets/Image/Project9.png';

function Projects() {
  const projects = [
    {
      title: 'Tecno Shop',
      description: 'E-commerce alat elektronik dengan React & Tailwind.',
      image: project1,
      link: '#',
    },
    {
      title: 'e-Camer',
      description: 'Sistem kamera online berbasis web untuk monitoring.',
      image: project2,
      link: '#',
    },
    {
      title: 'Portofolio Pribadi',
      description: 'Website personal bertema neon untuk profil & karya.',
      image: project3,
      link: '#',
    },
    {
      title: 'Dashboard Admin UI',
      description: 'Dashboard modern pakai chart, filter, dan dark mode.',
      image: project4,
      link: '#',
    },
    {
      title: 'ToDo List App',
      description: 'Aplikasi mencatat tugas harian berbasis React Hooks.',
      image: project5,
      link: '#',
    },
    {
      title: 'Login Page UI',
      description: 'UI login & register yang responsif dan stylish.',
      image: project6,
      link: '#',
    },
    {
      title: 'Landing Page Produk',
      description: 'Landing page profesional untuk promosi produk digital.',
      image: project7,
      link: '#',
    },
    {
      title: 'Blog App',
      description: 'Web blog dengan fitur posting, komen, dan pencarian.',
      image: project8,
      link: '#',
    },
    {
      title: 'Weather App',
      description: 'Menampilkan cuaca real-time dengan OpenWeather API.',
      image: project9,
      link: '#',
    },
  ];

  return (
    <section className="min-h-screen bg-[#0f0f0f] text-white px-6 py-20">
      <h2 className="text-4xl md:text-6xl font-extrabold text-blue-400 drop-shadow-[0_0_10px_#3b82f6] text-center mb-12">
        Proyek Saya
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-[#1a1a1a] rounded-xl overflow-hidden shadow-lg border border-gray-800 hover:border-blue-500 transition hover:shadow-blue-400/40 hover:scale-[1.03]"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-blue-400 drop-shadow-[0_0_5px_#3b82f6] mb-2">
                {project.title}
              </h3>
              <p className="text-gray-300 text-sm mb-4">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-blue-400 hover:text-white hover:bg-blue-500 transition px-4 py-2 text-sm border border-blue-400 rounded-md"
              >
                Lihat Proyek
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
