export default function Experience() {
  const experiences = [
    {
      id: 1,
      title: 'Cybersecurity Fundamentals',
      organization: 'Self-Study & Hands-on Labs',
      period: '2023 - Present',
      description: 'Comprehensive study of network security, penetration testing, and ethical hacking principles. Completed multiple labs and practical exercises.',
      highlights: [
        'Completed Cisco CCNA basics and networking fundamentals',
        'Hands-on experience with Wireshark and network analysis',
        'Cisco Packet Tracer network simulations and configurations'
      ]
    },
    {
      id: 2,
      title: 'Full-Stack Web Development',
      organization: 'Self-Paced Learning',
      period: '2022 - Present',
      description: 'Building production-ready web applications using modern technologies. Focus on secure coding practices and scalable architecture.',
      highlights: [
        'Proficiency in MERN stack (MongoDB, Express, React, Node.js)',
        'Implemented JWT-based authentication systems',
        'Developed RESTful APIs and responsive frontend applications'
      ]
    },
    {
      id: 3,
      title: 'Linux & System Administration',
      organization: 'Practical Learning',
      period: '2023 - Present',
      description: 'Deep dive into Linux systems, command-line tools, and bash scripting. Understanding system security and hardening principles.',
      highlights: [
        'Proficiency in Linux environments (Ubuntu, CentOS)',
        'Advanced bash scripting for automation and security tools',
        'System user management and file permission security'
      ]
    },
    {
      id: 4,
      title: 'Web Application Security',
      organization: 'Independent Projects',
      period: '2024 - Present',
      description: 'Focused study of OWASP Top 10, input validation, SQL injection prevention, and secure password handling.',
      highlights: [
        'Implemented security best practices in personal projects',
        'Understanding of common web vulnerabilities',
        'Secure coding patterns and vulnerability remediation'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-100 dark:bg-slate-800 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Learning <span className="bg-gradient-to-r from-blue-600 dark:from-blue-400 to-cyan-600 dark:to-cyan-400 bg-clip-text text-transparent">Journey</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 dark:from-blue-500 to-cyan-600 dark:to-cyan-500"></div>

          {/* Timeline items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={exp.id} className={`relative ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-12">
                  <div className="w-4 h-4 bg-blue-600 dark:bg-blue-500 rounded-full ring-4 ring-slate-100 dark:ring-slate-800 border-2 border-cyan-600 dark:border-cyan-400"></div>
                </div>

                {/* Content */}
                <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                  <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition duration-300">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{exp.title}</h3>
                      <span className="text-xs px-3 py-1 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 rounded-full">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-blue-600 dark:text-blue-400 font-semibold mb-3">{exp.organization}</p>
                    <p className="text-slate-700 dark:text-slate-400 mb-4">{exp.description}</p>

                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start text-slate-700 dark:text-slate-300 text-sm">
                          <span className="text-cyan-600 dark:text-cyan-400 mr-2 mt-1">✓</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-r from-blue-100 dark:from-blue-900/30 to-cyan-100 dark:to-cyan-900/30 rounded-lg p-8 border border-blue-300 dark:border-blue-500/30 transition-colors duration-300">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Current Focus</h3>
          <p className="text-slate-700 dark:text-slate-300 mb-4">
            I'm dedicated to becoming a well-rounded security professional who can build and protect applications. My approach combines:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h4 className="text-blue-700 dark:text-blue-400 font-semibold mb-2">🔒 Security First</h4>
              <p className="text-slate-700 dark:text-slate-400 text-sm">Implementing security from the design phase through deployment</p>
            </div>
            <div>
              <h4 className="text-cyan-700 dark:text-cyan-400 font-semibold mb-2">⚙️ Continuous Learning</h4>
              <p className="text-slate-700 dark:text-slate-400 text-sm">Staying updated with emerging threats and best practices</p>
            </div>
            <div>
              <h4 className="text-blue-700 dark:text-blue-400 font-semibold mb-2">🚀 Practical Application</h4>
              <p className="text-slate-700 dark:text-slate-400 text-sm">Hands-on projects demonstrating real-world implementations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
