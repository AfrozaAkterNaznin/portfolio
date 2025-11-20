import { Code2, Database, Brain, GitBranch } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code2 size={32} />,
      title: 'Full-Stack Development',
      skills: ['MERN Stack', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    },
    {
      icon: <Brain size={32} />,
      title: 'Machine Learning & AI',
      skills: ['Python', 'Machine Learning', 'CNN', 'Deep Learning', 'Data Mining'],
    },
    {
      icon: <Database size={32} />,
      title: 'Database & Backend',
      skills: ['SQL', 'MongoDB', 'RESTful APIs', 'Database Design'],
    },
    {
      icon: <GitBranch size={32} />,
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-6">
                <div className="text-teal-600 mr-4">{category.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-gradient-to-r from-teal-50 to-blue-50 text-gray-700 rounded-lg text-sm font-medium border border-teal-100 hover:border-teal-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
