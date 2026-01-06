// BlogDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import blogData from '../SampleData/blogData.json';
import Header from '../Components/header';
import Footer from '../Components/footer';
import ChatbotWidget from '../Components/chatBox';

const BlogDetail = () => {
    const { blogId } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);
    const [relatedPosts, setRelatedPosts] = useState([]);
    const [displayedPosts, setDisplayedPosts] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // Find the selected blog post
        const selectedBlog = blogData.find((post) => post.id === parseInt(blogId));
        setBlog(selectedBlog);

        // Filter out the current blog post to show related posts
        const others = blogData.filter((post) => post.id !== parseInt(blogId));
        const shuffled = others.sort(() => Math.random() - 0.5);
        setRelatedPosts(shuffled);
        setDisplayedPosts(shuffled.slice(0, 2)); // Initially display 2 random posts
    }, [blogId]);

    // Handle sliding to the previous set of related posts
    const handlePrev = () => {
        const newIndex = currentIndex === 0 ? Math.floor((relatedPosts.length - 1) / 2) : currentIndex - 1;
        setCurrentIndex(newIndex);
        setDisplayedPosts(relatedPosts.slice(newIndex * 2, newIndex * 2 + 2));
    };

    // Handle sliding to the next set of related posts
    const handleNext = () => {
        const newIndex = currentIndex === Math.floor((relatedPosts.length - 1) / 2) ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
        setDisplayedPosts(relatedPosts.slice(newIndex * 2, newIndex * 2 + 2));
    };

    if (!blog) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                <p className="text-white text-lg">Blog not found</p>
            </div>
        );
    }

    return (
        <div className="bg-primary text-primary min-h-screen">
            {/* Header */}
            <Header />
            {/* First Section: Title, Author, Author Icon, Published Date, and Image */}
            <section className="py-10 px-4">
                <div className="w-full max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl font-bold mb-4 text-center mx-[30px]">{blog.blogTitle}</h1>
                        <div className="flex items-center mb-6 flex-col mx-8">
                            <div className="flex items-center mb-6 justify-between w-full">
                                <div className='flex flex-row items-center'>
                                    <img
                                        src={blog.authorImage}
                                        alt={blog.author}
                                        className="w-10 h-10 rounded-full mr-3"
                                    />
                                    <p className="text-secondary">
                                        {blog.author}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-secondary">
                                        {blog.publishedDate}
                                    </p>
                                </div>
                            </div>
                            <img
                                src={blog.image}
                                alt={blog.blogTitle}
                                className="w-full h-96 object-cover rounded-xl mb-8"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Second Section: Blog Subtitle and Description */}
            <section className="py-10 px-4">
                <div className="w-full max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="text-2xl font-semibold mb-4 text-center">{blog.blogSubTitle}</h2>
                        <p className="text-secondary text-center">{blog.blogDescription}</p>
                    </motion.div>
                </div>
            </section>

            {/* Third Section: Challenges Information */}
            <section className="py-6 sm:py-10 px-4">
                <div className="w-full max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        {blog.challenges.map((challenge, index) => (
                            <div
                                key={index}
                                className="flex flex-col md:flex-row gap-6 mb-8"
                            >
                                {/* Text Content */}
                                <div className="flex flex-col justify-center items-start w-full md:w-1/2">
                                    <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-5 text-center md:text-left">
                                        Challenges & Solutions
                                    </h3>
                                    <h4 className="text-lg sm:text-xl font-medium mb-2">
                                        {challenge.title}
                                    </h4>
                                    <p className="text-secondary text-sm sm:text-base mb-2">
                                        {challenge.description}
                                    </p>
                                    <p className="text-secondary text-sm sm:text-base">
                                        <strong>Solution:</strong> {challenge.solutions}
                                    </p>
                                </div>

                                {/* Image */}
                                <div className="w-full md:w-1/2">
                                    <img
                                        src={challenge.image}
                                        alt={challenge.title}
                                        className="w-full h-48 sm:h-64 md:h-50 object-cover rounded-xl"
                                    />
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Fourth Section: Related Articles (Similar to IndustryDetail's Other Projects) */}
            <section className="py-10 px-4">
                <div className="w-full max-w-4xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-8 text-center">Related Articles</h2>
                    <div className="relative">
                        {/* Cards Container */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {displayedPosts.map((post) => (
                                <motion.div
                                    key={post.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6 
                             hover:bg-white/15 hover:border-blue-400/30 hover:shadow-xl
                             transition-all duration-300 cursor-pointer"
                                    onClick={() => navigate(`/BlogMain/blogDetails/${post.id}`)}
                                >
                                    <div className="w-full h-40 rounded-lg mb-4 overflow-hidden">
                                        {post.image ? (
                                            <img
                                                src={post.image}
                                                alt={post.blogTitle}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gray-500 flex items-center justify-center">
                                                <span className="text-secondary text-sm">No Image</span>
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="text-xl font-medium mb-2">{post.blogTitle}</h3>
                                    <p className="text-secondary">{post.blogDescription}</p>
                                </motion.div>
                            ))}
                        </div>
                        {/* Navigation Arrows */}
                        <div className="flex justify-center mt-6 space-x-4">
                            <button
                                onClick={handlePrev}
                                className="p-2 bg-gray-700 rounded-full hover:bg-gray-600"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button
                                onClick={handleNext}
                                className="p-2 bg-gray-700 rounded-full hover:bg-gray-600"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            {/*Chatbot Widget*/}
            <ChatbotWidget />
            {/* Footer */}
            <Footer />
        </div>
    );
};

export default BlogDetail;