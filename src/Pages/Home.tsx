import Header from "../components/Header/Header";
import UrlForm from "../components/UrlForm/UrlForm";
import AdsBanner from "../components/AdsBanner/AdsBanner";
import Premium from "../components/Premium/Premium";
import About from "../components/About/About";
import Features from "../components/Features/Features";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <UrlForm />
      <AdsBanner />
      <Premium />
      <About />
      <Features />
      <Footer />
    </div>
  );
};

export default Home;