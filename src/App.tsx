import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import { lazy, Suspense, useState } from "react";
import MainLayout from "@/components/layout/MainLayout";
import Land from "@/pages/Land";
import Films from "@/pages/Films";
import FilmDetail from "@/pages/FilmDetail";
import Photography from "@/pages/Photography";
import PhotographyDetail from "@/pages/PhotographyDetail";
import GetInTouch from "./pages/GetInTouch";
import WeddingPhotography from "./pages/Photo";
import OriginalsShowcase from "./pages/OriginalShowcase";
// import DomeGallery from "./pages/DomeGallery";

const Home = lazy(() => import("./pages/Home"));

const ChatbotButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hello! 👋 I'm your AI assistant. How can I help you today?",
      isBot: true,
      time: "now",
    },
  ]);
  const [inputText, setInputText] = useState("");

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const sendMessage = () => {
    if (inputText.trim()) {
      const newMessage = { text: inputText, isBot: false, time: "now" };
      setMessages((prev) => [...prev, newMessage]);
      setInputText("");

      setTimeout(() => {
        const botResponse = {
          text: "Thanks for your message! I'm here to help. This is a demo response.",
          isBot: true,
          time: "now",
        };
        setMessages((prev) => [...prev, botResponse]);
      }, 1000);
    }
  };

const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleChat}
          className="relative group bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 hover:from-purple-700 hover:via-blue-700 hover:to-indigo-800 text-white rounded-full p-4 shadow-2xl transition-all duration-500 hover:scale-110 hover:rotate-3 transform"
          aria-label="Open chatbot"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full blur opacity-40 group-hover:opacity-60 animate-pulse"></div>

          <div className="relative">
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 transform transition-transform duration-300 rotate-90"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7 transform transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-bounce"></div>
              </div>
            )}
          </div>
        </button>
      </div>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-96 h-[32rem] bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl transform transition-all duration-500 animate-in slide-in-from-bottom-4">
          <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white p-5 rounded-t-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-blue-400/20 animate-pulse"></div>
            <div className="relative flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-lg">AI Assistant</h3>
                <p className="text-white/80 text-xs flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                  Online & Ready to Help
                </p>
              </div>
            </div>
          </div>

          <div className="h-72 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50/50 to-white/80 backdrop-blur-sm">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.isBot ? "justify-start" : "justify-end"} animate-in slide-in-from-bottom-2`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-2xl shadow-lg ${
                    message.isBot
                      ? "bg-white/90 text-gray-800 border border-gray-200/50 backdrop-blur-sm"
                      : "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-purple-200"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-white/70 backdrop-blur-xl border-t border-gray-200/50 rounded-b-2xl">
            <div className="flex space-x-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message... ✨"
                className="flex-1 px-4 py-3 bg-white/80 border border-gray-200/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent backdrop-blur-sm transition-all duration-300 text-sm placeholder-gray-500"
              />
              <button
                onClick={sendMessage}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white p-3 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-purple-200 group"
              >
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-0.5 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

function App() {
  const location = useLocation();
  const isLandPage = location.pathname === '/';

  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen bg-white">
          <div className="text-blue-900 text-lg animate-pulse">
          </div>
        </div>
      }
    >
      <Routes>
        {/* Land page without layout */}
        {/* <Route path="/" element={<Home />} /> */}
        
        {/* All other pages with MainLayout */}
        <Route
          path="/"
          element={
            <MainLayout>
              <Outlet />
            </MainLayout>
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/films" element={<Films />} />
          <Route path="/film/:id" element={<FilmDetail />} />
          <Route path="/photography" element={<Photography />} />
          <Route path="/photography/:id" element={<PhotographyDetail />} />
          <Route path="/get-in-touch" element={<GetInTouch />} />
          <Route path="/photo" element={<WeddingPhotography />} />
          <Route path="/originals" element={<OriginalsShowcase />} />
        </Route>
      </Routes>

      {/* Chatbot only shows when NOT on land page */}
      {!isLandPage && <ChatbotButton />}
    </Suspense>
  );
}

export default App;