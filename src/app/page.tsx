'use client';

export default function Home() {
  const portfolioProjects = [
    {
      name: "thoughts.jishjitsu",
      tech: "Next.js",
      desc: "Blog",
      url: "https://jishjitsu.me/"
    },
    {
      name: "Vedic.AI (In DEV)",
      tech: "Next.js, RAG",
      desc: "Therapy Bot, using vedic texts",
      url: "https://veficai.vercel.app/"
    },
    {
      name: "SattvaLife (In DEV)",
      tech: "Next.js, TypeScript, Stripe",
      desc: "E-commerce website",
      url: "https://sattvalife.vercel.app/"
    },
    {
      name: "Visual Aid for the Visually Impaired",
      tech: "React, Computer Vision, Firebase",
      desc: "Gesture based UI, VLMs",
      url: "https://github.com/jishjitsu/VisualAidForVisuallyImpaired-G36-PS24"
    },
    {
      name: "SOCaiL",
      tech: "Vue.js, Express, OpenWeather API",
      desc: "Social Media Wingman for creators",
      url: "https://github.com/jishjitsu/socAAil"
    },
    {
      name: "FundFlow",
      tech: "React Native, AI",
      desc: "Crowdfunding app to fund small businesses",
      url: "https://github.com/jishjitsu/FundFlow"
    },
  ];

  const links = [
    {
      name: "GitHub",
      url: "https://github.com/jishjitsu",
      desc: "Code, projects & open source.",
      icon: "🔗"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/public-profile/settings?trk=d_flagship3_profile_self_view_public_profile",
      desc: "Professional network & resume.",
      icon: "💼"
    },
    {
      name: "Blog",
      url: "https://jishjitsu.me",
      desc: "Articles and technical posts.",
      icon: "📝"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse delay-500"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl w-full text-center">
        <div className="mb-8">
          <h1 className="text-7xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 mb-4 tracking-tight animate-pulse">
            Jishnu Attanti
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide">
            A true artist is an ugly man
          </p>
        </div>
        
        {/* Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full max-w-4xl">
          {links.map((link, index) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-gradient-to-br from-gray-900/80 via-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 shadow-2xl hover:scale-105 hover:border-purple-500/50 hover:shadow-purple-500/20 transition-all duration-500 flex flex-col items-start cursor-pointer overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 via-pink-600/0 to-cyan-600/0 group-hover:from-purple-600/10 group-hover:via-pink-600/10 group-hover:to-cyan-600/10 transition-all duration-500 rounded-2xl"></div>
              
              <div className="relative z-10 w-full">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{link.icon}</span>
                  <span className="text-xs text-gray-500 group-hover:text-purple-400 transition-colors duration-300">↗</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300 mb-2">
                  {link.name}
                </h3>
                
                <p className="text-gray-400 group-hover:text-gray-200 transition-colors duration-300 text-sm leading-relaxed">
                  {link.desc}
                </p>
              </div>
              
              {/* Animated border */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 p-[1px]">
                  <div className="w-full h-full bg-gray-900 rounded-2xl"></div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Projects Section */}
        <div className="mt-20 w-full max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-4 tracking-tight">
              Projects
            </h2>
            <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mb-4 rounded-full"></div>
            <p className="text-lg text-gray-400 font-light">
              Things I&apos;ve built and am building
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioProjects.map((project, index) => (
              <a
                key={project.url}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-gradient-to-br from-gray-900/90 via-gray-800/90 to-gray-900/90 backdrop-blur-sm border border-gray-600/30 rounded-2xl p-6 shadow-2xl hover:scale-105 hover:border-cyan-500/50 hover:shadow-cyan-500/20 transition-all duration-500 cursor-pointer overflow-hidden"
                style={{ animationDelay: `${(index + 3) * 100}ms` }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/0 via-purple-600/0 to-pink-600/0 group-hover:from-cyan-600/10 group-hover:via-purple-600/10 group-hover:to-pink-600/10 transition-all duration-500 rounded-2xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl">⚡</span>
                    <span className="text-xs text-gray-500 group-hover:text-cyan-400 transition-colors duration-300">↗</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300 mb-2">
                    {project.name}
                  </h3>
                  
                  <p className="text-sm text-purple-400 font-medium mb-3">
                    {project.tech}
                  </p>
                  
                  <p className="text-gray-400 group-hover:text-gray-200 transition-colors duration-300 text-sm leading-relaxed">
                    {project.desc}
                  </p>
                </div>
                
                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 p-[1px]">
                    <div className="w-full h-full bg-gray-900 rounded-2xl"></div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-gray-500 text-sm">
            Built with Rage using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </main>
  );
}
