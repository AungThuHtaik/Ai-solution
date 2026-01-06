import { useState, useEffect } from 'react';
import IndustryCard from '../Components/IndustryCard';
import industriesData from '../SampleData/industriesData.json';
import Header from '../Components/header';
import Footer from '../Components/footer';
import ChatBox from "../Components/chatBox";

const IndustriesPage = () => {
    const [industries, setIndustries] = useState([]);

    useEffect(() => {
        setIndustries(industriesData);
    }, []);

    return (
        <>
            <Header />
            <div className="min-h-screen bg-primary flex flex-col items-center py-12">
                {/* Introduction Section */}
                <div className="w-full max-w-5xl px-4 mb-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Left: Text Content */}
                    <div className="md:w-1/2 text-center md:text-left">
                        <h1 className="text-white text-4xl font-bold mb-4 tracking-wide">Industries Transformed by AI</h1>
                        <p className="text-secondary text-lg leading-relaxed">
                            Discover how AI is revolutionizing various industries by enhancing efficiency, improving outcomes, and solving complex challenges.
                            From cybersecurity to healthcare, AI is paving the way for a smarter future.
                        </p>
                    </div>

                    {/* Right: Image */}
                    <div className="md:w-1/2 flex justify-center md:justify-end">
                        <img
                            src="https://www.internetcreation.net/wp-content/uploads/2024/02/AI-transforming-industries.jpg"
                            alt="Industries Transformation"
                            className="w-full max-w-sm rounded-xl shadow-lg object-cover border border-white/10
                 group-hover:ring-4 group-hover:ring-blue-400/30 transition-all duration-300"
                        />
                    </div>
                </div>

                <h2 className="text-3xl font-bold text-center mb-6" style={{ color: '#00f2e4' }}>Our Solutions to Various Industries</h2>
                <div className="border-t border-[#00f2e4] w-16 mx-auto mb-8"></div>

                {/* Cards Section */}
                <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
                    {industries.map((industry) => (
                        <IndustryCard key={industry.id} industry={industry} />
                    ))}
                </div>
            </div>
            <ChatBox/>
            <Footer/>
        </>

    );
};

export default IndustriesPage;
