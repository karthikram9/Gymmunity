import React from 'react';
import { ArrowRight, Apple, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section style={{
            minHeight: '100vh',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            padding: '0 5%',
            overflow: 'hidden',
            backgroundColor: '#111'
        }}>
            {/* Background Image Placeholder using CSS */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop")',
                backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.4, zIndex: 0
            }}></div>

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '600px', paddingTop: '100px' }} className="animate-fade-in">
                <h1 style={{ fontSize: '5rem', lineHeight: 1.1, marginBottom: '24px' }}>
                    YOUR FITNESS <br />
                    <span style={{ color: 'var(--accent-yellow)' }}>JOURNEY BEGINS HERE</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '40px', maxWidth: '450px' }}>
                    Our state-of-the-art facilities and expert trainers are here to help you achieve your fitness goals, no matter your starting point.
                </p>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <Link to="/client-login" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1rem', textDecoration: 'none' }}>
                        Client Login <div className="btn-icon"><ArrowRight size={16} /></div>
                    </Link>
                    <Link to="/trainer-login" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1rem', textDecoration: 'none', backgroundColor: '#fff', border: '1px solid #ddd' }}>
                        Trainer Login <div className="btn-icon" style={{ backgroundColor: 'var(--accent-yellow)', color: '#000' }}><ArrowRight size={16} /></div>
                    </Link>
                </div>

                <div style={{ marginTop: '100px', display: 'flex', gap: '24px', alignItems: 'flex-end' }}>
                    <div>
                        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>9464 Columbia Ave. New York</p>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Hero;
