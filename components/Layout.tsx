import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  onBack?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, title, subtitle, onBack }) => {
  return (
    <div className="min-h-screen bg-[#e0e5ec] text-gray-700 p-4 md:p-8 font-sans selection:bg-blue-200 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-300/30 rounded-full blur-[80px] -z-0 pointer-events-none mix-blend-multiply opacity-70"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-300/30 rounded-full blur-[100px] -z-0 pointer-events-none mix-blend-multiply opacity-70"></div>
      <div className="fixed top-[40%] left-[20%] w-[300px] h-[300px] bg-teal-200/20 rounded-full blur-[60px] -z-0 pointer-events-none mix-blend-multiply opacity-50"></div>

      <div className="relative z-10">
        <header className="max-w-4xl mx-auto mb-8 flex items-center justify-between">
            <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 drop-shadow-sm tracking-tight">{title}</h1>
            {subtitle && <p className="text-gray-500 mt-1 text-sm md:text-base font-medium">{subtitle}</p>}
            </div>
            {onBack && (
                <button 
                    onClick={onBack}
                    className="w-12 h-12 rounded-full bg-[#e0e5ec] flex items-center justify-center text-gray-600 shadow-[6px_6px_12px_#b8b9be,-6px_-6px_12px_#ffffff] active:shadow-[inset_4px_4px_8px_#b8b9be,inset_-4px_-4px_8px_#ffffff] transition-all hover:text-blue-600 hover:scale-105"
                    aria-label="Go Back"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>
            )}
        </header>
        
        <main className="max-w-4xl mx-auto pb-12">
            {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;