import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Workspace3D from './components/Workspace3D';
import Projects from './components/Projects';
import Internships from './components/Internships';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App bg-gray-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Workspace3D />
        <Projects />
        <Internships />
        <Contact />
      </main>
    </div>
  );
}

export default App;

