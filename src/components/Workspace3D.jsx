import React from 'react';
import { motion } from 'framer-motion';

const Workspace3D = () => {
  const languages = [
    { name: 'React', color: '#61DAFB' },
    { name: 'JavaScript', color: '#F7DF1E' },
    { name: 'Python', color: '#3776AB' },
    { name: 'Java', color: '#ED8B00' },
    { name: 'HTML5', color: '#E34F26' },
    { name: 'CSS3', color: '#1572B6' },
    { name: 'MySQL', color: '#4479A1' },
  ];

  return (
    <section id="workspace" className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Workspace</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
          <p className="text-gray-400 mt-4 text-lg">Where the magic happens</p>
        </motion.div>

        <div className="flex justify-center items-center perspective-1000">
          <motion.div
            className="scene-container"
            animate={{ 
              rotateY: [0, 360] 
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {/* Study Table Top */}
            <div className="table-top"></div>
            
            {/* Study Table Legs */}
            <div className="table-leg leg-1"></div>
            <div className="table-leg leg-2"></div>
            <div className="table-leg leg-3"></div>
            <div className="table-leg leg-4"></div>
            
            {/* Monitor */}
            <div className="monitor">
              <div className="monitor-screen">
                <div className="screen-content">
                  <div className="code-line"></div>
                  <div className="code-line"></div>
                  <div className="code-line short"></div>
                </div>
              </div>
              <div className="monitor-stand"></div>
            </div>
            
            {/* Keyboard */}
            <div className="keyboard"></div>
            
            {/* Laptop */}
            <div className="laptop"></div>
            
            {/* Coffee Cup */}
            <div className="coffee-cup">
              <div className="coffee-stem"></div>
              <div className="coffee-inner"></div>
              <div className="steam steam-1"></div>
              <div className="steam steam-2"></div>
              <div className="steam steam-3"></div>
            </div>
            
            {/* Person - Head */}
            <div className="person-head">
              <div className="person-face">
                <div className="eye eye-left"></div>
                <div className="eye eye-right"></div>
                <div className="mouth"></div>
              </div>
            </div>
            
            {/* Person - Body */}
            <div className="person-body">
              <div className="person-shoulder shoulder-left"></div>
              <div className="person-shoulder shoulder-right"></div>
              <div className="person-arms">
                <div className="arm arm-left">
                  <div className="hand hand-left"></div>
                </div>
                <div className="arm arm-right">
                  <div className="hand hand-right"></div>
                </div>
              </div>
            </div>
            
            {/* Books */}
            <div className="book book-1"></div>
            <div className="book book-2"></div>
          </motion.div>
          
          {/* Floating Programming Languages */}
          {languages.map((lang, index) => (
            <motion.div
              key={index}
              className="floating-language"
              style={{
                left: `${20 + index * 12}%`,
                top: `${10 + (index % 3) * 30}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 3 + index * 0.5,
                repeat: Infinity,
                delay: index * 0.3,
              }}
            >
              <span style={{ color: lang.color }} className="lang-text">
                {lang.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
          perspective-origin: center center;
        }

        .scene-container {
          position: relative;
          width: 300px;
          height: 400px;
          transform-style: preserve-3d;
          margin: 0 auto;
        }

        /* Study Table */
        .table-top {
          position: absolute;
          width: 280px;
          height: 200px;
          background: linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%);
          transform: rotateX(10deg) translateZ(0px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          border-radius: 5px;
        }

        .table-top::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 10px,
            rgba(255, 255, 255, 0.1) 10px,
            rgba(255, 255, 255, 0.1) 20px
          );
          border-radius: 5px;
        }

        .table-leg {
          position: absolute;
          width: 15px;
          height: 150px;
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
          transform-origin: top center;
        }

        .leg-1 {
          transform: translate3d(-130px, 50px, 90px) rotateX(0deg);
        }

        .leg-2 {
          transform: translate3d(130px, 50px, 90px) rotateX(0deg);
        }

        .leg-3 {
          transform: translate3d(-130px, 50px, -90px) rotateX(0deg);
        }

        .leg-4 {
          transform: translate3d(130px, 50px, -90px) rotateX(0deg);
        }

        /* Monitor */
        .monitor {
          position: absolute;
          transform: translate3d(-50px, -100px, 30px) rotateX(5deg);
        }

        .monitor-screen {
          width: 120px;
          height: 80px;
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          border: 5px solid #475569;
          border-radius: 8px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }

        .screen-content {
          padding: 10px;
        }

        .code-line {
          height: 3px;
          background: linear-gradient(90deg, #10b981 0%, transparent 100%);
          margin-bottom: 5px;
          border-radius: 2px;
          animation: blink 2s infinite;
        }

        .code-line.short {
          width: 60%;
        }

        .monitor-stand {
          width: 80px;
          height: 10px;
          background: #475569;
          margin: 0 auto;
          border-radius: 3px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }

        /* Keyboard */
        .keyboard {
          position: absolute;
          width: 100px;
          height: 35px;
          background: #1e293b;
          border-radius: 4px;
          transform: translate3d(-50px, 40px, 10px) rotateX(10deg);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }

        /* Laptop */
        .laptop {
          position: absolute;
          width: 60px;
          height: 45px;
          background: linear-gradient(135deg, #475569 0%, #334155 100%);
          border-radius: 4px;
          transform: translate3d(80px, -40px, 20px) rotateX(8deg);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }

        /* Coffee Cup */
        .coffee-cup {
          position: absolute;
          width: 25px;
          height: 30px;
          background: linear-gradient(135deg, #78350f 0%, #92400e 100%);
          border-radius: 0 0 12px 12px;
          transform: translate3d(90px, 30px, 5px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }

        .coffee-stem {
          position: absolute;
          width: 18px;
          height: 25px;
          background: #f9fafb;
          border-radius: 0 0 10px 10px;
          top: 5px;
          left: 3.5px;
        }

        .coffee-inner {
          position: absolute;
          width: 14px;
          height: 3px;
          background: #451a03;
          top: 7px;
          left: 5.5px;
          border-radius: 0 0 7px 7px;
        }

        .steam {
          position: absolute;
          width: 2px;
          height: 15px;
          background: rgba(255, 255, 255, 0.3);
          top: -10px;
          border-radius: 2px;
          animation: steam-rise 2s infinite;
        }

        .steam-1 {
          left: 8px;
          animation-delay: 0s;
        }

        .steam-2 {
          left: 12px;
          animation-delay: 0.5s;
        }

        .steam-3 {
          left: 16px;
          animation-delay: 1s;
        }

        /* Person */
        .person-head {
          position: absolute;
          width: 35px;
          height: 35px;
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          border-radius: 50%;
          transform: translate3d(-15px, -180px, 50px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }

        .person-face {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .eye {
          position: absolute;
          width: 4px;
          height: 4px;
          background: #1f2937;
          border-radius: 50%;
          top: 10px;
        }

        .eye-left {
          left: 9px;
        }

        .eye-right {
          right: 9px;
        }

        .mouth {
          position: absolute;
          width: 10px;
          height: 5px;
          border: 2px solid #1f2937;
          border-top: none;
          border-radius: 0 0 10px 10px;
          bottom: 8px;
          left: 50%;
          transform: translateX(-50%);
        }

        .person-body {
          position: absolute;
          width: 50px;
          height: 80px;
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          border-radius: 25px 25px 0 0;
          transform: translate3d(-22px, -120px, 45px);
        }

        .person-shoulder {
          position: absolute;
          width: 20px;
          height: 20px;
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
          border-radius: 50%;
          top: 0;
        }

        .shoulder-left {
          left: -5px;
        }

        .shoulder-right {
          right: -5px;
        }

        .arm {
          position: absolute;
          width: 8px;
          height: 50px;
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          top: 15px;
        }

        .arm-left {
          left: -3px;
          transform: rotate(-25deg);
        }

        .arm-right {
          right: -3px;
          transform: rotate(25deg);
        }

        .hand {
          position: absolute;
          width: 10px;
          height: 10px;
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          border-radius: 50%;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%);
        }

        /* Books */
        .book {
          position: absolute;
          height: 40px;
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          border-left: 3px solid rgba(0, 0, 0, 0.2);
        }

        .book-1 {
          width: 20px;
          transform: translate3d(-100px, 40px, 30px) rotateX(10deg) rotateZ(-8deg);
        }

        .book-2 {
          width: 20px;
          transform: translate3d(-110px, 30px, 25px) rotateX(10deg) rotateZ(-8deg);
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        @keyframes steam-rise {
          0% {
            transform: translateY(0);
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-20px);
            opacity: 0;
          }
        }

        /* Floating Languages */
        .floating-language {
          position: absolute;
          z-index: 100;
          pointer-events: none;
        }

        .lang-text {
          font-size: 14px;
          font-weight: bold;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.8),
                       0 0 20px currentColor;
          display: inline-block;
          padding: 4px 8px;
          background: rgba(17, 24, 39, 0.8);
          border-radius: 6px;
          border: 1px solid currentColor;
          backdrop-filter: blur(10px);
        }
      `}</style>
    </section>
  );
};

export default Workspace3D;

