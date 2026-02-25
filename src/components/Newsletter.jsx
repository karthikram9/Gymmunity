import React from 'react';

const Newsletter = () => {
    return (
        <section style={{ padding: '80px 5%', display: 'flex', gap: '40px', alignItems: 'center', backgroundColor: 'var(--bg-darker)' }}>
            <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', maxWidth: '400px' }}>
                    SIGNUP OUR NEWSLETTER TO GET UPDATE INFORMATION, INSIGHT OR NEWS.
                </h2>

                <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', maxWidth: '500px' }}>
                    <input
                        type="email"
                        placeholder="Email..."
                        style={{
                            flex: 1, backgroundColor: 'transparent', border: 'none',
                            borderBottom: '1px solid #444', color: '#fff', padding: '12px 0', outline: 'none'
                        }}
                    />
                    <button className="btn-primary" style={{ borderRadius: '8px', padding: '12px 24px' }}>
                        Subscribe
                    </button>
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                    We respect your privacy. Your information is safe and will never be shared.
                </p>
            </div>

            <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{
                    width: '100%', maxWidth: '400px', height: '200px',
                    backgroundColor: '#333', borderRadius: '16px', overflow: 'hidden', position: 'relative'
                }}>
                    {/* Map placeholder */}
                    <img
                        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5, filter: 'grayscale(100%)' }}
                        alt="Map location"
                    />
                    <div style={{ position: 'absolute', top: '16px', left: '16px', backgroundColor: '#fff', color: '#000', padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' }}>
                        9464 Columbia Ave.<br />New York, NY 10023
                    </div>
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'var(--accent-yellow)' }}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
