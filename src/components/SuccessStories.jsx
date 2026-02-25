import React from 'react';
import { Play } from 'lucide-react';

const SuccessStories = () => {
    return (
        <section style={{ backgroundColor: 'var(--accent-yellow)', color: '#000', padding: '100px 5%' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', marginBottom: '60px' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                        <div style={{ display: 'flex' }}>
                            <div style={{ width: '30px', height: '30px', backgroundColor: '#000', clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}></div>
                            <div style={{ width: '30px', height: '30px', backgroundColor: '#000', clipPath: 'polygon(0 0, 100% 50%, 0 100%)', marginLeft: '-15px' }}></div>
                        </div>
                        <h2 style={{ fontSize: '3rem' }}>SUCCESS STORIES</h2>
                    </div>
                    <p style={{ fontWeight: 500, maxWidth: '400px', marginBottom: '40px' }}>
                        Don't just take our word for it. Hear from our satisfied members who have transformed their lives at the GYM.
                    </p>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <button style={{ width: '40px', height: '40px', backgroundColor: '#000', color: 'var(--accent-yellow)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>←</button>
                        <button style={{ width: '40px', height: '40px', backgroundColor: '#000', color: 'var(--accent-yellow)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>→</button>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                    {/* Story Card 1 */}
                    <div style={{ flex: 1, position: 'relative', borderRadius: '24px', overflow: 'hidden' }}>
                        <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Story 1" />
                        <div style={{ position: 'absolute', top: '16px', left: '16px', backgroundColor: '#fff', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: 'bold' }}>David R.</div>
                        <button style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '48px', height: '48px', backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Play fill="#000" size={20} />
                        </button>
                    </div>
                    {/* Story Card 2 */}
                    <div style={{ width: '120px', position: 'relative', borderRadius: '24px', overflow: 'hidden' }}>
                        <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Story 2" />
                        <div style={{ position: 'absolute', top: '16px', left: '16px', backgroundColor: '#fff', padding: '4px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: 'bold' }}>Alex P.</div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
                {[
                    { stat: "6,154", label: "Gym Members Since January 2024" },
                    { stat: "350", label: "Born a New Body Builder Champion Every Year" },
                    { stat: "90%", label: "Member got they fat burned in 3 - 6 months" },
                    { stat: "20%", label: "Mass Muscle is Increase in 6 - 12 Months Training" }
                ].map((item, i) => (
                    <div key={i} style={{ backgroundColor: '#edc420', padding: '32px', borderRadius: '24px' }}>
                        <h3 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{item.stat}</h3>
                        <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>{item.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SuccessStories;
