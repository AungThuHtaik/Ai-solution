import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import CustomButton from '../Components/customButton';
import ChatbotWidget from '../Components/chatBox';

const PhotoGallery = () => {
    // Promotional Events Data (6 entries) with image URLs
    const promotionalEvents = [
        {
            id: 1,
            title: 'AI Innovation Summit 2025',
            description: 'Join industry leaders and AI experts at the AI Innovation Summit 2025, where cutting-edge advancements in artificial intelligence and machine learning will be showcased.',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80' // Example image for a tech summit
        },
        {
            id: 2,
            title: 'Tech Expo: AI in Business',
            description: 'Discover how AI is transforming businesses at the Tech Expo. Explore real-world applications, case studies, and the future of AI-driven enterprises.',
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80' // Example image for a tech expo
        },
        {
            id: 3,
            title: 'AI Solutions Product Launch',
            description: 'We are unveiling our latest AI-powered solutions designed to enhance business efficiency, security, and automation. Be among the first to experience our newest innovations!',
            image: 'https://cdn.prod.website-files.com/64ad227a3e66387fc5d89320/661f6111486dd7b78954b200_product-launch-events-management-service.png' // Example image for a product launch
        },
        {
            id: 4,
            title: 'Cybersecurity & AI Conference',
            description: 'A deep dive into AI-driven security solutions, best practices, and the role of artificial intelligence in combating cyber threats and protecting sensitive data.',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80' // Example image for cybersecurity
        },
        {
            id: 5,
            title: 'AI-Powered Healthcare Tech Forum',
            description: 'Join us in exploring how AI is revolutionizing the healthcare industry with predictive analytics, patient monitoring, and intelligent diagnostics.',
            image: 'https://images.tristatetechnology.com/blog-images/uploads/2024/07/ai-and-machine-learning-in-healthcare.jpg' // Example image for healthcare tech
        },
        {
            id: 6,
            title: 'AI & Automation in E-Commerce',
            description: 'Learn how AI is optimizing the e-commerce experience through personalized recommendations, automated support, and advanced data insights.',
            image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80' // Example image for e-commerce
        }
    ];

    // Success Stories Data (6 entries)
    const successStories = [
        {
            id: 1,
            title: 'Transforming Healthcare with AI-Powered Diagnostics',
            description: 'AI-Solution partnered with leading hospitals to implement AI-driven diagnostic tools, improving early disease detection and enhancing patient outcomes.',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo1tC_YQYPxpu3tMSAnh5TUTjcg6_zyeWKeg&s'
        },
        {
            id: 2,
            title: 'Boosting Retail Efficiency with Predictive Analytics',
            description: 'By integrating AI-based predictive analytics, a major retail chain optimized inventory management, reducing waste and increasing sales efficiency.',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_rs5ljSXPgG_QqC3WtffvYj0QCUarzTv1rw&s'
        },
        {
            id: 3,
            title: 'Enhancing Financial Security with Fraud Detection AI',
            description: 'A top banking institution leveraged our AI-driven fraud detection system, reducing fraudulent transactions by 60% and ensuring secure digital banking.',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_TZlcAJQdUC6kfX6GAeUMUsoOX5KAWX2M4uOu0EguBgww19DmqroaMQD19llzHkqd5Q&usqp=CAU'
        },
        {
            id: 4,
            title: 'Automating Manufacturing with Smart AI Robotics',
            description: 'AI-Solution introduced AI-powered robotic automation to a manufacturing plant, increasing productivity by 40% while reducing operational costs.',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG2AzdvmwXVbR5S2VCVTLx02u5Q-4ROHa1Qg&s'
        },
        {
            id: 5,
            title: 'Personalizing E-Learning with AI-Driven Content',
            description: 'An online education platform implemented AI-based learning algorithms, tailoring courses to individual students and boosting engagement rates by 50%.',
            image: 'https://epaouydin3q.exactdn.com/wp-content/uploads/2024/02/AI-in-Education-1024x585.jpg?strip=all&lossy=1&ssl=1'
        },
        {
            id: 6,
            title: 'Optimizing Customer Support with AI Chatbots',
            description: 'A telecom company integrated our AI chatbot solutions, reducing response time by 70% and improving customer satisfaction scores significantly.',
            image: 'https://www.brainvire.com/blog/wp-content/uploads/2024/07/Chatbots-and-Their-Impact-on-Customer-Support.webp'
        },
    ];


    // Product Showcase Data (4 entries)
    const products = [
        {
            id: 1,
            title: 'AI-Powered Chatbot',
            description: 'Enhance customer service with an intelligent AI chatbot that provides real-time responses and personalized support, reducing wait times and improving satisfaction.',
            image: 'https://www.addevice.io/storage/ckeditor/uploads/images/64d0d72b8dcde_the.role.of.chatbots.and.humans.in.customer.support.1.png'
        },
        {
            id: 2,
            title: 'Predictive Analytics Platform',
            description: 'Leverage AI-driven predictive analytics to forecast trends, optimize decision-making, and drive business growth with data-backed insights.',
            image: 'https://images.ctfassets.net/lzny33ho1g45/2kU9iwKRlwiw4HGp50AMSa/cf566e94a58d4ca35ee61119d8395acb/qlik.png?w=1400'
        },
        {
            id: 3,
            title: 'AI Fraud Detection System',
            description: 'Protect financial transactions with an advanced AI fraud detection system that identifies and prevents suspicious activities in real time.',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK_TZlcAJQdUC6kfX6GAeUMUsoOX5KAWX2M4uOu0EguBgww19DmqroaMQD19llzHkqd5Q&usqp=CAU'
        },
        {
            id: 4,
            title: 'Smart Healthcare Assistant',
            description: 'Revolutionize patient care with an AI-powered healthcare assistant that automates diagnostics, enhances treatment plans, and improves patient monitoring.',
            image: 'https://media.licdn.com/dms/image/v2/D4E12AQE7Z39vJM2Xrg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1709775626675?e=2147483647&v=beta&t=KCnj21j-DPSx-v0bs21l1fnrqcn6M7t8_mTRNxnTfJk'
        },
    ];


    // State for Promotional Events Slider
    const [promoIndex, setPromoIndex] = useState(0);
    const promoPerPage = 3; // Show 3 cards at a time
    const maxPromoIndex = Math.max(0, promotionalEvents.length - promoPerPage);

    const handlePromoNext = () => {
        setPromoIndex((prev) => Math.min(prev + 1, maxPromoIndex));
    };

    const handlePromoPrev = () => {
        setPromoIndex((prev) => Math.max(prev - 1, 0));
    };

    // State for Success Stories Slider
    const [storyIndex, setStoryIndex] = useState(0);
    const storiesPerPage = 4; // Show 4 cards at a time
    const maxStoryIndex = Math.max(0, successStories.length - storiesPerPage);

    const handleStoryNext = () => {
        setStoryIndex((prev) => Math.min(prev + 1, maxStoryIndex));
    };

    const handleStoryPrev = () => {
        setStoryIndex((prev) => Math.max(prev - 1, 0));
    };

    // State for Product Showcase Slider
    const [productIndex, setProductIndex] = useState(0);
    const productsPerPage = 4; // Show 4 cards at a time
    const maxProductIndex = Math.max(0, products.length - productsPerPage);

    const handleProductNext = () => {
        setProductIndex((prev) => Math.min(prev + 1, maxProductIndex));
    };

    const handleProductPrev = () => {
        setProductIndex((prev) => Math.max(prev - 1, 0));
    };

    return (
        <div className="bg-primary min-h-screen">
            <Header />
            {/* Section 1: Introduction */}
            <section className="py-10 px-4">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col md:flex-row items-center gap-6"
                    >
                        <img
                            src="/public/images/Logo.jpg"
                            alt="AI Solutions"
                            className="w-full md:w-1/2 h-48 md:h-64 object-cover rounded-lg"
                        />
                        <div className="text-center md:text-left">
                            <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
                                A Visual Insight into Our AI Solutions
                            </h1>
                            <p className="text-secondary text-sm sm:text-base text-justify">
                                Discover how AI-Solution is making an impact through groundbreaking projects, customer engagements, and global events. Our gallery features real-world applications, behind-the-scenes glimpses of our research, and the exciting future of AI-driven solutions.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Section 2: Promotional Events */}
            <section className="py-10 px-4">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8 text-center">
                        Promotional Events
                    </h2>
                    <div className="relative">
                        {/* Slider Container */}
                        <div className="flex justify-center items-center space-x-4 md:space-x-6 overflow-hidden">
                            {promotionalEvents.slice(promoIndex, promoIndex + promoPerPage).map((event) => (
                                <div key={event.id} className="relative flex-shrink-0 w-full max-w-xs">
                                    <motion.div
                                        className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-6 text-center w-full h-120 flex flex-col justify-between z-10 my-4"
                                        animate={{ scale: 1.0 }}
                                        whileHover={{ scale: 1.05, zIndex: 20 }}
                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                    >
                                        <div className="w-full h-40 rounded-lg mb-4 overflow-hidden">
                                            {/* Replace SVG with actual image */}
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                className="w-full h-full object-cover rounded-lg"
                                            />
                                        </div>
                                        <h3 className="text-lg sm:text-xl font-semibold text-primary mb-4">{event.title}</h3>
                                        <p className="text-secondary text-sm sm:text-base mb-4">{event.description}</p>
                                        <CustomButton className="px-4 py-2">
                                            Read More
                                        </CustomButton>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                        {/* Left Arrow */}
                        <button
                            onClick={handlePromoPrev}
                            disabled={promoIndex === 0}
                            className={`absolute left-0 top-1/2 transform -translate-y-1/2 p-2 bg-blue-500/20 rounded-full text-white hover:bg-blue-500/40 transition-all duration-300 ${promoIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        {/* Right Arrow */}
                        <button
                            onClick={handlePromoNext}
                            disabled={promoIndex >= maxPromoIndex}
                            className={`absolute right-0 top-1/2 transform -translate-y-1/2 p-2 bg-blue-500/20 rounded-full text-white hover:bg-blue-500/40 transition-all duration-300 ${promoIndex >= maxPromoIndex ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </section>

            {/* Section 3: Success Stories */}
            <section className="py-10 px-4">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8 text-center">
                        Our Success Stories
                    </h2>
                    <div className="relative">
                        {/* Slider Container */}
                        <div className="flex justify-center items-center space-x-4 md:space-x-6 overflow-hidden">
                            {successStories.slice(storyIndex, storyIndex + storiesPerPage).map((story) => (
                                <div key={story.id} className="relative flex-shrink-0 w-full max-w-xs">
                                    <motion.div
                                        className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-6 text-center w-full h-120 flex flex-col justify-between z-10 my-4"
                                        animate={{ scale: 1.0 }}
                                        whileHover={{ scale: 1.05, zIndex: 20 }}
                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                    >
                                        <div className="w-full h-40 rounded-lg mb-4 overflow-hidden">
                                            {/* Image */}
                                            <img
                                                src={story.image}
                                                alt={story.title}
                                                className="w-full h-full object-cover rounded-lg"
                                            />
                                        </div>
                                        <h3 className="text-lg sm:text-xl font-semibold text-primary mb-4">{story.title}</h3>
                                        <p className="text-secondary text-sm sm:text-base mb-4 overflow-hidden text-ellipsis">{story.description}</p>
                                        <CustomButton className="px-4 py-2">
                                            Read More
                                        </CustomButton>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                        {/* Left Arrow */}
                        <button
                            onClick={handleStoryPrev}
                            disabled={storyIndex === 0}
                            className={`absolute left-0 top-1/2 transform -translate-y-1/2 p-2 bg-blue-500/20 rounded-full text-white hover:bg-blue-500/40 transition-all duration-300 ${storyIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        {/* Right Arrow */}
                        <button
                            onClick={handleStoryNext}
                            disabled={storyIndex >= maxStoryIndex}
                            className={`absolute right-0 top-1/2 transform -translate-y-1/2 p-2 bg-blue-500/20 rounded-full text-white hover:bg-blue-500/40 transition-all duration-300 ${storyIndex >= maxStoryIndex ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </section>

            {/* Section 4: Product Showcase */}
            <section className="py-10 px-4">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8 text-center">
                        Product Showcase
                    </h2>
                    <div className="relative">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                            {products.slice(productIndex, productIndex + productsPerPage).map((product) => (
                                <motion.div
                                    key={product.id}
                                    className="bg-white/10 backdrop-blur-md rounded-lg border border-white/20 p-6 text-center w-full h-80 flex flex-col justify-between"
                                    animate={{ scale: 1.0 }}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                                >
                                    <div className="w-full h-40 bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
                                        {/* Placeholder for image */}
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                            className="w-full h-full object-cover rounded-lg"
                                        />
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-semibold text-primary mb-2">{product.title}</h3>
                                    <p className="text-secondary text-sm sm:text-base">{product.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Chatbot Widget */}
            <ChatbotWidget />
            <Footer />
        </div>
    );
};

export default PhotoGallery;