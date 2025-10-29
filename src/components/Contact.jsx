import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const contactInfo = [
    { icon: FaEnvelope, text: 'ssanjeev2667@gmail.com', href: 'mailto:ssanjeev2667@gmail.com', color: 'from-blue-500 to-cyan-500' },
    { icon: FaPhone, text: '+91 9353852667', href: 'tel:+919353852667', color: 'from-green-500 to-emerald-500' },
  ];

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/Sanjeev1414', color: 'from-purple-500 to-pink-500' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/sanjeev-nandihalli-260983306/', color: 'from-blue-500 to-cyan-500' },
  ];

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

  return (
    <section id="contact" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto"></div>
          <p className="text-gray-400 mt-4 text-lg">Let's work together on your next project</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center max-w-2xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-6 w-full mb-12">
            {contactInfo.map((contact, index) => {
              const Icon = contact.icon;
              return (
                <motion.a
                  key={index}
                  href={contact.href}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gray-700 p-6 rounded-xl hover:bg-gray-600 transition-all duration-300 border border-gray-600 group relative overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${contact.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  <div className="relative z-10 flex items-center space-x-4">
                    <div className={`w-14 h-14 bg-gradient-to-r ${contact.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="text-white text-xl" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-lg">{contact.text}</p>
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>

          <motion.div
            variants={itemVariants}
            className="flex space-x-6"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-16 h-16 bg-gradient-to-r ${social.color} rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="text-white text-2xl" />
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16 text-gray-400"
        >
          <p>© 2025 Sanjeev Nandihalli. All rights reserved.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

