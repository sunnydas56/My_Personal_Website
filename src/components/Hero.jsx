
// import React from 'react';
// import './Hero.css';
// import { FaArrowRight } from 'react-icons/fa';
// import heroImage from '../assets/profile.jpeg';
// import Particles from "react-tsparticles";
// import { loadFull } from "tsparticles";

// const Hero = () => {
//   const particlesInit = async (main) => {
//     await loadFull(main);
//   };

//   return (
//     <section id="hero" className="hero-section">
//       <Particles
//         id="tsparticles"
//         init={particlesInit}
//         options={{
//           "background": {
//             "color": {
//               "value": "transparent"
//             }
//           },
//           "fpsLimit": 60,
//           "interactivity": {
//             "events": {
//               "onHover": {
//                 "enable": true,
//                 "mode": "repulse"
//               },
//               "resize": true
//             },
//             "modes": {
//               "repulse": {
//                 "distance": 100,
//                 "duration": 0.4
//               }
//             }
//           },
//           "particles": {
//             "color": {
//               "value": "#ffffff"
//             },
//             "links": {
//               "color": "#ffffff",
//               "distance": 150,
//               "enable": true,
//               "opacity": 0.1,
//               "width": 1
//             },
//             "collisions": {
//               "enable": true
//             },
//             "move": {
//               "direction": "none",
//               "enable": true,
//               "outModes": {
//                 "default": "bounce"
//               },
//               "random": false,
//               "speed": 1,
//               "straight": false
//             },
//             "number": {
//               "density": {
//                 "enable": true,
//                 "area": 800
//               },
//               "value": 80
//             },
//             "opacity": {
//               "value": 0.1
//             },
//             "shape": {
//               "type": "circle"
//             },
//             "size": {
//               "value": { "min": 1, "max": 5 },
//             }
//           },
//           "detectRetina": true
//         }}
//       />
//       <div className="container hero-container">
//         <div className="hero-content">
//           <h1 className="hero-title"> Python Full Stack Developer</h1>
//           <p className="hero-subtitle">
//             I design and build exceptional digital experiences. Let's create something amazing together.
//           </p>
//           <a href="#contact" className="btn btn-primary hero-cta">
//             Get In Touch <FaArrowRight />
//           </a>
//            <div className="hero-socials">
//             <a href="https://github.com" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
//             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
//             <a href="mailto:youremail@example.com"><FaEnvelope /></a>
//           </div>
//         </div>
//         <div className="hero-image-container">
//           <img src={heroImage} alt="Hero" className="hero-image" />
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;



import React from 'react';
import './Hero.css';
import { FaArrowRight, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import heroImage from '../assets/profile.jpeg';
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const Hero = () => {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <section id="hero" className="hero-section">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          "background": {
            "color": {
              "value": "transparent"
            }
          },
          "fpsLimit": 60,
          "interactivity": {
            "events": {
              "onHover": {
                "enable": true,
                "mode": "repulse"
              },
              "resize": true
            },
            "modes": {
              "repulse": {
                "distance": 100,
                "duration": 0.4
              }
            }
          },
          "particles": {
            "color": {
              "value": "#ffffff"
            },
            "links": {
              "color": "#ffffff",
              "distance": 150,
              "enable": true,
              "opacity": 0.1,
              "width": 1
            },
            "collisions": {
              "enable": true
            },
            "move": {
              "direction": "none",
              "enable": true,
              "outModes": {
                "default": "bounce"
              },
              "random": false,
              "speed": 1,
              "straight": false
            },
            "number": {
              "density": {
                "enable": true,
                "area": 800
              },
              "value": 80
            },
            "opacity": {
              "value": 0.1
            },
            "shape": {
              "type": "circle"
            },
            "size": {
              "value": { "min": 1, "max": 5 },
            }
          },
          "detectRetina": true
        }}
      />
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">i'm Om i'm a Python Full Stack Developer</h1>
          <p className="hero-subtitle">
            I design and build exceptional digital experiences. Let's create something amazing together.
          </p>
          <a href="#contact" className="btn btn-primary hero-cta">
            Get In Touch <FaArrowRight />
          </a>
          <div className="hero-socials">
            <a href="https://github.com/sunnydas56" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/om-prakash-19a211278/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
            <a href="mailto:sunnykumar40396@gmail.com" target="_blank" rel="noopener noreferrer"><FaEnvelope /></a>
          </div>
        </div>
        <div className="hero-image-container">
          <img src={heroImage} alt="Hero" className="hero-image" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
