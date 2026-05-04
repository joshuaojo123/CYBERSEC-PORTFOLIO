export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">
          About <span className="bg-gradient-to-r from-blue-600 dark:from-blue-400 to-cyan-600 dark:to-cyan-400 bg-clip-text text-transparent">Me</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-slate-700 dark:text-slate-400 text-lg leading-relaxed">
              I'm a passionate Cybersecurity Analyst and Full-Stack Web Developer with a strong foundation in both security and software development. My journey began with a fascination for how systems work and a commitment to protecting them from threats.
            </p>

            <p className="text-slate-700 dark:text-slate-400 text-lg leading-relaxed">
              I specialize in building secure, scalable web applications while maintaining a deep understanding of network security, application vulnerability assessment, and ethical hacking principles. I believe in writing clean, maintainable code and implementing security best practices from the ground up.
            </p>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Focus Areas:</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3"></span>
                  Network Security & Penetration Testing
                </li>
                <li className="flex items-center text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full mr-3"></span>
                  Application Security & Secure Coding
                </li>
                <li className="flex items-center text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full mr-3"></span>
                  Full-Stack Web Development
                </li>
                <li className="flex items-center text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full mr-3"></span>
                  Cloud Security & Infrastructure
                </li>
              </ul>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 dark:from-blue-500/20 to-cyan-100 dark:to-cyan-500/20 rounded-lg p-8 border border-blue-300 dark:border-blue-500/30 backdrop-blur-sm transition-colors duration-300">
              <div className="space-y-8">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-900 dark:text-white font-semibold">Security Knowledge</span>
                    <span className="text-blue-600 dark:text-blue-400">40%</span>
                  </div>
                  <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-600 dark:from-blue-500 to-cyan-600 dark:to-cyan-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-900 dark:text-white font-semibold">Web Development</span>
                    <span className="text-blue-600 dark:text-blue-400">90%</span>
                  </div>
                  <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-600 dark:from-blue-500 to-cyan-600 dark:to-cyan-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-900 dark:text-white font-semibold">Linux & Bash</span>
                    <span className="text-blue-600 dark:text-blue-400">45%</span>
                  </div>
                  <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-600 dark:from-blue-500 to-cyan-600 dark:to-cyan-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-900 dark:text-white font-semibold">Problem Solving</span>
                    <span className="text-blue-600 dark:text-blue-400">65%</span>
                  </div>
                  <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-600 dark:from-blue-500 to-cyan-600 dark:to-cyan-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
