import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

const PlanCard = ({ title, price, features, isPopular, isPremium }) => (
    <div style={{
        backgroundColor: isPremium ? '#fff' : 'var(--bg-card)',
        color: isPremium ? '#000' : '#fff',
        padding: '40px',
        borderRadius: '24px',
        position: 'relative',
        transform: isPopular ? 'scale(1.05)' : 'scale(1)',
        zIndex: isPopular ? 2 : 1,
        transition: 'all 0.3s ease'
    }} className="card-hover">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h3 style={{ fontSize: '2rem' }}>{title}</h3>
            <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 'bold', fontFamily: 'var(--font-heading)' }}>${price}</span>
                <span style={{ fontSize: '0.9rem', color: isPremium ? '#666' : '#aaa' }}>/month</span>
            </div>
        </div>

        {isPremium && (
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'space-between', marginBottom: '32px' }}>
                Order now <div className="btn-icon" style={{ backgroundColor: '#fff' }}><ArrowRight size={16} style={{ color: '#000' }} /></div>
            </button>
        )}

        {!isPremium && <div style={{ height: '1px', backgroundColor: '#444', marginBottom: '32px' }}></div>}

        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {features.map((feature, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: isPremium ? '#000' : 'var(--text-muted)' }}>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `1px solid ${isPremium ? '#000' : '#444'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Check size={12} />
                    </div>
                    <span style={{ fontSize: '0.9rem' }}>{feature}</span>
                </li>
            ))}
        </ul>

        {!isPremium && (
            <button style={{ marginTop: '32px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem' }}>
                Learn more <ArrowRight size={14} />
            </button>
        )}
    </div>
);

const Memberships = () => {
    return (
        <section id="memberships" style={{ padding: '80px 5%', backgroundColor: '#161616' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ display: 'flex' }}>
                        <div style={{ width: '30px', height: '30px', backgroundColor: '#444', clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}></div>
                        <div style={{ width: '30px', height: '30px', backgroundColor: '#444', clipPath: 'polygon(0 0, 100% 50%, 0 100%)', marginLeft: '-15px' }}></div>
                    </div>
                </div>
                <h2 style={{ fontSize: '3rem', textAlign: 'right', maxWidth: '500px' }}>
                    FLEXIBLE MEMBERSHIP PLANS TO SUIT YOUR LIFESTYLE
                </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', alignItems: 'center' }}>
                <PlanCard
                    title="Premium" price="320" isPremium={true} isPopular={true}
                    features={['Professional Trainers', 'All Facilities', 'Free Drinks and Supplement', 'Diet Program']}
                />
                <PlanCard
                    title="Advanced" price="120"
                    features={['Professional Trainers', 'All Facilities', 'Select Facilities Access']}
                />
                <PlanCard
                    title="Basic" price="70"
                    features={['Gym Access', 'Locker Room', 'Basic Machines']}
                />
                <PlanCard
                    title="Family" price="580"
                    features={['Up to 4 Members', 'All Facilities', 'Group Classes', 'Diet Program']}
                />
            </div>
        </section>
    );
};

export default Memberships;
