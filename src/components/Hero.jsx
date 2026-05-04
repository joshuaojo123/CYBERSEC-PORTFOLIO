export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 relative overflow-hidden pt-16 transition-colors duration-300">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 dark:bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500 dark:bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-30 animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <div className="animate-fade-in-up">
          <p className="text-blue-600 dark:text-blue-400 text-lg font-semibold mb-4 mt-4">Welcome to My Portfolio</p>
       <div className="flex justify-center items-center">   <img  className="animate-pulse border-2 border-blue-600 w-32 h-32 rounded-full object-cover" src="src/WIN_20251218_16_27_23_Pro.jpg" alt="" /></div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Hi, I'm  <span className="bg-gradient-to-r from-blue-600 dark:from-blue-400 via-cyan-600 dark:via-cyan-400 to-blue-600 dark:to-blue-400 bg-clip-text text-transparent">Joshua Adekunle</span>
          </h1>

          <h2 className="text-xl sm:text-2xl lg:text-3xl text-slate-700 dark:text-slate-300 mb-6">
            Cybersecurity Analyst & Full-Stack Web Developer
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Securing systems and building scalable web solutions. Passionate about network security, ethical hacking, and creating robust applications with modern technologies.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#projects"
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-500 dark:to-cyan-500 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 dark:hover:from-blue-600 dark:hover:to-cyan-600 transition duration-300 transform hover:scale-105"
            >
              View My Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 font-semibold rounded-lg hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white transition duration-300"
            >
              Get in Touch
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="flex justify-center mt-8 animate-bounce">
            <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
