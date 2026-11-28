import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float } from '@react-three/drei';
import { useRef } from 'react';
import './index.css';

const INFO = {
  main: {
    title: "Aryan's Portfolio",
    name: "Aryan bin Mohamed Isran",
    email: "aryanisran@gmail.com",
  },
  socials: {
    github: "https://github.com/aryanisran",
    linkedin: "https://www.linkedin.com/in/aryanisran/"
  },
  homepage: {
    title: "Software Developer",
    description:
      "Welcome to my portfolio. I am thrilled you’ve come to visit my showcase of work that I’ve compiled over the years, which includes a combination of school work and personal projects. Take a look and feel free to get in touch if you’d like to discuss potential opportunities to work together.",
  },
  about: {
    title: "I’m Aryan. A Computer Science in Real-Time Interactive Simulation undergrad based in Singapore.",
    description:
      "I'm a Computer Science undergraduate with hands-on experience in game development, C/C++ software engineering, and live-service project management. I'm passionate about play as a uniting and uplifting experience, and excited to leverage technology to craft polished, player-first experiences that bring people together. I enjoy working across disciplines (art, design, and engineering) and building the tools that help teams ship on time. When I'm not Coding, I spend my time and money on 4 other C's: Concerts 🎟️, Cards 🎴, Climbs 🧗‍♂️, and Cats 😼",
  },
  projects: [
    {
      title: "Beat Em Up!",
      description: "A story-driven rhythm-action game blending fast-paced combat with music-driven gameplay, where battles, movement, and strikes are synchronized to the beat of the soundtrack. Built for GAM250 with a team of 8 (Team DonutDisturb), where I served as Programmer and Graphics Champion.",
      linkText: "View Project",
      link: "https://youtu.be/x6wfN5bpa0w",
    },
    {
      title: "Unstable Rocket",
      description: "A WebGL game developed as a submission for Ludum Dare 49 with the theme of Unstable. Developed in a team of 2 within 48 hours with Unity and C#. Art assets created by me in Blender.",
      linkText: "View Project",
      link: "https://github.com/aryanisran/LD49",
    },
    {
      title: "Takopaki VR",
      description: "A VR game where you prepare and serve food made as my Final Year Project in Singapore Polytechnic. I was an Assistant Programmer with a team of 6 that worked on this over the course of 6 months. Developed in Unity with C# scripts.",
      linkText: "View Project",
      link: "https://youtube.com/playlist?list=PLCzr9dnZgRXKWQ97qU5MoTBd5-ZFM0Iuj",
    },
    {
      title: "Unstable Rocket Advance",
      description: "A GBA game made as an exploration to learn C++ and the Butano engine.",
      linkText: "View Project",
      link: "https://github.com/aryanisran/unstable-rocket-advance",
    },
    {
      title: "WeedWhacker",
      description: "A WebGL game developed as a submission for the GMTK Game Jam 2020 with the theme of Out of Control. Developed by myself within 48 hours with Unity and C#, art assets created with Adobe Illustrator.",
      linkText: "View Project",
      link: "https://asdeph.itch.io/weedwhacker",
    },
    {
      title: "Snake GBA",
      description: "A simple snake game developed for the GBA as an exploration to learn C and the TONC library.",
      linkText: "View Project",
      link: "https://asdeph.itch.io/snake-gba",
    },
    {
      title: "Demolition",
      description: "A Windows Online Multiplayer game created by a partner and me within a week as a submission for Game Programming module in Singapore Polytechnic. Developed with Unity and Photon.",
      linkText: "View Project",
      link: "https://youtu.be/autDmr-LPg0",
    },
    {
      title: "Medical Warfare",
      description: "An Android Tower Defense game made over 4 months for a client in Game Design and Development Studio module in Singapore Polytechnic. I was Lead Programmer for this project. Developed in Unity with C# scripts.",
      linkText: "View Project",
      link: "https://play.google.com/store/apps/details?id=com.DGDD.multiplayer",
    }
  ],
  experience: [
    {
      company: "Roboto Coding Academy",
      role: "Part-time Technology Educator",
      duration: "March 2022 - August 2022",
      logo: "/roboto.jpg"
    },
    {
      company: "Rapbot Studios",
      role: "Game Development Intern",
      duration: "September 2021 - February 2022",
      logo: "/rapbot.jpg"
    }
  ]
};

function InteractiveShape() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.5, 1]} />
        <meshStandardMaterial color="#4facfe" wireframe />
      </mesh>
    </Float>
  );
}

function App() {
  return (
    <>
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 8] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} />
          <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />
          <InteractiveShape />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />
        </Canvas>
      </div>

      <nav className="navbar">
        <div className="nav-content">
          <div className="nav-logo">
            <img src="/logo.png" alt="Aryan" />
          </div>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
          </div>
        </div>
      </nav>

      <div className="content">
        <section id="home" className="hero">
          <h1>{INFO.main.name}</h1>
          <h2>{INFO.homepage.title}</h2>
          <p>{INFO.about.title}</p>
          <p>{INFO.about.description}</p>
          <div className="socials">
            <a href={INFO.socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={INFO.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${INFO.main.email}`}>Email</a>
          </div>
        </section>

        <section id="experience" className="section">
          <h2>Experience</h2>
          <div className="experience-list">
            {INFO.experience.map((exp, index) => (
              <div className="experience-card" key={index}>
                <div className="experience-header">
                  <img src={exp.logo} alt={exp.company} className="experience-logo" />
                  <div>
                    <h3>{exp.company}</h3>
                    <h4>{exp.role}</h4>
                  </div>
                </div>
                <p className="duration">{exp.duration}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="projects-grid">
            {INFO.projects.map((project, index) => (
              <div className="project-card" key={index}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noreferrer">
                  {project.linkText} &rarr;
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
