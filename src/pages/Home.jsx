import { Contact as ContactIcon } from "lucide-react"; // ✅ Ganti nama agar tidak bentrok
import About from "../components/About";
import HomeC from "../components/HomeC";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Contact from "../components/Contact"; // ✅ Komponen Contact kamu
import Footer from "../components/Footer";
import Skill from "../components/Skill";

const Home = () => {
  return (
    <>
      <Navbar />
      <HomeC />
      <About />
      <Skill/>
      <Projects />
      <Contact />
      <Footer/>
     
    </>
  );
};

export default Home;
