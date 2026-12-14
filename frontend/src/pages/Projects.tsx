import { useState, useEffect } from 'react';
import {
    Briefcase,
    MoreVertical,
    Plus,
    Search,
    Users,
    Calendar,
    Filter,
    BarChart3,
    X,
    FolderPlus
} from 'lucide-react';
import { CardSkeleton } from '../components/ui/Skeleton';
import { useSearch } from '../context/SearchContext';

const projects = [
    {
        id: 1,
        name: 'Website Redesign',
        description: 'Overhaul of the corporate website with modern design and improved SEO.',
        status: 'In Progress',
        progress: 65,
        team: 4,
        deadline: '2024-05-15',
        category: 'Development'
    },
    {
        id: 2,
        name: 'Mobile App Launch',
        description: 'New iOS and Android app for project tracking on the go.',
        status: 'Delayed',
        progress: 42,
        team: 6,
        deadline: '2024-04-20',
        category: 'Mobile'
    },
    {
        id: 3,
        name: 'AI Integration',
        description: 'Integrating GPT-4 for automated task summaries and risk prediction.',
        status: 'In Progress',
        progress: 88,
        team: 3,
        deadline: '2024-06-01',
        category: 'AI/ML'
    },
    {
        id: 4,
        name: 'Q2 Marketing',
        description: 'Strategic marketing campaign for the new product launch.',
        status: 'Completed',
        progress: 100,
        team: 5,
        deadline: '2024-03-31',
        category: 'Marketing'
    }
];

const Projects = () => {
    const { searchQuery, setSearchQuery } = useSearch();
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('All Projects');
    const [showNewProjectModal, setShowNewProjectModal] = useState(false);
    const [showFilterDropdown, setShowFilterDropdown] = useState(false);
    const [openMenuId, setOpenMenuId] = useState<number | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 800);
        return () => clearTimeout(timer);
    }, []);

    const filteredProjects = projects.filter(p => {
        // Filter by Tab
        if (activeTab === 'Active' && p.status !== 'In Progress') return false;
        if (activeTab === 'Completed' && p.status !== 'Completed') return false;
        if (activeTab === 'Archived' && p.status !== 'Archived') return false;
        
        // Filter by Search
        if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        
        return true;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Completed': return 'status-badge-success';
            case 'Delayed': return 'status-badge-danger';
            default: return 'status-badge-info';
        }
    };

    return (
        <div className="space-y-8 pb-10 animate-fade-in">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Projects</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage and track all active workstreams.</p>
                </div>
                <div className="flex items-center gap-3 relative">
                    <button 
                        onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                        className={`btn-secondary h-10 px-4 text-sm ${showFilterDropdown ? 'bg-slate-100' : ''}`}
                    >
                        <Filter size={16} />
                        <span>Filter</span>
                    </button>
                    
                    {showFilterDropdown && (
                        <div className="absolute top-12 right-36 w-64 bg-white border border-slate-100 shadow-xl rounded-xl z-20 p-4 animate-in fade-in slide-in-from-top-2">
                            <h4 className="font-bold text-sm text-slate-800 mb-2">Filter Options</h4>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" className="rounded" /> High Priority</label>
                                <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" className="rounded" /> Overdue</label>
                            </div>
                        </div>
                    )}

                    <button 
                        onClick={() => setShowNewProjectModal(true)}
                        className="btn-primary h-10 px-4 text-sm"
                    >
                        <Plus size={18} />
                        <span>New Project</span>
                    </button>
                </div>
            </div>

            {/* Search & Tabs */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-8">
                    {['All Projects', 'Active', 'Completed', 'Archived'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`text-sm font-semibold pb-4 -mb-4 transition-all ${activeTab === tab ? 'text-primary-600 border-b-2 border-primary-600' : 'text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                <div className="relative group max-w-xs w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary-600 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search projects..."
                        className="input-field pl-10 h-10 text-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {loading ? (
                    [1, 2, 3, 4].map(i => <CardSkeleton key={i} />)
                ) : (
                    projects.map((project) => (
                        <div key={project.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-soft hover:shadow-premium hover:-translate-y-1 transition-all duration-300 group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="bg-primary-50 text-primary-600 p-3 rounded-xl">
                                    <Briefcase size={22} />
                                </div>
                                <div className="flex items-center gap-2 relative">
                                    <span className={`status-badge ${getStatusColor(project.status)}`}>
                                        {project.status}
                                    </span>
                                    <button 
                                        onClick={() => setOpenMenuId(openMenuId === project.id ? null : project.id)}
                                        className="p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-50"
                                    >
                                        <MoreVertical size={18} />
                                    </button>

                                    {openMenuId === project.id && (
                                        <div className="absolute top-8 right-0 w-40 bg-white border border-slate-100 shadow-lg rounded-lg z-10 py-1">
                                            <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700">Edit Project</button>
                                            <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700">Manage Team</button>
                                            <button className="w-full text-left px-4 py-2 hover:bg-rose-50 text-sm text-rose-600">Delete</button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">
                                {project.name}
                            </h3>
                            <p className="text-slate-500 text-sm line-clamp-2 mb-6">
                                {project.description}
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-xs font-bold">
                                    <span className="text-slate-400 uppercase tracking-wider">Progress</span>
                                    <span className="text-slate-900">{project.progress}%</span>
                                </div>
                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary-600 rounded-full transition-all duration-1000"
                                        style={{ width: `${project.progress}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="mt-8 flex items-center justify-between border-t border-slate-50 pt-4">
                                <div className="flex items-center gap-4 text-slate-500">
                                    <div className="flex items-center gap-1.5">
                                        <Users size={16} />
                                        <span className="text-xs font-semibold">{project.team}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Calendar size={16} />
                                        <span className="text-xs font-semibold">{project.deadline.split('-').slice(1).join('/')}</span>
                                    </div>
                                </div>
                                <div className="text-primary-600">
                                    <BarChart3 size={18} />
                                </div>
                            </div>
                        </div>
                    ))
                )}
                {filteredProjects.length === 0 && !loading && (
                    <div className="col-span-full py-12 text-center text-slate-400 font-bold border-2 border-dashed border-slate-100 justify-center rounded-2xl flex flex-col items-center">
                        <FolderPlus className="w-12 h-12 mb-4 text-slate-300" />
                        No projects match your filter.
                    </div>
                )}
            </div>

            {/* New Project Modal */}
            {showNewProjectModal && (
                <div className="fixed inset-0 bg-slate-900/40 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-in zoom-in-95">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900">Create New Project</h2>
                            <button onClick={() => setShowNewProjectModal(false)} className="text-slate-400 hover:text-slate-600 p-2">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Project Name</label>
                                <input type="text" className="w-full border-2 border-slate-100 rounded-xl px-4 py-2 focus:border-primary-500 outline-none" placeholder="E.g. Website Redesign" />
                            </div>
                            <button 
                                onClick={() => setShowNewProjectModal(false)}
                                className="w-full btn-primary h-12 text-sm mt-4"
                            >
                                Create Project
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;
