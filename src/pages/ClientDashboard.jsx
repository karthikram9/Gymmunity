import React from 'react';
import { CreditCard, Calendar, Activity, Utensils } from 'lucide-react';

const ClientDashboard = () => {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-darker)', padding: '40px 5%' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h1 style={{ fontSize: '2.5rem' }}>MY DASHBOARD</h1>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <span>David R.</span>
                    <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=100&auto=format&fit=crop" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} alt="Profile" />
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {/* Today's Workout */}
                    <div style={{ backgroundColor: 'var(--bg-card)', padding: '32px', borderRadius: 'var(--radius-lg)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}><Activity color="var(--accent-yellow)" /> Today's Workout</h2>
                            <span style={{ padding: '4px 12px', backgroundColor: 'rgba(253, 219, 58, 0.2)', color: 'var(--accent-yellow)', borderRadius: '12px', fontSize: '14px' }}>Chest & Triceps</span>
                        </div>

                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {['Barbell Bench Press (4x10)', 'Incline Dumbbell Press (3x12)', 'Cable Flyes (3x15)', 'Tricep Pushdowns (4x12)'].map((exercise, i) => (
                                <li key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', backgroundColor: '#333', borderRadius: '8px' }}>
                                    <span>{exercise}</span>
                                    <input type="checkbox" style={{ width: '20px', height: '20px', accentColor: 'var(--accent-yellow)' }} />
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Diet Plan */}
                    <div style={{ backgroundColor: 'var(--bg-card)', padding: '32px', borderRadius: 'var(--radius-lg)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}><Utensils color="var(--accent-yellow)" /> Diet Plan</h2>
                            <button style={{ color: 'var(--accent-yellow)', fontSize: '14px' }}>View Full Week</button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div style={{ padding: '16px', border: '1px solid #444', borderRadius: '12px' }}>
                                <h4 style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Breakfast</h4>
                                <p>Oatmeal with whey protein, bananas, and a side of 4 eggs.</p>
                            </div>
                            <div style={{ padding: '16px', border: '1px solid #444', borderRadius: '12px' }}>
                                <h4 style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>Lunch</h4>
                                <p>Chicken breast, brown rice, and broccoli.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {/* Membership Status */}
                    <div style={{ backgroundColor: 'var(--accent-yellow)', color: '#000', padding: '32px', borderRadius: 'var(--radius-lg)' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Membership</h2>
                        <div style={{ marginBottom: '24px' }}>
                            <p style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>Current Plan</p>
                            <p style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: 'var(--font-heading)' }}>Premium</p>
                        </div>
                        <div style={{ marginBottom: '24px' }}>
                            <p style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>Valid Until</p>
                            <p style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={18} /> Aug 15, 2026</p>
                        </div>
                        <button style={{ width: '100%', padding: '12px', backgroundColor: '#000', color: '#fff', borderRadius: '8px', fontWeight: 'bold' }}>
                            Renew Membership
                        </button>
                        <p style={{ fontSize: '12px', textAlign: 'center', marginTop: '12px', color: '#555' }}>
                            Renewal reminder: 7 days until expiry
                        </p>
                    </div>

                    {/* Payment History */}
                    <div style={{ backgroundColor: 'var(--bg-card)', padding: '32px', borderRadius: 'var(--radius-lg)' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}><CreditCard color="var(--accent-yellow)" /> Payments</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid #444' }}>
                                <div>
                                    <p style={{ fontWeight: 600 }}>July 2026</p>
                                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Premium Plan</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>Paid</p>
                                    <p style={{ fontSize: '14px' }}>$320</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <div>
                                    <p style={{ fontWeight: 600 }}>June 2026</p>
                                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Premium Plan</p>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>Paid</p>
                                    <p style={{ fontSize: '14px' }}>$320</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
