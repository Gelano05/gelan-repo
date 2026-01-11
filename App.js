import { useState } from 'react';
import profileImage from './galaan.jpg';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  const skills = [
    { name: 'JavaScript', level: 50 },
    { name: 'PHP', level: 70 },
    { name: 'Java', level: 65 },
    { name: 'c++', level: 80 },
    { name: 'HTML/CSS', level: 70 },
    { name: 'Git', level: 50 }
  ];

  const projects = [
    { 
      name: 'Mini CRUD Job Registeration System', 
      tech: 'HTML/CSS, PHP, Database',
      status: 'Completed'
    },
    { 
      name: 'Kebele Management System', 
      tech: 'JavaScript, CSS, HTML,PHP',
     
      status: 'In Progress'
    },
    { 
      name: 'Personal Portfolio Website', 
      tech: 'React, Tailwind CSS, JavaScript',
      status: 'Completed'
    },
    
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-white">GT</h1>
            <div className="hidden md:flex space-x-8">
              {[
                { name: 'Home', id: 'home' },
                { name: 'About', id: 'about' },
                { name: 'Skills', id: 'skills' },
                { name: 'Projects', id: 'projects' },
                { name: 'Contact', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors duration-300 ${
                    activeSection === item.id 
                      ? 'text-purple-400' 
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="text-center">
          <div className="mb-8 relative">
            <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-r from-purple-400 to-pink-400 p-1">
              <div className="w-full h-full rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
                <img 
                  src={profileImage} 
                  alt="Gelano Tesfaye" 
                  className="w-full h-full object-cover rounded-full"
                  style={{ display: 'block' }}
                />
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Hi, I'm Gelano Tesfaye
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-4">Computer Science Student</p>
          <p className="text-lg text-white/60 mb-8">Third Year At Madda Walabu University</p>
          <div className="flex justify-center">
            <button 
              onClick={() => scrollToSection('projects')}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
            >
              View My Work
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center text-white mb-16">About Me</h2>
          <div className="space-y-12">
            <div className="text-center">
              <p className="text-lg text-white/80 leading-relaxed mb-6">
                I'm a passionate computer science student at Madda Walabu University, currently in my third year. 
                I specialize in web development and software engineering, with a strong foundation in modern technologies.
              </p>
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h3 className="text-2xl font-bold text-purple-400">3+</h3>
                  <p className="text-white/60">Projects</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <h3 className="text-2xl font-bold text-purple-400">3th</h3>
                  <p className="text-white/60">Years Study</p>
                </div>
              </div>
            </div>
            <div id="skills">
              <h3 className="text-2xl font-bold text-white mb-6 text-center">Skills</h3>
              <div className="space-y-6 max-w-2xl mx-auto">
                {skills.map((skill, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-white font-medium">{skill.name}</span>
                      <span className="text-purple-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-purple-400 to-pink-400 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-black/20">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center text-white mb-16">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white">{project.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    project.status === 'Completed' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-white/70 mb-4">{project.desc}</p>
                <p className="text-purple-400 text-sm font-medium">{project.tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Contact Me</h2>
          <p className="text-xl text-white/80 mb-12">Ready to bring your ideas to life? Let's work together!</p>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all duration-300">
              <div className="text-3xl mb-4">📧</div>
              <h3 className="text-white font-semibold mb-2">Email</h3>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=gelanogalaan@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white/70 hover:text-purple-400 transition-colors duration-300 cursor-pointer"
              >
                gelanogalaan@gmail.com
              </a>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all duration-300">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-white font-semibold mb-2">Phone</h3>
              <a 
                href="tel:+251930235448" 
                className="text-white/70 hover:text-purple-400 transition-colors duration-300 cursor-pointer"
              >
                +251930235448
              </a>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-3xl mb-4">🎓</div>
              <h3 className="text-white font-semibold mb-2">University</h3>
              <p className="text-white/70">Madda Walabu University</p>
            </div>
          </div>
          
          {/* Social Media Links */}
          <div className="mb-12">
            <div className="flex justify-center space-x-6">
              <a 
                href="https://t.me/Galaan5" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 p-4 rounded-full transition-all duration-300 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
              
              <a 
                href="https://github.com/Gelano05" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-500/20 hover:bg-gray-500/30 text-gray-400 p-4 rounded-full transition-all duration-300 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10">
        <div className="container mx-auto text-center">
          <p className="text-white/60">© 2024 Gelano Tesfaye. Built with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

export default App;