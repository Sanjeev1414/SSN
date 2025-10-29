import React from 'react';
import { motion } from 'framer-motion';

const Internships = () => {
  const internships = [
    {
      title: 'Full Stack Developer',
      company: 'SVARKS Technologies',
      period: 'Nov 2023',
      description: 'Worked on developing full-stack web applications, implementing REST APIs, and collaborating with cross-functional teams.',
      color: 'from-blue-500 to-purple-500',
    },
    {
      title: 'AI-DevOps Trainee',
      company: 'Rooman Technologies LLP',
      period: 'Sep 2025',
      description: 'Training in AI and DevOps technologies, learning about CI/CD pipelines, cloud infrastructure, and machine learning models.',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section id="internships" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Internships</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
          <p className="text-gray-400 mt-4 text-lg">Professional experience</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {internships.map((internship, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, x: 20 }}
              className="bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-700 relative overflow-hidden group"
            >
              {/* Gradient border effect */}
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${internship.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-600 transition-all">
                    {internship.title}
                  </h3>
                  <p className="text-purple-400 text-lg font-semibold">{internship.company}</p>
                </div>
                <div className={`px-6 py-2 bg-gradient-to-r ${internship.color} rounded-full text-white font-semibold mt-4 md:mt-0`}>
                  {internship.period}
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                {internship.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Internships;



