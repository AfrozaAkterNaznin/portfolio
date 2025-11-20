import { Download, FileText } from 'lucide-react';

const Resume = () => {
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
      id="resume"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Resume</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
        </div>

        <div className="bg-white rounded-2xl p-12 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-teal-100 to-blue-100 p-6 rounded-full">
              <FileText size={64} className="text-teal-600" />
            </div>
          </div>

          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Download My Resume
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Get a comprehensive overview of my educational background, technical skills,
            projects, and experience. Available in PDF format for your convenience.
          </p>

          <button
            onClick={handleDownloadResume}
            className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-teal-600 to-blue-600 text-white font-medium rounded-lg hover:from-teal-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <Download size={24} className="mr-3" />
            Download Resume (PDF)
          </button>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-teal-600 mb-2">4+</p>
                <p className="text-sm text-gray-600">Years of Study</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-teal-600 mb-2">10+</p>
                <p className="text-sm text-gray-600">Projects</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-teal-600 mb-2">8+</p>
                <p className="text-sm text-gray-600">Technologies</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-teal-600 mb-2">100%</p>
                <p className="text-sm text-gray-600">Dedication</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
