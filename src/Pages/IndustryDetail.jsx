import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import industriesData from '../SampleData/industriesData.json';
import Header from '../Components/header';
import Footer from '../Components/footer';
import "../index.css";
import ChatBox from "../Components/chatBox";

const IndustryDetail = () => {
    const { cardId } = useParams();
    const navigate = useNavigate();
    const [industry, setIndustry] = useState(null);
    const [otherIndustries, setOtherIndustries] = useState([]);
    const [displayedIndustries, setDisplayedIndustries] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // Find the selected industry
        const selectedIndustry = industriesData.find((item) => item.id === parseInt(cardId));
        setIndustry(selectedIndustry);

        // Filter out the current industry to show others
        const others = industriesData.filter((item) => item.id !== parseInt(cardId));

        // Shuffle the other industries and select random ones
        const shuffled = others.sort(() => Math.random() - 0.5);
        setOtherIndustries(shuffled);
        setDisplayedIndustries(shuffled.slice(0, 2)); // Initially display 2 random industries
    }, [cardId]);

    // Handle sliding to the previous set of industries
    const handlePrev = () => {
        const newIndex = currentIndex === 0 ? Math.floor((otherIndustries.length - 1) / 2) : currentIndex - 1;
        setCurrentIndex(newIndex);
        setDisplayedIndustries(otherIndustries.slice(newIndex * 2, newIndex * 2 + 2));
    };

    // Handle sliding to the next set of industries
    const handleNext = () => {
        const newIndex = currentIndex === Math.floor((otherIndustries.length - 1) / 2) ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
        setDisplayedIndustries(otherIndustries.slice(newIndex * 2, newIndex * 2 + 2));
    };

    if (!industry) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                <p className="text-white text-lg">Industry not found</p>
            </div>
        );
    }
    return (
        <div className="bg-primary text-primary">
            <Header />
            {/* Overview Section */}
            <section className="py-10 px-4">
                <div className="w-full max-w-5xl mx-auto">
                    <h1 className="text-4xl font-bold mb-8 tracking-wide text-center">{industry.title}</h1>
                    <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
                        <div className="w-full md:w-1/2 flex justify-center">
                            <img
                                src={industry.image}
                                alt={industry.title}
                                className="w-full max-w-md h-64 sm:h-72 md:h-80 rounded-xl object-cover border border-white/10 shadow-lg"
                            />
                        </div>
                        <div className="w-full md:w-1/2 flex flex-col justify-center">
                            <h2 className="text-2xl font-semibold mb-4 text-center md:text-left">Overview of AI Solutions on the Industry</h2>
                            <p className="text-secondary leading-relaxed text-center md:text-left">{industry.overview}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section className="py-10 px-4">
                <div className="w-full max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-8 text-center text-cyan-400">Key Features</h2>
                    <div className="flex flex-col items-center gap-6">
                        {/* Top Row: 3 Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                            {industry.key_features.slice(0, 3).map((feature, index) => (
                                <div
                                    key={index}
                                    className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6 text-center shadow-lg"
                                >
                                    <div className="w-24 h-24 mx-auto mb-4 rounded-lg overflow-hidden">
                                        {feature.image ? (
                                            <img
                                                src={feature.image}
                                                alt={feature.text}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gray-500 flex items-center justify-center">
                                                <span className="text-secondary text-sm">No Image</span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-secondary">{feature.text}</p>
                                </div>
                            ))}
                        </div>
                        {/* Bottom Row: 2 Cards Centered */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">
                            {industry.key_features.slice(3, 5).map((feature, index) => (
                                <div
                                    key={index}
                                    className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6 text-center shadow-lg"
                                >
                                    <div className="w-24 h-24 mx-auto mb-4 rounded-lg overflow-hidden">
                                        {feature.image ? (
                                            <img
                                                src={feature.image}
                                                alt={feature.text}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gray-500 flex items-center justify-center">
                                                <span className="text-secondary text-sm">No Image</span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-secondary">{feature.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-10 px-4">
                <div className="w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-semibold mb-6">Benefits of AI in the Industry</h2>
                        <div className="space-y-4">
                            {Object.entries(industry.benefits).map(([key, value], index) => (
                                <div key={index}>
                                    <h3 className="text-xl font-medium">{key}</h3>
                                    <p className="text-secondary">{value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="md:w-1/2">
                        <img
                            src={industry.image}
                            alt="Benefits"
                            className="w-full h-80 rounded-xl object-cover border border-white/10 shadow-lg"
                        />
                    </div>
                </div>
            </section>

            {/* Problem Solving Section */}
            <section className="py-10 px-4">
                <div className="w-full max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-8 text-center">How AI Solutions Solve Problems</h2>
                    <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                        <div className="w-full md:w-1/2 flex justify-center">
                            <img
                                src={industry.image}
                                alt="Problem Solving"
                                className="w-full max-w-md h-80 rounded-xl object-cover border border-white/10 shadow-lg"
                            />
                        </div>
                        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                            <div className="space-y-4 max-w-lg">
                                <div>
                                    <h3 className="text-xl font-medium">Challenge</h3>
                                    <p className="text-secondary">{industry.problem_solving.Challenge}</p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-medium">AI Solution</h3>
                                    <p className="text-secondary">{industry.problem_solving.AI_Solution}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Other Projects Section */}
            <section className="py-10 px-4">
                <div className="w-full max-w-5xl mx-auto">
                    <h2 className="text-3xl font-semibold mb-8 text-center">Other Projects</h2>
                    <div className="relative">
                        {/* Cards Container */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {displayedIndustries.map((other) => (
                                <div
                                    key={other.id}
                                    onClick={() => navigate(`/IndustriesPage/industriesDetails/${other.id}`)}
                                    className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 p-6 
                             hover:bg-white/15 hover:border-blue-400/30 hover:shadow-xl 
                             transition-all duration-300 cursor-pointer"
                                >
                                    <div className="w-full h-40 rounded-lg mb-4 overflow-hidden">
                                        {other.image ? (
                                            <img
                                                src={other.image}
                                                alt={other.title}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gray-500 flex items-center justify-center">
                                                <span className="text-secondary text-sm">No Image</span>
                                            </div>
                                        )}
                                    </div>
                                    <h3 className="text-xl font-medium mb-2">{other.title}</h3>
                                    <p className="text-secondary">{other.overview}</p>
                                </div>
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


            {/* Chat Box */}
            <ChatBox />

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default IndustryDetail;