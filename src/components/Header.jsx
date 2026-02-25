import React from 'react';
import { BicepsFlexed } from 'lucide-react';

const Header = () => {
    return (
        <header style={{
            position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100,
            padding: '24px 5%', display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ color: 'var(--accent-yellow)', display: 'flex', alignItems: 'center' }}>
                    <BicepsFlexed size={32} />
                </div>
                <h2 style={{ letterSpacing: '2px', fontSize: '24px' }}>GYM</h2>
            </div>
        </header>
    );
};

export default Header;
