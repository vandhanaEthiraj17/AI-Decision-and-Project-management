import { useState } from 'react';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import { SearchProvider } from '../context/SearchContext';

const Layout = ({ children }: { children: React.ReactNode }) => {
    const [collapsed, setCollapsed] = useState(false);
    return (
        <SearchProvider>
            <div className="flex h-screen overflow-hidden bg-[#F4F5F7]">
                <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                    <TopNav />
                    <main className="flex-1 overflow-y-auto p-6">
                        <div className="max-w-7xl mx-auto">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </SearchProvider>
    );
};

export default Layout;
