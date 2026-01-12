'use client';

import { motion } from 'framer-motion';

export default function BotDemo() {
    return (
        <div className="w-full h-full bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl p-6 relative overflow-hidden">
            {/* Chat container */}
            <div className="h-full flex flex-col bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden">
                {/* Chat header */}
                <div className="p-4 border-b border-white/10 flex items-center">
                    <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <div className="ml-auto text-sm text-white/70">Bot Demo</div>
                </div>

                {/* Chat messages */}
                <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {/* Bot message */}
                    <div className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-bold mr-3">B</div>
                        <div className="bg-white/10 text-white/90 px-4 py-2 rounded-lg rounded-tl-none max-w-xs">
                            Hello! I'm your AI assistant. How can I help you today?
                        </div>
                    </div>

                    {/* User message */}
                    <div className="flex justify-end">
                        <div className="bg-white/20 text-white px-4 py-2 rounded-lg rounded-tr-none max-w-xs">
                            What can you do?
                        </div>
                    </div>

                    {/* Bot typing indicator */}
                    <div className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-bold mr-3">B</div>
                        <div className="flex space-x-1 items-center bg-white/10 px-3 py-2 rounded-lg rounded-tl-none">
                            <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                            <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                            <div className="w-2 h-2 bg-white/70 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                    </div>
                </div>

                {/* Input area */}
                <div className="p-4 border-t border-white/10">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="w-full bg-white/5 border border-white/10 rounded-full py-2 px-4 pr-10 text-white/90 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20"
                        />
                        <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Animated background elements */}
            <motion.div
                className="absolute -top-20 -right-20 w-40 h-40 bg-purple-400/20 rounded-full mix-blend-overlay"
                animate={{
                    y: [0, -30, 0],
                    x: [0, 20, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            <motion.div
                className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-400/20 rounded-full mix-blend-overlay"
                animate={{
                    y: [0, 20, 0],
                    x: [0, -15, 0],
                    scale: [1, 0.9, 1],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
            />
        </div>
    );
}
