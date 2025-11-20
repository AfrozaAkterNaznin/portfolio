import { Download, Mail } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Afroza_Akter_Naznin_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto text-center section-fade-in">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-4">
          Afroza Akter Naznin
        </h1>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-teal-600 mb-6">
          Computer Engineer
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Passionate about building innovative solutions through full-stack development
          and machine learning
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleDownloadResume}
            className="inline-flex items-center justify-center px-8 py-4 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <Download size={20} className="mr-2" />
            Download Resume
          </button>
          <button
            onClick={scrollToContact}
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-teal-600 font-medium rounded-lg border-2 border-teal-600 hover:bg-teal-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <Mail size={20} className="mr-2" />
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
