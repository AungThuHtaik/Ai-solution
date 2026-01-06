// BlogCard.jsx
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import CustomButton from './customButton';

const BlogCard = ({ post, isFeatured = false }) => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6 shadow-lg"
        >
            <div className={`flex ${isFeatured ? 'flex-col md:flex-row' : 'flex-col md:flex-row'} gap-6`}>
                <div className={isFeatured ? 'md:w-1/2' : 'md:w-1/3'}>
                    <img
                        src={post.image || 'https://via.placeholder.com/300x200'}
                        alt={post.blogTitle}
                        className={`w-full ${isFeatured ? 'h-64' : 'h-70'} object-cover rounded-lg`}
                    />
                </div>
                <div className={`flex flex-col justify-evenly ${isFeatured ? 'md:w-1/2' : 'md:w-2/3'}`}>
                    <div>
                        <div className="flex items-center mb-2">
                            <img
                                src={post.authorImage || 'https://via.placeholder.com/40'}
                                alt={post.author}
                                className="w-8 h-8 rounded-full mr-2"
                            />
                            <p className="text-secondary text-sm">
                                {post.author} | {post.publishedDate}
                            </p>
                        </div>
                        <h3 className={`font-semibold mb-2 ${isFeatured ? 'text-2xl' : 'text-xl'}`}>
                            {post.blogTitle}
                        </h3>
                        <p className="text-secondary">{post.blogDescription}</p>
                    </div>
                    <div className="flex md:justify-start justify-center mt-4">
                        <CustomButton onClick={() => navigate(`/BlogMain/blogDetails/${post.id}`)}>
                            Read More
                        </CustomButton>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default BlogCard;