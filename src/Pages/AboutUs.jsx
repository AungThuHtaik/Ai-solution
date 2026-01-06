import { motion } from 'framer-motion';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { Target, Eye, Star } from "lucide-react";
import ChatbotWidget from '../Components/chatBox'; // Adjust path as needed

const AboutUs = () => {
    return (
        <div className="bg-primary min-h-screen">
            <Header />
            {/* Section 1: Who We Are */}
            <section className="py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                            <div className="w-full md:w-2/3">
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-8">Who We Are</h2>
                                <p className="text-secondary mb-4 text-justify text-sm sm:text-base">
                                    At AI Solutions, we are a team of passionate innovators dedicated to transforming industries through cutting-edge artificial intelligence technology. Our expertise lies in developing intelligent solutions that enhance efficiency, automate complex tasks, and drive business growth. We partner with organizations worldwide to integrate AI seamlessly into their operations, empowering them to stay ahead in the digital era.
                                </p>
                            </div>
                            <div className="w-full md:w-1/3">
                                <img
                                    src="https://img.freepik.com/premium-photo/smiling-professional-business-leaders-employees-group-team-portrait_709984-5388.jpg"
                                    alt="Who We Are"
                                    className="w-full h-48 sm:h-64 object-cover rounded-lg"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Section 2: Mission, Vision, Value */}

            <section className="py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                            {/* Mission */}
                            <div className="flex flex-col items-center text-center">
                                <Target className="w-12 h-12 icon-primary mb-4" />
                                <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-3">Mission</h3>
                                <p className="text-secondary text-sm sm:text-base">
                                    Our mission is to harness the power of AI to create smart, scalable, and efficient solutions
                                    that revolutionize the way businesses operate. We strive to deliver AI-driven innovations that
                                    solve real-world challenges, enhance productivity, and improve decision-making, all while maintaining
                                    ethical AI practices.
                                </p>
                            </div>

                            {/* Vision */}
                            <div className="flex flex-col items-center text-center">
                                <Eye className="w-12 h-12 icon-primary mb-4" />
                                <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-3">Vision</h3>
                                <p className="text-secondary text-sm sm:text-base">
                                    Our vision is to become a global leader in AI technology, driving a future where artificial intelligence
                                    seamlessly integrates with everyday business processes. We aim to build a world where AI enhances human potential,
                                    fosters innovation, and transforms industries for the better.
                                </p>
                            </div>

                            {/* Value */}
                            <div className="flex flex-col items-center text-center">
                                <Star className="w-12 h-12 icon-primary mb-4" />
                                <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-3">Value</h3>
                                <ul className="text-secondary list-disc pl-5 text-left text-sm sm:text-base space-y-2">
                                    <li><strong>Innovation:</strong> We push the boundaries of AI technology to develop groundbreaking solutions.</li>
                                    <li><strong>Integrity:</strong> Ethical AI development is at the core of everything we do.</li>
                                    <li><strong>Collaboration:</strong> We work closely with our clients to tailor AI solutions that meet their needs.</li>
                                    <li><strong>Excellence:</strong> We are committed to delivering high-quality AI products and services.</li>
                                    <li><strong>Sustainability:</strong> We believe in creating AI solutions that benefit both businesses and society.</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>


            {/* Section 3: Our Story */}
            <section className="py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8">Our Story</h2>
                        <p className="text-secondary mb-4 text-justify text-sm sm:text-base">
                            AI Solutions was founded with a vision to redefine how businesses leverage artificial intelligence. From our humble beginnings as a small team of AI enthusiasts, we have grown into a trusted technology partner for companies across various industries. Over the years, we have developed cutting-edge AI solutions that have helped businesses automate processes, enhance customer experiences, and drive efficiency. Our journey continues as we explore new frontiers in AI, ensuring that our clients always have access to the most advanced and effective AI-powered tools.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Section 4: Meet Our Team */}
            <section className="py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-2xl sm:text-3xl font-bold text-primary mb-8 text-center">Meet Our Team</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {/* Team Member 1 */}
                            <div className="bg-white/10 rounded-lg shadow-md p-4 text-center transform transition duration-300 hover:scale-105">
                                <img
                                    src="https://randomuser.me/api/portraits/men/1.jpg" // Placeholder image
                                    alt="John Doe"
                                    className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                                />
                                <h3 className="text-lg sm:text-xl font-semibold text-primary">John Doe</h3>
                                <p className="text-secondary text-sm sm:text-base">Chief AI Engineer</p>
                            </div>
                            {/* Team Member 2 */}
                            <div className="bg-white/10 rounded-lg shadow-md p-4 text-center transform transition duration-300 hover:scale-105">
                                <img
                                    src="https://randomuser.me/api/portraits/women/2.jpg" // Placeholder image
                                    alt="Jane Smith"
                                    className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                                />
                                <h3 className="text-lg sm:text-xl font-semibold text-primary">Jane Smith</h3>
                                <p className="text-secondary text-sm sm:text-base">Lead Data Scientist</p>
                            </div>
                            {/* Team Member 3 */}
                            <div className="bg-white/10 rounded-lg shadow-md p-4 text-center transform transition duration-300 hover:scale-105">
                                <img
                                    src="https://randomuser.me/api/portraits/men/3.jpg" // Placeholder image
                                    alt="Mike Johnson"
                                    className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                                />
                                <h3 className="text-lg sm:text-xl font-semibold text-primary">Mike Johnson</h3>
                                <p className="text-secondary text-sm sm:text-base">Product Manager</p>
                            </div>
                            {/* Team Member 4 */}
                            <div className="bg-white/10 rounded-lg shadow-md p-4 text-center transform transition duration-300 hover:scale-105">
                                <img
                                    src="https://randomuser.me/api/portraits/women/4.jpg" // Placeholder image
                                    alt="Emily Davis"
                                    className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                                />
                                <h3 className="text-lg sm:text-xl font-semibold text-primary">Emily Davis</h3>
                                <p className="text-secondary text-sm sm:text-base">UX Designer</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
            <ChatbotWidget /> {/* Chatbot Widget */}
            <Footer />
        </div>
    );
};

export default AboutUs;