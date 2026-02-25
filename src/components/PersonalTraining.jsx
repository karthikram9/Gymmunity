import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PersonalTraining = () => {
    return (
        <section style={{ padding: '120px 5%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                    <div style={{ display: 'flex' }}>
                        <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--accent-yellow)', clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}></div>
                        <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--accent-yellow)', clipPath: 'polygon(0 0, 100% 50%, 0 100%)', marginLeft: '-20px' }}></div>
                    </div>
                    <h2 style={{ fontSize: '3rem' }}>PERSONAL TRAINING</h2>
                </div>

                <div style={{ backgroundColor: 'var(--bg-card)', padding: '40px', borderRadius: 'var(--radius-lg)', width: 'fit-content' }}>
                    <h3 style={{ fontSize: '2rem', marginBottom: '16px' }}>WE OFFER</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '32px', maxWidth: '200px' }}>Free trial sessions for new members</p>
                    <button className="btn-primary" style={{ backgroundColor: '#fff', padding: '8px 24px' }}>
                        Sign up <div className="btn-icon" style={{ backgroundColor: 'var(--accent-yellow)', color: '#000' }}><ArrowRight size={14} /></div>
                    </button>
                </div>
            </div>

            <div style={{ position: 'relative', height: '500px' }}>
                <img
                    src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
                    alt="Personal Training"
                    style={{ width: '60%', height: '100%', objectFit: 'cover', borderRadius: '24px', position: 'absolute', left: 0 }}
                />
                <div style={{
                    position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)',
                    width: '50%', backgroundColor: 'var(--bg-card)', padding: '32px', borderRadius: '24px', zIndex: 2
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                        <div style={{ backgroundColor: '#fff', color: '#000', padding: '16px', borderRadius: '16px', textAlign: 'center' }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>+10</div>
                            <div style={{ fontSize: '0.8rem' }}>Personal<br />trainers</div>
                        </div>
                        <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=200&auto=format&fit=crop" style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover' }} alt="Trainers" />
                        <button style={{ width: '40px', height: '40px', border: '1px solid #444', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                            <ArrowRight size={16} style={{ transform: 'rotate(-45deg)' }} />
                        </button>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
                        Our state-of-the-art facilities and expert trainers are here to help you achieve your fitness goals, no matter your starting point.
                    </p>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <Link to="/client-login" className="btn-primary" style={{ padding: '8px 24px', textDecoration: 'none' }}>
                            Client Login <div className="btn-icon"><ArrowRight size={14} /></div>
                        </Link>
                        <Link to="/trainer-login" className="btn-primary" style={{ padding: '8px 24px', textDecoration: 'none', backgroundColor: '#fff', border: '1px solid #ddd' }}>
                            Trainer Login <div className="btn-icon" style={{ backgroundColor: 'var(--accent-yellow)', color: '#000' }}><ArrowRight size={14} /></div>
                        </Link>
                    </div>                </div>
            </div>
        </section>
    );
};

export default PersonalTraining;
