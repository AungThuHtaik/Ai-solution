import { useRef } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { motion } from 'framer-motion';
import "../index.css";

const FinishedProducts = () => {
  const scrollRef = useRef(null);

  // Function to scroll left
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  // Function to scroll right
  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  // Sample data for cards (unchanged)
  const products = [
    { id: 1, title: 'AI-Powered Virtual Assistant', description: 'Our AI-powered virtual assistant enhances customer interactions by providing instant responses to inquiries, guiding users through processes, and improving overall engagement. This solution is designed to integrate seamlessly with websites and applications, ensuring a smooth and efficient user experience.', image: "https://img-c.udemycdn.com/course/750x422/6487981_b568.jpg" },
    { id: 2, title: 'Intelligent Document Processing System', description: 'This solution automates document classification, data extraction, and validation, reducing manual effort and increasing accuracy. It is ideal for industries dealing with large volumes of paperwork, such as finance, healthcare, and legal services.', image: "https://www.codemotion.com/magazine/wp-content/uploads/2023/05/iStock-1128491393-896x504.jpg" },
    { id: 3, title: 'AI-Driven Customer Support Chatbot', description: 'Our AI-driven chatbot is designed to provide 24/7 support to customers by handling FAQs, troubleshooting issues, and offering personalized recommendations. It significantly reduces response times and enhances customer satisfaction.', image: "https://computer-talk.com/images/default-source/blogs/ai-chatbot-best-practices.jpg?sfvrsn=f723c44f_1" },
    { id: 4, title: 'Smart Predictive Maintenance System', description: 'Using machine learning algorithms, this system analyzes equipment performance data to predict potential failures before they occur. Industries can reduce downtime, lower maintenance costs, and improve operational efficiency with this proactive approach.', image: "https://my.avnet.com/wcm/connect/fc7cc127-0c6f-4eb2-b578-058a9e0cfbdc/Industry-4-0-EN-Image.jpg?MOD=AJPERES&CACHEID=ROOTWORKSPACE-fc7cc127-0c6f-4eb2-b578-058a9e0cfbdc-moQ39PK" },
    { id: 1, title: 'Automated Resume Screening Software', description: 'AI-Solution’s automated resume screening tool helps HR teams quickly identify top candidates by analyzing resumes based on predefined criteria. This streamlines recruitment processes and ensures the best talent is shortlisted efficiently.', image: "https://cdn.prod.website-files.com/64d03d94c73469cb85a2d02f/64d03d94c73469cb85a2d3ca_shutterstock_1279483576.png" },
    { id: 2, title: 'AI-Powered Image Recognition for Security', description: 'This advanced image recognition system is designed for security and surveillance applications, capable of detecting anomalies, unauthorized access, and potential threats in real-time, improving workplace and public safety.', image: "https://i.cbc.ca/ais/1.5471684,1717195131554/full/max/0/default.jpg?im=Crop%2Crect%3D%280%2C0%2C1920%2C1080%29%3BRe%3D%28620%29" },
    { id: 3, title: 'AI-Based Sentiment Analysis Tool', description: 'Our AI sentiment analysis tool processes social media posts, customer reviews, and feedback to determine user sentiment. Businesses can gain valuable insights into customer opinions and market trends to refine their strategies.', image: "https://metaschool.so/articles/wp-content/uploads/2024/10/sentiment-analysis-1024x576.jpg" },
    { id: 4, title: 'Intelligent Data Analytics Dashboard', description: 'This interactive dashboard leverages AI to analyze large datasets, offering real-time insights, trends, and predictive analytics. Businesses can make data-driven decisions with confidence, optimizing their operations for better performance.', image: "https://cdn.prod.website-files.com/620d42e86cb8ecb3f739e579/62509f9b2ac18d6ecc71e2dd_Oil%20and%20Gas.webp" },
  ];

  // Animation variants for cards
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    hover: { scale: 1.05, transition: { duration: 0.3 } },
  };

  // Animation variants for buttons
  const buttonVariants = {
    hover: { scale: 1.1, transition: { duration: 0.2 } },
    tap: { scale: 0.95 },
  };

  return (
    <div className="py-8 px-4 bg-[#141626] overflow-x-hidden">
      <motion.h2
        className="text-3xl font-bold text-center mb-6 text-[#00f2e4]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Our Finished Products
      </motion.h2>
      <div className="border-t border-[#00f2e4] w-16 mx-auto mb-8"></div>
      <div className="relative flex items-center max-w-full">
        {/* Left Arrow */}
        <motion.button
          onClick={scrollLeft}
          className="absolute left-0 z-10 p-2 bg-[#00236e] rounded-full hover:bg-[#2e9bc0] transition-colors -translate-x-1/2"
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
        >
          <FaArrowLeft className="text-primary" />
        </motion.button>

        {/* Card Container */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto scroll-smooth space-x-4 no-scrollbar py-5 w-full"
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id + '-' + index}
              className="min-w-[300px] h-[380px] flex flex-col justify-between items-center p-5 rounded-sm bg-[rgba(255,255,255,0.1)] backdrop-blur-md border border-[#00f2e4] shadow-md hover:shadow-lg hover:border-[#00f2e4] transition-all duration-300"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              transition={{ delay: index * 0.1 }}
            >
              {/* Image */}
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-32 object-cover mb-4 rounded-sm"
              />
              <h3 className="text-lg font-semibold text-[#00f2e4]">
                {product.title}
              </h3>
              {/* Description with fixed height and text-justify */}
              <div className="h-50 overflow-hidden">
                <p className="text-sm text-justify text-[#E5E7EB]">
                  {product.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Arrow */}
        <motion.button
          onClick={scrollRight}
          className="absolute right-0 z-10 p-2 bg-[#00236e] rounded-full hover:bg-[#2e9bc0] transition-colors translate-x-1/2"
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
        >
          <FaArrowRight className="text-primary" />
        </motion.button>
      </div>
    </div>
  );
};

export default FinishedProducts;