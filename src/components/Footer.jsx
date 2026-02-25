import React from 'react';
import { BicepsFlexed } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#fff', color: '#000', padding: '60px 5%', borderRadius: '40px 40px 0 0', marginTop: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
                <div style={{ maxWidth: '300px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
                        <div style={{ color: 'var(--accent-yellow)', display: 'flex', alignItems: 'center' }}>
                            <BicepsFlexed size={32} color="#000" />
                        </div>
                        <h2 style={{ letterSpacing: '2px', fontSize: '24px', fontWeight: 700 }}>GYM</h2>
                    </div>
                    <p style={{ fontSize: '14px', color: '#666', marginBottom: '24px' }}>
                        9464 Columbia Ave.<br />New York, NY 10029<br />support@gym.com
                    </p>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button style={{ width: '32px', height: '32px', border: '1px solid #ddd', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>X</button>
                        <button style={{ width: '32px', height: '32px', border: '1px solid #ddd', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>in</button>
                        <button style={{ width: '32px', height: '32px', border: '1px solid #ddd', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>ig</button>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '80px' }}>
                    <div>
                        <h4 style={{ marginBottom: '24px', fontSize: '16px' }}>Menu</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', color: '#666' }}>
                            <li><a href="#">Home</a></li>
                            <li><a href="#">Membership</a></li>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Blog</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '24px', fontSize: '16px' }}>Quick Links</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', color: '#666' }}>
                            <li><a href="#">Login</a></li>
                            <li><a href="#">Register</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '24px', fontSize: '16px' }}>Operational</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', color: '#666' }}>
                            <li>Every day: 9:00 - 22:00</li>
                            <li>Sat - Sun: 8:00 - 21:00</li>
                        </ul>
                        <br />
                        <h4 style={{ marginBottom: '16px', fontSize: '16px' }}>New Schedule?</h4>
                        <p style={{ fontSize: '14px', fontWeight: 'bold' }}>+ (123) 8800-887-8980</p>
                    </div>
                </div>
            </div>

            <div style={{ borderTop: '1px solid #eee', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#888' }}>
                <p>Copyright © GYM. All Rights Reserved.</p>
                <button style={{ width: '40px', height: '40px', backgroundColor: '#000', color: '#fff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    ↑
                </button>
            </div>
        </footer>
    );
};

export default Footer;
