import { useState } from 'react';
import { motion } from 'framer-motion';
import CustomButton from '../Components/customButton';
import Header from '../Components/header';
import Footer from '../Components/footer';
import ChatbotWidget from '../Components/chatBox';

const FeedbackForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        rating: 0, // For star rating (1 to 5)
        feedback: '',
    });

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Handle star rating click
    const handleRating = (rating) => {
        setFormData((prev) => ({ ...prev, rating }));
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Feedback submitted:', formData);
        alert('Thank you for your feedback!');
        setFormData({
            name: '',
            email: '',
            company: '',
            rating: 0,
            feedback: '',
        });
    };

    return (
        <>
            {/* Header Component */}
            <Header />
            <div className="bg-primary min-h-screen flex items-center justify-center py-16 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-lg mx-auto"
                >
                    <h1 className="text-4xl font-bold text-primary mb-8 text-center">
                        We value your opinion
                    </h1>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name */}
                        <div>
                            <label className="block text-secondary mb-2" htmlFor="name">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                                placeholder="Name"
                                required
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-secondary mb-2" htmlFor="email">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                                placeholder="Email"
                                required
                            />
                        </div>

                        {/* Company/Organization */}
                        <div>
                            <label className="block text-secondary mb-2" htmlFor="company">
                                Company/Organization
                            </label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                                placeholder="Company/Organization"
                            />
                        </div>

                        {/* Star Rating */}
                        <div className="flex flex-col items-center space-x-2">
                            <label className="block text-secondary mb-2">
                                How would you rate your overall experience?
                            </label>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg
                                        key={star}
                                        className={`w-6 h-6 cursor-pointer ${star <= formData.rating
                                            ? 'text-primary'
                                            : 'text-gray-400'
                                            }`}
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                        onClick={() => handleRating(star)}
                                    >
                                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                    </svg>
                                ))}
                            </div>
                        </div>

                        {/* Feedback Textarea */}
                        <div>
                            <label className="block text-secondary mb-2" htmlFor="feedback">
                                Kindly, take a moment to tell us what you think.
                            </label>
                            <textarea
                                id="feedback"
                                name="feedback"
                                value={formData.feedback}
                                onChange={handleChange}
                                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 h-32 resize-none"
                                placeholder="Your feedback"
                                required
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-center">
                            <CustomButton type='submit'>Share My Feedback</CustomButton>
                        </div>
                    </form>
                </motion.div>
            </div>

            {/* Chatbot Component */}
            <ChatbotWidget />

            {/* Footer Component */}
            <Footer />
        </>

    );
};

export default FeedbackForm;