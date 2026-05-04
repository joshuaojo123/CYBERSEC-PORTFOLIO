export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      color: 'from-blue-500 to-blue-600',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Responsive Design']
    },
    {
      title: 'Backend Development',
      color: 'from-cyan-500 to-cyan-600',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication (JWT)', 'Database Design']
    },
    {
      title: 'Database & Tools',
      color: 'from-purple-500 to-purple-600',
      skills: ['MongoDB', 'EJS Templating', 'SQL', 'Git & GitHub', 'VS Code', 'Postman']
    },
    {
      title: 'Cybersecurity',
      color: 'from-pink-500 to-pink-600',
      skills: ['Network Security', 'Ethical Hacking', 'Linux/Bash', 'Wireshark', 'Cisco Packet Tracer', 'Vulnerability Assessment']
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-100 dark:bg-slate-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Technical <span className="bg-gradient-to-r from-blue-600 dark:from-blue-400 to-cyan-600 dark:to-cyan-400 bg-clip-text text-transparent">Skills</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition duration-300 overflow-hidden"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition duration-300`}></div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className={`text-xl font-semibold mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.title}
                </h3>

                <ul className="space-y-3">
                  {category.skills.map((skill, idx) => (
                    <li key={idx} className="flex items-center text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition duration-300">
                      <span className={`w-2 h-2 rounded-full mr-3 bg-gradient-to-r ${category.color}`}></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${category.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-white dark:bg-slate-900 rounded-lg p-8 border border-slate-300 dark:border-slate-700 transition-colors duration-300">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Learning & Development</h3>
          <p className="text-slate-700 dark:text-slate-400 mb-4">
            I'm constantly learning and staying updated with the latest technologies and security practices. Currently focusing on:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3">→</span>
              <span className="text-slate-700 dark:text-slate-300">Advanced cloud security architecture (AWS, Azure)</span>
            </div>
            <div className="flex items-start">
              <span className="text-cyan-600 dark:text-cyan-400 mr-3">→</span>
              <span className="text-slate-700 dark:text-slate-300">API security and OWASP Top 10 prevention</span>
            </div>
            <div className="flex items-start">
              <span className="text-blue-600 dark:text-blue-400 mr-3">→</span>
              <span className="text-slate-700 dark:text-slate-300">DevSecOps practices and CI/CD pipeline security</span>
            </div>
            <div className="flex items-start">
              <span className="text-cyan-600 dark:text-cyan-400 mr-3">→</span>
              <span className="text-slate-700 dark:text-slate-300">Full-stack application development optimization</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
