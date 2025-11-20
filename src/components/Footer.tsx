import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-teal-400 mb-4">Afroza A. Naznin</h3>
            <p className="text-gray-400 leading-relaxed">
              Computer Engineering student passionate about building innovative solutions
              through technology.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {['Home', 'About', 'Skills', 'Experience', 'Resume', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block text-gray-400 hover:text-teal-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="space-y-2">
              <a
                href="mailto:afroza.naznin@example.com"
                className="block text-gray-400 hover:text-teal-400 transition-colors"
              >
                Email
              </a>
              <a
                href="https://linkedin.com/in/afroza-naznin"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-teal-400 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/afroza-naznin"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-teal-400 transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center">
            © {currentYear} Afroza Akter Naznin. Made with{' '}
            <Heart size={16} className="mx-1 text-red-500 fill-current" /> and passion for
            technology.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
