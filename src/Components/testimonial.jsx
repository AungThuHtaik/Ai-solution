import { motion } from 'framer-motion'; // Added framer-motion import

const Testimonial = () => {
  const reasons = [
    { id: 1, title: 'Cutting-Edge AI Technology', description: 'AI-Solution leverages the latest advancements in artificial intelligence to deliver innovative, efficient, and intelligent solutions tailored to your business needs. Our technology ensures automation, accuracy, and seamless integration across industries.', image: '/public/images/Testimonial1.jpg' },
    { id: 2, title: 'Industry-Specific Expertise', description: 'We specialize in AI-driven solutions for various industries, including healthcare, finance, retail, and manufacturing. Our team understands the unique challenges of each sector and develops customized solutions to enhance productivity and efficiency.', image: '/public/images/Testimonial2.jpg' },
    { id: 3, title: 'Scalable and Future-Proof Solutions', description: "Our AI-powered software is built for scalability, allowing businesses to grow without technological limitations. Whether you're a startup or an enterprise, our solutions evolve with your needs, ensuring long-term value and adaptability.", image: '/public/images/Testimonial3.jpg' },
    { id: 4, title: 'Enhanced Security and Compliance', description: 'AI-Solution prioritizes security and data privacy, ensuring compliance with industry standards and regulations. Our AI solutions incorporate robust authentication, encryption, and monitoring features to protect sensitive business data.', image: 'https://www.centraleyes.com/wp-content/uploads/2023/11/goals-of-security-compliance.png' },
    { id: 5, title: 'AI-Driven Customer Support & Automation', description: 'From AI-powered chatbots to intelligent automation tools, we help businesses enhance customer engagement and streamline operations. Our AI-driven solutions reduce response times, improve service quality, and boost customer satisfaction.', image: 'https://www.aitimejournal.com/wp-content/uploads/2019/05/AI-transforms-contact-center-resized.gif' },
    { id: 6, title: 'Dedicated Support and Innovation', description: 'We don’t just provide AI solutions; we build long-term partnerships. Our expert team offers continuous support, updates, and AI-driven innovations to help your business stay ahead in an ever-evolving digital landscape.', image: 'https://drmcnatty.com/wp-content/uploads/2020/12/2-1-1024x524.png' },
  ];

  // Animation variants for the heading
  const headingVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  // Animation variants for the cards
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, rotate: -5 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotate: 0, 
      transition: { duration: 0.5, ease: 'easeOut' } 
    },
    hover: { 
      scale: 1.05, 
      rotate: 2, 
      transition: { duration: 0.3 } 
    },
  };

  return (
    <div className="py-8 px-4" style={{ backgroundColor: '#141626' }}>
      <motion.h2
        className="text-3xl font-bold text-center mb-6"
        style={{ color: '#00f2e4' }}
        variants={headingVariants}
        initial="hidden"
        animate="visible"
      >
        Why Choose AI Solutions
      </motion.h2>
      <div className="border-t border-[#00f2e4] w-16 mx-auto mb-8"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.id}
            className="p-4 text-center flex flex-col items-center transition-all duration-300 hover:scale-105"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid #00f2e4',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              '&:hover': {
                borderColor: '#00f2e4',
                boxShadow: '0 6px 12px rgba(97, 0, 148, 0.2)'
              }
            }}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            transition={{ delay: index * 0.15 }} // Staggered animation with a different delay
          >
            {/* Image */}
            <img
              src={reason.image}
              alt={reason.title}
              className="w-24 h-24 object-cover rounded-full mb-4"
            />
            <h3 className="text-lg font-semibold mb-2" style={{ color: '#00f2e4' }}>
              {reason.title}
            </h3>
            <p className="text-sm" style={{ color: '#E5E7EB' }}>
              {reason.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;