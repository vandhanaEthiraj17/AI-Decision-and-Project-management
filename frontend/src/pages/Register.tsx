import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../api/api';
import { X } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    
    // UI State
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [loading, setLoading] = useState(false);
    
    // OTP State
    const [showOtp, setShowOtp] = useState(false);
    const [otpCode, setOtpCode] = useState('');
    const [showLegalModal, setShowLegalModal] = useState<string | null>(null);
    
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            await authService.register(formData);
            setSuccessMsg(`OTP sent to your email. Please check your inbox.`);
            setShowOtp(true);
        } catch (err: any) {
            // This clearly triggers the banner styles "Registration failed. Please try a different username or email."
            setError(err.response?.data?.detail || 'Registration failed. Please try a different username or email.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        
        try {
            await authService.verify({ email: formData.email, otp: otpCode });
            setSuccessMsg('Account verified explicitly! Redirecting to login...');
            
            setTimeout(() => {
                navigate('/login');
            }, 2000);
            
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Invalid verification code. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Use Atlassian style layout just like Login
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center font-sans">
            <div className="w-full max-w-[400px] px-8 py-6 z-10 bg-white">
                <div className="text-center mb-6">
                    <h1 className="text-xl font-bold text-[#172b4d] tracking-tight">
                        {showOtp ? 'Verify your email' : 'Sign up for NexaAI'}
                    </h1>
                </div>

                {error && (
                    <div className="mb-6 px-4 py-3 bg-[#ffebe6] text-[#bf2600] rounded text-sm font-medium flex items-center gap-2">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                        <span>{error}</span>
                    </div>
                )}
                
                {successMsg && (
                    <div className="mb-6 px-4 py-3 bg-[#e3fcef] text-[#066637] rounded text-sm font-medium flex items-center gap-2">
                         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        <span>{successMsg}</span>
                    </div>
                )}

                {!showOtp ? (
                    <form className="space-y-4" onSubmit={handleRegister}>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#42526e]">Email Address *</label>
                            <input
                                name="email" type="email" required placeholder="Enter your email"
                                className="w-full px-3 py-2 border-2 border-[#dfe1e6] focus:border-[#4c9aff] rounded-[3px] text-sm text-[#172b4d] focus:outline-none transition-colors"
                                value={formData.email} onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#42526e]">Username *</label>
                            <input
                                name="username" type="text" required placeholder="Choose a username"
                                className="w-full px-3 py-2 border-2 border-[#dfe1e6] focus:border-[#4c9aff] rounded-[3px] text-sm text-[#172b4d] focus:outline-none transition-colors"
                                value={formData.username} onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#42526e]">Password *</label>
                            <input
                                name="password" type="password" required placeholder="Create password"
                                className="w-full px-3 py-2 border-2 border-[#dfe1e6] focus:border-[#4c9aff] rounded-[3px] text-sm text-[#172b4d] focus:outline-none transition-colors"
                                value={formData.password} onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#42526e]">Confirm Password *</label>
                            <input
                                name="confirmPassword" type="password" required placeholder="Confirm password"
                                className="w-full px-3 py-2 border-2 border-[#dfe1e6] focus:border-[#4c9aff] rounded-[3px] text-sm text-[#172b4d] focus:outline-none transition-colors"
                                value={formData.confirmPassword} onChange={handleChange}
                            />
                        </div>

                        <button
                            type="submit" disabled={loading}
                            className="w-full py-2.5 bg-[#0052cc] hover:bg-[#0047b3] text-white rounded-[3px] font-semibold text-[14px] transition-colors mt-2"
                        >
                            {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block align-middle"></span> : "Sign up"}
                        </button>
                    </form>
                ) : (
                    <form className="space-y-4" onSubmit={handleVerifyOtp}>
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-[#42526e]">6-Digit Verification Code</label>
                            <input
                                name="otpCode" type="text" maxLength={6} required placeholder="123456"
                                className="w-full px-4 py-3 text-center tracking-widest text-lg border-2 border-[#dfe1e6] focus:border-[#4c9aff] rounded-[3px] text-[#172b4d] focus:outline-none transition-colors"
                                value={otpCode} onChange={(e) => setOtpCode(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit" disabled={loading}
                            className="w-full py-2.5 bg-[#0052cc] hover:bg-[#0047b3] text-white rounded-[3px] font-semibold text-[14px] transition-colors"
                        >
                            {loading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block align-middle"></span> : "Verify Account"}
                        </button>
                    </form>
                )}

                <hr className="my-8 border-[#ebecf0]" />

                {!showOtp && (
                    <div className="flex justify-center text-[14px] mb-8">
                        <Link to="/login" className="text-[#0052cc] hover:underline">Already have an account? Log in</Link>
                    </div>
                )}
                
                <div className="text-center pb-4">
                    <div className="text-[12px] text-[#5e6c84] flex justify-center gap-2 font-medium">
                        <button onClick={() => setShowLegalModal('Privacy Policy')} className="hover:underline text-left">Privacy Policy</button>
                        <span>•</span>
                        <button onClick={() => setShowLegalModal('User Notice')} className="hover:underline text-left">User Notice</button>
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

export default Register;
