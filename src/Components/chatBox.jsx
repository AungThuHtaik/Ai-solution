import React, { useState, useEffect } from 'react';
import "../index.css";

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Handle screen size detection
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Chatbot Button - Simple circular button */}
      <button
        onClick={toggleChatbot}
        className="bg-[#00f2e4] text-white rounded-full w-14 h-14 shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus:outline-none"
        aria-label="Chat with AI assistant"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chatbot Container */}
      <div
        className={`
          absolute bottom-20 right-0
          ${isMobile ? 'w-[90vw] max-w-[400px]' : 'w-96'}
          h-[500px] max-h-[80vh]
          bg-white rounded-lg shadow-lg overflow-hidden 
          transition-all duration-300 
          ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}
          border-[#00f2e4]
        `}
        style={{ transformOrigin: 'bottom right' }}
      >
        {/* Chatbot Header - Simplified */}
        <div className="bg-primary text-[#00f2e4] p-3 flex justify-between items-center">
          <div className="flex items-center">
            <span className="font-bold">AI Assistant</span>
          </div>
          <button
            onClick={toggleChatbot}
            className="text-[#00f2e4] hover:text-gray-200 focus:outline-none"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Chatbot Frame */}
        <div className="w-full h-[calc(100%-48px)]">
          <iframe
            src="https://www.chatbase.co/chatbot-iframe/hU0EFbCmpZ8jXS3iaHlLl"
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen
            title="AI Solutions Chatbot"
            className="bg-white"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ChatbotWidget;