import { Briefcase, GraduationCap, FileText, Brain } from 'lucide-react';

const Experience = () => {
  const timeline = [
    {
      icon: <GraduationCap size={24} />,
      type: 'Education',
      title: 'Bachelor of Science in Computer Engineering',
      organization: 'University',
      period: '2020 - Present',
      description:
        'Pursuing a comprehensive degree in Computer Engineering with focus on software development, algorithms, and machine learning. Maintaining strong academic performance while actively participating in technical projects.',
      color: 'bg-blue-500',
    },
    {
      icon: <FileText size={24} />,
      type: 'Research',
      title: 'Undergraduate Thesis',
      organization: 'Department of Computer Engineering',
      period: '2024 - Present',
      description:
        'Working on a thesis project focused on machine learning applications, specifically implementing Convolutional Neural Networks for image classification and pattern recognition. Conducting extensive research in data preprocessing, model optimization, and performance evaluation.',
      color: 'bg-teal-500',
    },
    {
      icon: <Briefcase size={24} />,
      type: 'Experience',
      title: 'Full-Stack Development Projects',
      organization: 'Academic & Personal Projects',
      period: '2022 - Present',
      description:
        'Developed multiple web applications using the MERN stack, focusing on responsive design, user experience, and efficient backend architecture. Built RESTful APIs and integrated various third-party services.',
      color: 'bg-purple-500',
    },
    {
      icon: <Brain size={24} />,
      type: 'Research',
      title: 'Machine Learning Projects',
      organization: 'Academic Research',
      period: '2023 - Present',
      description:
        'Implemented various machine learning models for classification and prediction tasks. Worked extensively with Python libraries including TensorFlow, Keras, and scikit-learn. Applied CNN architectures for computer vision tasks.',
      color: 'bg-indigo-500',
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Title Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
        </div>

        {/* Timeline Body */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-teal-200 via-blue-200 to-purple-200"></div>

          {timeline.map((item, index) => (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row mb-16 ${
                index % 2 === 0
                  ? 'md:justify-start md:text-right'
                  : 'md:justify-end md:text-left'
              }`}
            >
              {/* Card Container */}
              <div className="md:w-1/2 p-4">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                  
                  {/* Icon & Type */}
                  <div className="flex items-center mb-4 md:justify-start md:flex-row-reverse md:space-x-reverse space-x-3">
                    <div className={`${item.color} text-white p-3 rounded-lg`}>
                      {item.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-500">{item.type}</span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-teal-600 font-medium mb-1">{item.organization}</p>
                  <p className="text-sm text-gray-500 mb-4">{item.period}</p>
                  <p className="text-gray-700 leading-relaxed">{item.description}</p>
                </div>
              </div>

              {/* Timeline Dot */}
              <div className="hidden md:block absolute left-1/2 top-10 transform -translate-x-1/2 w-5 h-5 bg-teal-600 rounded-full border-4 border-white shadow-lg"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
