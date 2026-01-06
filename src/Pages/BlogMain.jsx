// Blog.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import BlogCard from '../Components/blogCard';
import blogData from '../SampleData/blogData.json';
import Header from '../Components/header';
import CustomButton from '../Components/customButton';
import { motion } from 'framer-motion';
import Footer from '../Components/footer';
import ChatbotWidget from '../Components/chatBox';

const Blog = () => {
    const navigate = useNavigate();
    const [featuredPosts, setFeaturedPosts] = useState([]);
    const [blogPosts, setBlogPosts] = useState([]);
    const [loading, setLoading] = useState(false);

    // Function to get 3 random posts
    const getRandomPosts = (posts, num) => {
        const shuffled = [...posts].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, num);
    };

    // Featured Posts: Auto-change every 2 seconds
    useEffect(() => {
        // Initial random posts
        setFeaturedPosts(getRandomPosts(blogData, 3));

        // Auto-change every 2 seconds
        const interval = setInterval(() => {
            setFeaturedPosts(getRandomPosts(blogData, 3));
        }, 2000);

        return () => clearInterval(interval); // Cleanup interval on unmount
    }, []);

    // Blog Posts: Initial load
    useEffect(() => {
        setBlogPosts(getRandomPosts(blogData, 3));
    }, []);

    // Handle "Load More" button click
    const handleLoadMore = () => {
        setLoading(true);
        setTimeout(() => {
            setBlogPosts(getRandomPosts(blogData, 3)); // Replace with 3 new random posts
            setLoading(false);
        }, 1000); // Simulate loading delay
    };

    return (
        <div className="bg-primary text-white min-h-screen">
            {/* Header */}
            <Header />
            {/* Featured Post Section */}
            <section className="py-16 px-4">
                <div className="w-full max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-8 text-center">Featured Post</h2>
                    <AnimatePresence mode="wait">
                        {featuredPosts[0] && (
                            <motion.div
                                key={featuredPosts[0].id} // Key to trigger animation on change
                                initial={{ opacity: 0, x: 100 }} // Start from the right (off-screen)
                                animate={{ opacity: 1, x: 0 }} // Slide in to the center
                                exit={{ opacity: 0, x: -100 }} // Slide out to the left
                                transition={{ duration: 1, ease: 'easeInOut' }} // Smooth transition
                            >
                                <BlogCard post={featuredPosts[0]} isFeatured={true} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            {/* Blog Section */}
            <section className="py-16 px-4">
                <div className="w-full max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-8 text-center">Blogs</h2>
                    {loading ? (
                        <div className="text-center text-secondary">Loading...</div>
                    ) : (
                        <div className="space-y-6">
                            {blogPosts.map((post) => (
                                <BlogCard key={post.id} post={post} isFeatured={false} />
                            ))}
                        </div>
                    )}
                    <div className="flex justify-center mt-8">
                        <CustomButton onClick={handleLoadMore}>Load More</CustomButton>
                    </div>
                </div>
            </section>
            {/* Chatbot Widget */}
            <ChatbotWidget />
            {/* Footer */}
            <Footer />
        </div>
    );
};

export default Blog;