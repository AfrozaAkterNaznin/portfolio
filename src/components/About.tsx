import { User, GraduationCap, BookOpen } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center mb-4">
              <User className="text-teal-600 mr-3" size={28} />
              <h3 className="text-2xl font-semibold text-gray-900">Introduction</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              I'm a dedicated Computer Engineering student with a passion for creating
              innovative technological solutions. My journey in tech has been driven by
              curiosity and a desire to solve real-world problems through code.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center mb-4">
              <GraduationCap className="text-teal-600 mr-3" size={28} />
              <h3 className="text-2xl font-semibold text-gray-900">Academic Background</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Currently pursuing my degree in Computer Engineering, I have developed a
              strong foundation in software development, data structures, and algorithms.
              My academic journey has equipped me with both theoretical knowledge and
              practical skills.
            </p>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="flex items-center mb-4">
            <BookOpen className="text-teal-600 mr-3" size={28} />
            <h3 className="text-2xl font-semibold text-gray-900">Research & Interests</h3>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            My research interests lie at the intersection of machine learning and practical
            applications. I am particularly fascinated by deep learning architectures,
            especially Convolutional Neural Networks (CNNs), and their applications in
            computer vision and pattern recognition.
          </p>
          <p className="text-gray-700 leading-relaxed">
            I'm passionate about exploring how machine learning can be applied to solve
            complex problems in data mining and predictive analytics. Through my academic
            projects and thesis work, I've gained hands-on experience in developing
            end-to-end machine learning solutions, from data preprocessing to model
            deployment. I continuously strive to bridge the gap between cutting-edge
            research and real-world applications.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
