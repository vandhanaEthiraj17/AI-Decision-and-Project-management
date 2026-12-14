import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../api/api';
import { Key, Info, X } from 'lucide-react';

interface LoginProps {
    onLogin: () => void;
}

const Login = ({ onLogin }: LoginProps) => {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showLegalModal, setShowLegalModal] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Atlassian flow usually does Email -> Next -> Password, but we'll do both or handle password toggling
        if (!showPassword) {
            // First step user typed email. Show password now.
            if (!identifier) {
                setError("Please enter your email or username.");
                return;
            }
            setShowPassword(true);
            setError('');
            return;
        }

        setError('');
        setLoading(true);
        try {
            const response = await authService.login({ username: identifier, password });
            localStorage.setItem('token', response.data.access_token);
            onLogin();
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Incorrect username/email or password.');
        } finally {
            setLoading(false);
        }
    };

    const handleSocialLogin = async (provider: string) => {
        setLoading(true);
        setError('');
        try {
            // Simulated OAuth payload capture boundary
            const emailPlaceholder = `${provider.toLowerCase()}_user@example.com`;
            const response = await authService.socialLogin({ email: emailPlaceholder, provider });
            localStorage.setItem('token', response.data.access_token);
            onLogin();
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || `Failed to authenticate with ${provider}.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans relative overflow-hidden">
            {/* Background illustrations can optionally sit here */}
            
            <div className="w-full max-w-[400px] px-8 py-6 z-10 bg-white">
                <div className="text-center mb-6">
                    <h1 className="text-xl font-bold text-[#172b4d] tracking-tight">Log in to NexaAI</h1>
                </div>

                {error && (
                    <div className="mb-6 px-4 py-3 bg-[#ffebe6] text-[#bf2600] rounded text-sm font-medium flex items-center gap-2">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                        <span>{error}</span>
                    </div>
                )}

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-[#42526e]">Email *</label>
                        <input
                            type="text"
                            required
                            placeholder="Enter your email"
                            className="w-full px-3 py-2 border-2 border-[#4c9aff] rounded-[3px] text-sm text-[#172b4d] focus:outline-none placeholder:text-[#7a869a]"
                            value={identifier}
                            onChange={(e) => setIdentifier(e.target.value)}
                            disabled={showPassword}
                        />
                    </div>

                    {showPassword && (
                        <div className="space-y-1 animate-in fade-in slide-in-from-top-2">
                            <label className="text-xs font-bold text-[#42526e]">Password *</label>
                            <input
                                type="password"
                                required={showPassword}
                                placeholder="Enter password"
                                className="w-full px-3 py-2 border-2 border-[#dfe1e6] focus:border-[#4c9aff] rounded-[3px] text-sm text-[#172b4d] focus:outline-none transition-colors"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoFocus
                            />
                        </div>
                    )}

                    {!showPassword && (
                        <div className="flex items-center gap-2 pt-1">
                            <input 
                                type="checkbox" 
                                id="remember"
                                className="w-[14px] h-[14px] rounded-[3px] border-[#dfe1e6] text-[#0052cc] focus:ring-[#0052cc] cursor-pointer"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            <label htmlFor="remember" className="text-sm text-[#42526e] cursor-pointer cursor-pointer flex items-center gap-1">
                                Remember me <Info size={14} className="text-[#6554c0] bg-white rounded-full fill-[#cfc9fc] stroke-[#6554c0]" />
                            </label>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 bg-[#0052cc] hover:bg-[#0047b3] text-white rounded-[3px] font-semibold text-[14px] transition-colors flex items-center justify-center mt-2"
                    >
                        {loading ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        ) : "Continue"}
                    </button>
                    
                    {showPassword && (
                        <div className="text-center pt-2">
                            <a href="#" className="flex justify-center text-sm font-medium text-[#0052cc] hover:underline">Forgot password?</a>
                        </div>
                    )}
                </form>

                <div className="mt-6 text-center text-[12px] font-semibold text-[#5e6c84]">Or login with:</div>

                <div className="mt-3">
                    <button onClick={() => handleSocialLogin('Passkey')} className="w-full py-2.5 bg-white hover:bg-[#f4f5f7] text-[#42526e] border border-[#dfe1e6] shadow-[0_1px_1px_rgba(9,30,66,0.05)] rounded-[3px] font-bold text-sm transition-colors flex items-center justify-center gap-2">
                        <Key size={16} strokeWidth={2.5} className="text-[#172b4d]" />
                        Passkey
                    </button>
                </div>

                <div className="mt-4 text-center text-[12px] font-semibold text-[#5e6c84]">Or continue with:</div>

                <div className="mt-3 flex flex-col gap-2.5">
                    <button onClick={() => handleSocialLogin('Google')} className="w-full h-10 bg-white hover:bg-[#f4f5f7] text-[#42526e] border border-[#dfe1e6] shadow-[0_1px_1px_rgba(9,30,66,0.05)] rounded-[3px] font-bold text-sm transition-colors flex items-center justify-center relative">
                        <svg className="absolute left-4 w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                        Google
                    </button>
                    <button onClick={() => handleSocialLogin('Microsoft')} className="w-full h-10 bg-white hover:bg-[#f4f5f7] text-[#42526e] border border-[#dfe1e6] shadow-[0_1px_1px_rgba(9,30,66,0.05)] rounded-[3px] font-bold text-sm transition-colors flex items-center justify-center relative">
                        <svg className="absolute left-4 w-5 h-5" viewBox="0 0 21 21"><path fill="#f25022" d="M1 1h9v9H1z"/><path fill="#00a4ef" d="M1 11h9v9H1z"/><path fill="#7fba00" d="M11 1h9v9h-9z"/><path fill="#ffb900" d="M11 11h9v9h-9z"/></svg>
                        Microsoft
                    </button>
                    <button onClick={() => handleSocialLogin('Apple')} className="w-full h-10 bg-white hover:bg-[#f4f5f7] text-[#42526e] border border-[#dfe1e6] shadow-[0_1px_1px_rgba(9,30,66,0.05)] rounded-[3px] font-bold text-sm transition-colors flex items-center justify-center relative">
                        <svg className="absolute left-4 w-[22px] h-[22px]" viewBox="0 0 24 24"><path fill="#000" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.641-.026 2.669-1.48 3.666-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.68.727-1.334 2.208-1.144 3.572 1.353.104 2.656-.637 3.431-1.56z"/></svg>
                        Apple
                    </button>
                    <button onClick={() => handleSocialLogin('Slack')} className="w-full h-10 bg-white hover:bg-[#f4f5f7] text-[#42526e] border border-[#dfe1e6] shadow-[0_1px_1px_rgba(9,30,66,0.05)] rounded-[3px] font-bold text-sm transition-colors flex items-center justify-center relative">
                        <svg className="absolute left-4 w-5 h-5" viewBox="0 0 24 24"><path fill="#e01e5a" d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52z"/><path fill="#e01e5a" d="M6.313 15.165a2.527 2.527 0 0 1 2.521-2.52h6.314a2.528 2.528 0 0 1 2.521 2.52 2.528 2.528 0 0 1-2.521 2.523H8.834a2.528 2.528 0 0 1-2.521-2.523z"/><path fill="#36c5f0" d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834z"/><path fill="#36c5f0" d="M8.834 6.313a2.528 2.528 0 0 1 2.521 2.521v6.314a2.528 2.528 0 0 1-2.521 2.521 2.528 2.528 0 0 1-2.521-2.521V8.834a2.528 2.528 0 0 1 2.521-2.521z"/><path fill="#2eb67d" d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.52h-2.522v-2.52z"/><path fill="#2eb67d" d="M17.686 8.834a2.528 2.528 0 0 1-2.522 2.52h-6.314A2.528 2.528 0 0 1 6.33 8.834a2.528 2.528 0 0 1 2.52-2.52h6.314a2.528 2.528 0 0 1 2.522 2.52z"/><path fill="#ecb22e" d="M15.165 18.956a2.528 2.528 0 0 1 2.522 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.522-2.522v-2.522h2.522z"/><path fill="#ecb22e" d="M15.165 17.686a2.528 2.528 0 0 1-2.522-2.521v-6.314a2.528 2.528 0 0 1 2.522-2.52A2.528 2.528 0 0 1 17.687 8.83a2.528 2.528 0 0 1 2.521 2.52v6.315a2.528 2.528 0 0 1-2.522 2.522z"/></svg>
                        Slack
                    </button>
                </div>

                <div className="mt-6 flex justify-center text-[14px]">
                    <a href="#" className="text-[#0052cc] hover:underline">Can't log in?</a>
                    <span className="mx-2 text-[#ebecf0]">•</span>
                    <Link to="/register" className="text-[#0052cc] hover:underline">Create an account</Link>
                </div>

                {/* Divider Line */}
                <hr className="my-8 border-[#ebecf0]" />

                <div className="text-center pb-4">
                    <div className="text-[12px] text-[#5e6c84] flex justify-center gap-2 font-medium">
                        <button onClick={() => setShowLegalModal('Privacy Policy')} className="hover:underline">Privacy Policy</button>
                        <span>•</span>
                        <button onClick={() => setShowLegalModal('User Notice')} className="hover:underline">User Notice</button>
                    </div>
                </div>
            </div>

            {/* Legal Modal */}
            {showLegalModal && (
                 <div className="fixed inset-0 bg-[#091e42]/60 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[3px] shadow-[0_8px_16px_rgba(9,30,66,0.25)] max-w-lg w-full p-8 animate-in zoom-in-95 relative">
                        <button onClick={() => setShowLegalModal(null)} className="absolute top-4 right-4 text-[#42526e] hover:text-[#172b4d] p-1 bg-white hover:bg-[#f4f5f7] rounded-sm transition-colors">
                            <X size={20} />
                        </button>
                        <h2 className="text-2xl font-bold text-[#172b4d] mb-4">{showLegalModal}</h2>
                        <div className="text-sm text-[#42526e] space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                            <p>This is a simulated placeholder for the {showLegalModal}. In a real production application, this section would contain detailed legal terms regarding data collection, privacy commitments, service level agreements, and user responsibilities.</p>
                            <p><strong>1. Data Collection:</strong> We collect necessary data to provide our PM-AI services to you effectively.</p>
                            <p><strong>2. Usage:</strong> Your input metrics and AI interactions are securely encrypted.</p>
                            <p className="pb-4"><strong>3. Contact:</strong> For any legal queries, contact legal@nexa-ai.com</p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-[#dfe1e6] flex justify-end">
                            <button onClick={() => setShowLegalModal(null)} className="h-9 px-4 bg-[#0052cc] hover:bg-[#0047b3] text-white font-semibold text-sm rounded-[3px] transition-colors rounded-3px">Acknowledge</button>
                        </div>
                    </div>
                 </div>
            )}
        </div>
    );
};

export default Login;
