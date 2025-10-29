import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const strengths = [
    { icon: '💪', title: 'Hard Working' },
    { icon: '👑', title: 'Leadership' },
    { icon: '🤝', title: 'Team Work' },
    { icon: '💬', title: 'Communication' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-3xl font-bold text-white mb-4">Who I Am</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a passionate Full Stack Developer with a strong foundation in creating
              innovative web solutions. Currently pursuing my B.E. in Information Science & Engineering,
              I have a keen interest in building scalable applications and staying updated with
              the latest technologies.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              My journey in software development has equipped me with expertise in both
              frontend and backend technologies, allowing me to deliver end-to-end solutions
              that are both functional and user-friendly.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <div className="bg-gray-700 p-6 rounded-lg border-l-4 border-purple-500">
              <h3 className="text-2xl font-bold text-white mb-3">Education</h3>
              <p className="text-gray-300 text-lg">
                <span className="font-semibold">B.E. in Information Science & Engineering</span>
                <br />
                <span className="text-purple-400">Graduation: 2025</span>
              </p>
            </div>

            <div className="bg-gray-700 p-6 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-bold text-white mb-4">Key Strengths</h3>
              <div className="grid grid-cols-2 gap-4">
                {strengths.map((strength, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="flex items-center space-x-2 bg-gray-600 p-3 rounded-lg"
                  >
                    <span className="text-2xl">{strength.icon}</span>
                    <span className="text-white font-medium">{strength.title}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;



