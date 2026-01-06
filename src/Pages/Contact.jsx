import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../Components/header';
import Footer from '../Components/footer';
import CustomButton from '../Components/customButton';
import ChatbotWidget from '../Components/chatBox';
import { saveSubmission } from '../Database/IndexedDb'; // Adjust the path as needed

const ContactUs = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        jobTitle: '',
        email: '',
        phone: '',
        companyName: '',
        country: '',
        message: '',
    });
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    useEffect(() => {
        const fetchCountries = async () => {
            setLoading(true);
            try {
                const response = await fetch('https://restcountries.com/v3.1/all');
                if (!response.ok) {
                    throw new Error('Failed to fetch countries');
                }
                const data = await response.json();
                const sortedCountries = data.sort((a, b) =>
                    a.name.common.localeCompare(b.name.common)
                );
                setCountries(sortedCountries);
            } catch (error) {
                console.error('Error fetching countries:', error);
                setCountries([
                    { name: { common: 'USA' } },
                    { name: { common: 'Canada' } },
                    { name: { common: 'UK' } },
                    { name: { common: 'Australia' } },
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchCountries();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setIsDropdownOpen(false);
    };

    const handleFocus = () => setIsDropdownOpen(true);
    const handleBlur = () => setIsDropdownOpen(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSubmitStatus(null);

        try {
            await saveSubmission(formData);
            setSubmitStatus('success');
            setFormData({
                firstName: '',
                lastName: '',
                jobTitle: '',
                email: '',
                phone: '',
                companyName: '',
                country: '',
                message: '',
            });
            alert('Form submitted successfully and saved to database!');
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus('error');
            alert('Error saving form submission. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-primary min-h-screen">
            <Header />
            <section className="py-16 px-4">
                <div className="w-full max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl font-bold text-primary mb-8 text-center">
                            How would you like to contact us?
                        </h1>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="md:w-2/3">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Keep all your existing form fields unchanged */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-secondary mb-2" htmlFor="firstName">
                                                First name
                                            </label>
                                            <input
                                                type="text"
                                                id="firstName"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                                                placeholder="First name"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-secondary mb-2" htmlFor="lastName">
                                                Last name
                                            </label>
                                            <input
                                                type="text"
                                                id="lastName"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                                                placeholder="Last name"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-secondary mb-2" htmlFor="jobTitle">
                                            Job title
                                        </label>
                                        <input
                                            type="text"
                                            id="jobTitle"
                                            name="jobTitle"
                                            value={formData.jobTitle}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                                            placeholder="Job title"
                                        />
                                    </div>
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
                                    <div>
                                        <label className="block text-secondary mb-2" htmlFor="phone">
                                            Phone
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                                            placeholder="Phone"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-secondary mb-2" htmlFor="companyName">
                                            Company name
                                        </label>
                                        <input
                                            type="text"
                                            id="companyName"
                                            name="companyName"
                                            value={formData.companyName}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                                            placeholder="Company name"
                                        />
                                    </div>
                                    <div className="relative">
                                        <label className="block text-secondary mb-2" htmlFor="country">
                                            Country
                                        </label>
                                        <select
                                            id="country"
                                            name="country"
                                            value={formData.country}
                                            onChange={handleChange}
                                            onFocus={handleFocus}
                                            onBlur={handleBlur}
                                            className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-secondary focus:outline-none focus:ring-2 focus:ring-blue-400/50 appearance-none pr-10"
                                            disabled={loading}
                                        >
                                            <option value="" className="text-secondary bg-primary">
                                                {loading ? 'Loading countries...' : 'Select a country'}
                                            </option>
                                            {countries.map((country) => (
                                                <option
                                                    key={country.name.common}
                                                    value={country.name.common}
                                                    className="text-secondary bg-primary primary-hover"
                                                >
                                                    {country.name.common}
                                                </option>
                                            ))}
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none top-8">
                                            {isDropdownOpen ? (
                                                <svg
                                                    className="w-4 h-4 text-secondary"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
                                                </svg>
                                            ) : (
                                                <svg
                                                    className="w-4 h-4 text-secondary"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                                </svg>
                                            )}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-secondary mb-2" htmlFor="message">
                                            Write something that you want to request
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400/50 h-32 resize-none"
                                            placeholder="Your message"
                                            required
                                        />
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <input type="checkbox" id="privacy" required className="text-blue-400" />
                                        <label htmlFor="privacy" className="text-secondary text-sm">
                                            By contacting, you agree to the processing your personal data by AI solutions as described in the{' '}
                                            <a href="#" className="text-blue-400 hover:underline">
                                                policy statement
                                            </a>.
                                        </label>
                                    </div>
                                    <div className="flex justify-center">
                                        <CustomButton type='submit' disabled={loading}>
                                            {loading ? 'Submitting...' : 'Submit'}
                                        </CustomButton>
                                    </div>
                                    {submitStatus === 'success' && (
                                        <p className="text-green-400 text-center">Submission saved successfully!</p>
                                    )}
                                    {submitStatus === 'error' && (
                                        <p className="text-red-400 text-center">Error saving submission. Please try again.</p>
                                    )}
                                </form>
                            </div>
                            {/* Rest of your component remains unchanged */}
                            <div className="md:w-1/3 space-y-6">
                                <div className="p-6 bg-white/5 backdrop-blur-lg rounded-xl border border-white/20">
                                    <h3 className="text-xl font-semibold text-primary mb-2">Give us a call.</h3>
                                    <p className="text-secondary">1-294-323-478</p>
                                </div>
                                <div className="p-6 bg-white/5 backdrop-blur-lg rounded-xl border border-white/20">
                                    <h3 className="text-xl font-semibold text-primary mb-2">Chat with us.</h3>
                                    <p className="text-secondary mb-4">
                                        Get product info, help, and live chat with admins
                                    </p>
                                    <CustomButton>Let's Chat</CustomButton>
                                </div>
                                <div className="p-6 bg-white/5 backdrop-blur-lg rounded-xl border border-white/20">
                                    <h3 className="text-xl font-semibold text-primary mb-2">Leave us some feedback.</h3>
                                    <p className="text-secondary mb-4">Good or bad, we love to hear it all.</p>
                                    <CustomButton>Send Feedback</CustomButton>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
            <ChatbotWidget />
            <Footer />
        </div>
    );
};

export default ContactUs;