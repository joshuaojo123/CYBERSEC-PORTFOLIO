export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Secure Auth System',
      description: 'A JWT-based authentication system with password hashing, token refresh, and role-based access control. Implements industry best practices for secure user authentication.',
      tech: ['Node.js', 'Express', 'MongoDB', 'JWT', 'bcrypt'],
      github: 'https://github.com',
      live: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Full-stack task management application with real-time updates, user authentication, and data persistence. Built with modern React hooks and Express API.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      github: 'https://github.com',
      live: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Network Simulation',
      description: 'Cisco Packet Tracer configuration for a realistic enterprise network with security policies, VLANs, and firewall rules. Demonstrates network design principles.',
      tech: ['Cisco Packet Tracer', 'Network Design', 'Security Policies'],
      github: 'https://github.com',
      live: '#',
      featured: true
    },
    {
      id: 4,
      title: 'Port Scanner Tool',
      description: 'Command-line security tool for network reconnaissance. Performs port scanning with service detection and generates detailed security reports.',
      tech: ['Python', 'Network Programming', 'Security Tools'],
      github: 'https://github.com',
      live: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Blog Platform',
      description: 'Multi-user blogging platform with Markdown support, comments, and user profiles. Implements secure file uploads and XSS protection.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'EJS'],
      github: 'https://github.com',
      live: '#',
      featured: false
    },
    {
      id: 6,
      title: 'Password Manager',
      description: 'Secure password management tool with AES encryption. Features password generation, strength analysis, and secure storage mechanisms.',
      tech: ['JavaScript', 'Encryption', 'Local Storage'],
      github: 'https://github.com',
      live: '#',
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          Featured <span className="bg-gradient-to-r from-blue-600 dark:from-blue-400 to-cyan-600 dark:to-cyan-400 bg-clip-text text-transparent">Projects</span>
        </h2>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {projects.filter(p => p.featured).map((project) => (
            <div
              key={project.id}
              className="group relative bg-slate-50 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition duration-300"
            >
              {/* Top accent */}
              <div className="h-1 bg-gradient-to-r from-blue-600 dark:from-blue-500 to-cyan-600 dark:to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{project.title}</h3>
                <p className="text-slate-700 dark:text-slate-400 mb-6 leading-relaxed">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-200 dark:bg-slate-700 text-blue-700 dark:text-blue-300 text-sm rounded-full border border-blue-400 dark:border-blue-500/30 hover:border-blue-600 dark:hover:border-blue-400 transition duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white transition duration-300 inline-flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                  <a
                    href={project.live}
                    className="px-4 py-2 bg-blue-600 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-700 transition duration-300"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Other Notable Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.filter(p => !p.featured).map((project) => (
            <div
              key={project.id}
              className="group bg-slate-50 dark:bg-slate-800 rounded-lg p-6 border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 transition duration-300"
            >
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{project.title}</h4>
              <p className="text-slate-700 dark:text-slate-400 text-sm mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.slice(0, 3).map((tech, idx) => (
                  <span key={idx} className="text-xs px-2 py-1 bg-slate-200 dark:bg-slate-700 text-blue-700 dark:text-blue-300 rounded">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <a href={project.github} className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm">
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
