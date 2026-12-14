import { Bell, Search, PanelLeft, Bot } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useSearch } from '../context/SearchContext';
import { useNavigate } from 'react-router-dom';

const TopNav = () => {
    const { searchQuery, setSearchQuery } = useSearch();
    const [showProfile, setShowProfile] = useState(false);
    const [showNotif, setShowNotif] = useState(false);
    const navigate = useNavigate();

    const profileRef = useRef<HTMLDivElement>(null);
    const notifRef = useRef<HTMLDivElement>(null);

    // Handle clicking outside of dropdowns to close them
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
                setShowProfile(false);
            }
            if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
                setShowNotif(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <header className="h-16 border-b border-slate-100 bg-white flex items-center justify-between px-6 sticky top-0 z-10 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex items-center gap-4">
                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                    <PanelLeft size={20} />
                </button>

                <div className="h-4 w-[1px] bg-slate-200 mx-2 hidden sm:block"></div>

                <div className="relative group hidden sm:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0EA5E9] transition-colors" />
                    <input
                        type="text"
                        placeholder="Search tasks, projects, or team..."
                        className="pl-10 pr-4 py-2 bg-slate-50 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:border-slate-200 w-64 md:w-80 transition-all font-medium placeholder:text-slate-400 text-slate-700"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <button className="sm:hidden p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-colors">
                    <Search size={20} />
                </button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative" ref={notifRef}>
                    <button 
                        onClick={() => setShowNotif(!showNotif)}
                        className="p-2 text-slate-400 hover:text-[#0EA5E9] hover:bg-blue-50 rounded-lg transition-all relative"
                    >
                        <Bell size={20} strokeWidth={2} />
                        <span className="absolute top-2.5 right-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                    </button>
                    
                    {showNotif && (
                        <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg border border-slate-100 rounded-xl py-4 z-50 animate-in fade-in slide-in-from-top-2">
                            <div className="px-4 pb-2 border-b border-slate-100 flex justify-between items-center">
                                <span className="font-bold text-slate-800 text-sm">Notifications</span>
                                <span className="text-xs text-[#0EA5E9] cursor-pointer hover:underline font-medium">Mark all read</span>
                            </div>
                            <div className="max-h-64 overflow-y-auto">
                                <div className="p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors">
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                            <Bot size={16} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-700">Analytics report generated</p>
                                            <p className="text-xs text-slate-500 mt-0.5">NexaAI has finalized the Q2 summary report.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 hover:bg-slate-50 cursor-pointer transition-colors">
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-bold text-xs">CD</div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-700">Charlie added a comment</p>
                                            <p className="text-xs text-slate-500 mt-0.5">On task "User interview summary"</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="h-4 w-[1px] bg-slate-200"></div>

                <div className="relative" ref={profileRef}>
                    <button 
                        onClick={() => setShowProfile(!showProfile)}
                        className="flex items-center gap-2 hover:opacity-80 transition-opacity focus:outline-none"
                    >
                        <div className="w-8 h-8 rounded-full bg-[#172b4d] text-white flex items-center justify-center font-bold text-xs ring-2 ring-transparent focus:ring-slate-200 shadow-sm">
                            VE
                        </div>
                    </button>
                    
                    {showProfile && (
                        <div className="absolute right-0 mt-3 w-80 bg-white shadow-[0_8px_16px_rgba(9,30,66,0.25)] rounded-[3px] border border-[#dfe1e6] flex flex-col items-center py-6 z-50 overflow-hidden">
                            <div className="font-black text-slate-900 text-xl tracking-tight mb-2 leading-none">NEXA<span className="text-[#0052cc]">AI</span></div>
                            <div className="text-[14px] text-[#172b4d] font-bold mb-6">Log out of your NexaAI account</div>
                            
                            <div className="flex items-center gap-3 w-full px-6 mb-6">
                                <div className="bg-[#172b4d] text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg leading-none shrink-0 shadow-sm">
                                    VE
                                </div>
                                <div className="flex flex-col text-left overflow-hidden">
                                    <span className="font-bold text-[#172b4d] text-[14px] truncate">vandhana ethiraj</span>
                                    <span className="text-[#5e6c84] text-[12px] truncate">rockyvandhana17@gmail.com</span>
                                </div>
                            </div>

                            <div className="w-full px-6 flex flex-col gap-3">
                                <button onClick={handleLogout} className="w-full bg-[#0052cc] hover:bg-[#0047b3] text-white rounded-[3px] py-1.5 font-semibold transition-colors text-[14px]">
                                    Log out
                                </button>
                                <button className="text-[#0052cc] text-[14px] hover:underline font-medium">Log in to another account</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default TopNav;
