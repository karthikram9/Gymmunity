import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowRight, User, Lock, BicepsFlexed } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Determine role based on URL path
    const isTrainer = location.pathname.includes('trainer');
    const roleTitle = isTrainer ? 'Trainer' : 'Client';
    const redirectPath = isTrainer ? '/trainer' : '/client';

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        // Simulate login logic, then redirect
        if (username && password) {
            navigate(redirectPath);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'var(--bg-darker)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div style={{
                backgroundColor: 'var(--bg-card)',
                padding: '48px',
                borderRadius: 'var(--radius-lg)',
                width: '100%',
                maxWidth: '480px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                border: '1px solid #333'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                        <div style={{ color: 'var(--accent-yellow)', display: 'flex', alignItems: 'center' }}>
                            <BicepsFlexed size={48} />
                        </div>
                        <h2 style={{ letterSpacing: '2px', fontSize: '24px', fontWeight: 700 }}>GYM</h2>
                    </div>
                </div>
                <h1 style={{ fontSize: '2rem', marginBottom: '8px', textAlign: 'center' }}>{roleTitle} Login</h1>
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '40px' }}>Enter your credentials to access your dashboard</p>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Username</label>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)', color: '#888' }}>
                                <User size={18} />
                            </div>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                required
                                style={{
                                    width: '100%', padding: '14px 14px 14px 44px',
                                    backgroundColor: '#1a1a1a', border: '1px solid #444',
                                    color: '#fff', borderRadius: '8px', fontSize: '16px', outline: 'none'
                                }}
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '50%', left: '16px', transform: 'translateY(-50%)', color: '#888' }}>
                                <Lock size={18} />
                            </div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                                style={{
                                    width: '100%', padding: '14px 14px 14px 44px',
                                    backgroundColor: '#1a1a1a', border: '1px solid #444',
                                    color: '#fff', borderRadius: '8px', fontSize: '16px', outline: 'none'
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <a href="#" style={{ fontSize: '14px', color: 'var(--accent-yellow)' }}>Forgot password?</a>
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                        Sign In <ArrowRight size={18} />
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '32px' }}>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                        Don't have an account? <a href="#" style={{ color: 'var(--accent-yellow)', fontWeight: 600 }}>Contact support</a>
                    </p>
                </div>
            </div >
        </div >
    );
};

export default Login;
