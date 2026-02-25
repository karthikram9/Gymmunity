import React, { useState } from 'react';
import { Search, Bell, Settings, LogOut, Activity, Users, DollarSign, Target, Plus, X, Calendar, Edit2, Trash2, ArrowUpRight, MoreHorizontal, Sun, Moon } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

// Mock Data for the chart
const activityData = [
    { name: 'Mon', active: 30 },
    { name: 'Tue', active: 45 },
    { name: 'Wed', active: 35 },
    { name: 'Thu', active: 60 },
    { name: 'Fri', active: 55 },
    { name: 'Sat', active: 75 },
    { name: 'Sun', active: 65 },
];

const TrainerDashboard = () => {
    // State for clients
    const [clients, setClients] = useState([
        { id: 1, name: 'David R.', plan: 'Premium', status: 'Active', expiry: '2026-08-15', payment: 'Paid', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=200&auto=format&fit=crop', requirements: 'Gain Muscle' },
        { id: 2, name: 'Alex P.', plan: 'Advanced', status: 'Expiring Soon', expiry: '2026-03-01', payment: 'Pending', image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=200&auto=format&fit=crop', requirements: 'Lean' },
        { id: 3, name: 'Sarah M.', plan: 'Basic', status: 'Active', expiry: '2026-11-20', payment: 'Paid', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=200&auto=format&fit=crop', requirements: 'Lose Fat' },
        { id: 4, name: 'John Arnold', plan: 'Premium', status: 'Active', expiry: '2026-09-10', payment: 'Paid', image: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&auto=format&fit=crop', requirements: 'Gain Muscle' }
    ]);

    // Modal States
    const [selectedClient, setSelectedClient] = useState(null);
    const [isAddMode, setIsAddMode] = useState(false);

    // Form State for Add Client
    const [newClient, setNewClient] = useState({ name: '', plan: 'Premium', expiry: '', payment: 'Pending', image: '', requirements: 'Gain Muscle' });
    const [showQR, setShowQR] = useState(false);

    // Dynamic metrics
    const totalClients = clients.length;
    const activeClients = clients.filter(c => c.status === 'Active').length;

    // Helper to calculate percentages for the goals radial chart replacement
    const goalCounts = clients.reduce((acc, curr) => {
        acc[curr.requirements] = (acc[curr.requirements] || 0) + 1;
        return acc;
    }, {});
    const getPercent = (goal) => Math.round(((goalCounts[goal] || 0) / Math.max(totalClients, 1)) * 100);

    const handleAddClient = (e) => {
        e.preventDefault();
        const clientImage = newClient.image || 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=200&auto=format&fit=crop';
        setClients([...clients, { ...newClient, image: clientImage, id: Date.now(), status: newClient.payment === 'Paid' ? 'Active' : 'Pending Activation' }]);
        setIsAddMode(false);
        setShowQR(false);
        setNewClient({ name: '', plan: 'Premium', expiry: '', payment: 'Pending', image: '', requirements: 'Gain Muscle' });
    };

    const handleRemoveClient = (id) => {
        setClients(clients.filter(c => c.id !== id));
        setSelectedClient(null);
    };

    return (
        <div style={{
            display: 'flex',
            minHeight: '100vh',
            backgroundColor: '#0d0f11', // Very dark background from design
            color: '#e2e8f0',
            fontFamily: '"Inter", sans-serif',
            overflow: 'hidden' // Prevent overall scrolling, let sections scroll if needed
        }}>
            {/* SIDEBAR */}
            <aside style={{
                width: '260px',
                backgroundColor: '#15171e', // Slightly lighter dark
                padding: '24px 20px',
                display: 'flex',
                flexDirection: 'column',
                borderRight: '1px solid #2d3139'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
                    <div style={{
                        width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#10b981',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#000'
                    }}>
                        TB
                    </div>
                    <div>
                        <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#fff', margin: 0 }}>Coach John</h3>
                        <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>@coachjohn Pro</p>
                    </div>
                </div>

                <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '0.5px' }}>
                    Main Menu
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                    {/* Active Link */}
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: '#10b981', textDecoration: 'none', fontWeight: '500' }}>
                        <Users size={18} /> Dashboard
                    </a>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }}>
                        <Activity size={18} /> Analytics
                    </a>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#94a3b8', textDecoration: 'none' }}>
                        <Target size={18} /> Goals
                    </a>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#94a3b8', textDecoration: 'none' }}>
                        <Calendar size={18} /> Timelines
                    </a>
                </nav>

                <div style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', marginBottom: '16px', marginTop: '32px', letterSpacing: '0.5px' }}>
                    Settings & Help
                </div>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: '#94a3b8', textDecoration: 'none' }}>
                        <Settings size={18} /> Settings
                    </a>
                </nav>
            </aside>

            {/* MAIN CONTENT */}
            <main style={{ flex: 1, padding: '32px 40px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>

                {/* HEADER ROW */}
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <p style={{ color: '#94a3b8', fontSize: '14px', margin: '0 0 4px 0' }}>Good morning</p>
                        <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#fff', margin: 0 }}>Welcome Back !</h1>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                            <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid #2d3139', backgroundColor: 'transparent', color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                <Search size={18} />
                            </button>
                            <button style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid #2d3139', backgroundColor: 'transparent', color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
                                <Bell size={18} />
                                <span style={{ position: 'absolute', top: '8px', right: '10px', width: '8px', height: '8px', backgroundColor: '#10b981', borderRadius: '50%' }}></span>
                            </button>
                        </div>
                        <div style={{ width: '1px', height: '24px', backgroundColor: '#2d3139', margin: '0 8px' }}></div>
                        <div style={{ display: 'flex', gap: '8px', backgroundColor: '#15171e', padding: '4px', borderRadius: '24px', border: '1px solid #2d3139' }}>
                            <button style={{ background: 'transparent', border: 'none', color: '#94a3b8', padding: '6px', cursor: 'pointer' }}><Sun size={16} /></button>
                            <button style={{ background: '#2d3139', border: 'none', color: '#fff', padding: '6px', borderRadius: '50%', cursor: 'pointer' }}><Moon size={16} /></button>
                        </div>
                    </div>
                </header>

                {/* METRICS ROW */}
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '24px', borderBottom: '1px solid #2d3139' }}>
                    <div>
                        <p style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '8px' }}>Total Clients</p>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                            <span style={{ fontSize: '24px', fontWeight: '600', color: '#fff' }}>{totalClients}</span>
                            <span style={{ color: '#94a3b8', fontSize: '13px' }}>users</span>
                        </div>
                    </div>
                    <div>
                        <p style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '8px' }}>Active Plans</p>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                            <span style={{ fontSize: '24px', fontWeight: '600', color: '#fff' }}>{activeClients}</span>
                            <span style={{ color: '#94a3b8', fontSize: '13px' }}>active</span>
                        </div>
                    </div>
                    <div>
                        <p style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '8px' }}>Monthly Income</p>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                            <span style={{ fontSize: '24px', fontWeight: '600', color: '#fff' }}>$3,450</span>
                        </div>
                    </div>
                    <div>
                        <p style={{ color: '#94a3b8', fontSize: '13px', marginBottom: '8px' }}>Daily Income</p>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                            <span style={{ fontSize: '24px', fontWeight: '600', color: '#fff' }}>$120</span>
                        </div>
                    </div>
                </div>

                {/* TOP GRID (3 Items matching the image's radial, wave, and side list) */}
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(350px, 1.2fr) minmax(280px, 1fr)', gap: '24px' }}>

                    {/* Item 1: Client Goals Breakdown (Replacing the Radial Chart from image) */}
                    <div style={{ backgroundColor: '#15171e', borderRadius: '24px', padding: '24px', border: '1px solid #2d3139', display: 'flex', gap: '24px', alignItems: 'center' }}>
                        {/* CSS Circle mimicking the radial progress */}
                        <div style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '50%', background: 'conic-gradient(#10b981 0% 45%, #3b82f6 45% 75%, #2d3139 75% 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: '96px', height: '96px', borderRadius: '50%', backgroundColor: '#15171e', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ fontSize: '24px', fontWeight: '700', color: '#fff' }}>{getPercent('Gain Muscle')}%</span>
                                <span style={{ fontSize: '11px', color: '#94a3b8' }}>Muscle</span>
                            </div>
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ width: '8px', height: '8px', borderRadius: '4px', backgroundColor: '#10b981' }}></span><span style={{ fontSize: '13px', color: '#94a3b8' }}>Gain Muscle</span></div>
                                <span style={{ fontSize: '13px', fontWeight: '500', color: '#fff' }}>{getPercent('Gain Muscle')}%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ width: '8px', height: '8px', borderRadius: '4px', backgroundColor: '#3b82f6' }}></span><span style={{ fontSize: '13px', color: '#94a3b8' }}>Lose Fat</span></div>
                                <span style={{ fontSize: '13px', fontWeight: '500', color: '#fff' }}>{getPercent('Lose Fat')}%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ width: '8px', height: '8px', borderRadius: '4px', backgroundColor: '#2d3139' }}></span><span style={{ fontSize: '13px', color: '#94a3b8' }}>Lean</span></div>
                                <span style={{ fontSize: '13px', fontWeight: '500', color: '#fff' }}>{getPercent('Lean')}%</span>
                            </div>
                        </div>
                    </div>

                    {/* Item 2: Activity Trend (Replacing Heart Rate) */}
                    <div style={{ backgroundColor: '#15171e', borderRadius: '24px', padding: '24px', border: '1px solid #2d3139', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <h3 style={{ fontSize: '16px', fontWeight: '500', color: '#fff', margin: 0 }}>Client Activity Trend</h3>
                            <button style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}><MoreHorizontal size={20} /></button>
                        </div>

                        <div style={{ flex: 1, minHeight: '120px', width: '100%', marginLeft: '-10px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={activityData}>
                                    <defs>
                                        <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <Tooltip contentStyle={{ backgroundColor: '#15171e', border: '1px solid #2d3139', borderRadius: '8px' }} itemStyle={{ color: '#10b981' }} />
                                    <Area type="monotone" dataKey="active" stroke="#10b981" fillOpacity={1} fill="url(#colorActive)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div style={{ display: 'flex', gap: '24px', marginTop: '16px' }}>
                            <div>
                                <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px 0' }}>Current</p>
                                <span style={{ fontSize: '14px', color: '#fff', fontWeight: '600' }}>65 <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 'normal' }}>active</span></span>
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px 0' }}>Average</p>
                                <span style={{ fontSize: '14px', color: '#fff', fontWeight: '600' }}>51 <span style={{ fontSize: '12px', color: '#94a3b8', fontWeight: 'normal' }}>/day</span></span>
                            </div>
                        </div>
                    </div>

                    {/* Item 3: Client Alerts (Replacing Fitness Goal Building) */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '500', color: '#fff', margin: '0 0 8px 0', lineHeight: '1.3' }}>Action Required <br /><span style={{ color: '#94a3b8', fontSize: '14px', fontWeight: 'normal' }}>Expiring & Pending</span></h3>

                        {/* List cards */}
                        {clients.filter(c => c.status !== 'Active').slice(0, 3).map((client, idx) => (
                            <div key={idx} style={{ backgroundColor: '#15171e', borderRadius: '16px', padding: '16px', border: '1px solid #2d3139', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: '#2d3139', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Calendar size={18} color="#94a3b8" />
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '14px', fontWeight: '500', color: '#fff', margin: '0 0 4px 0' }}>{client.name}</h4>
                                        <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>{client.status}</p>
                                    </div>
                                </div>
                                <div style={{ fontSize: '11px', fontWeight: '600', padding: '4px 8px', borderRadius: '12px', border: '1px solid #2d3139', color: client.payment === 'Pending' ? '#f59e0b' : '#ef4444' }}>
                                    {client.payment === 'Pending' ? 'Unpaid' : client.expiry}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* BOTTOM GRID */}
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(450px, 1.8fr) minmax(300px, 1fr)', gap: '24px' }}>

                    {/* Main Client List (Replacing Recommended activity) */}
                    <div style={{ backgroundColor: '#15171e', borderRadius: '24px', padding: '24px', border: '1px solid #2d3139' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: '500', color: '#fff', margin: 0 }}>Client Directory</h3>
                            <button style={{ backgroundColor: '#2d3139', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px' }} onClick={() => setIsAddMode(true)}>
                                <Plus size={14} /> Add Client
                            </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {clients.map(client => (
                                <div key={client.id} onClick={() => setSelectedClient(client)} style={{
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px',
                                    backgroundColor: 'transparent', borderBottom: '1px solid #2d3139', cursor: 'pointer',
                                    transition: 'background-color 0.2s'
                                }} onMouseOver={e => e.currentTarget.style.backgroundColor = '#1c1f26'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
                                        <img src={client.image} alt={client.name} style={{ width: '40px', height: '40px', borderRadius: '10px', objectFit: 'cover' }} />
                                        <div>
                                            <h4 style={{ fontSize: '15px', fontWeight: '500', color: '#fff', margin: '0 0 4px 0' }}>{client.name}</h4>
                                            <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>{client.plan} • Goal: {client.requirements}</p>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                                        <div style={{ textAlign: 'right' }}>
                                            <p style={{ fontSize: '13px', color: '#fff', margin: '0 0 4px 0' }}>{client.payment}</p>
                                            <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>Exp: {client.expiry}</p>
                                        </div>
                                        <button style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Access/Featured Clients (Replacing "Trainer" cards) */}
                    <div style={{ backgroundColor: '#15171e', borderRadius: '24px', padding: '24px', border: '1px solid #2d3139', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: '500', color: '#fff', margin: 0 }}>Top Clients</h3>
                            <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #2d3139', color: '#fff', width: '32px', height: '32px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                                <ArrowUpRight size={16} />
                            </button>
                        </div>

                        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
                            {clients.slice(0, 2).map((client, idx) => (
                                <div key={idx} style={{
                                    position: 'relative', minWidth: '140px', height: '180px', borderRadius: '16px', overflow: 'hidden',
                                    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0)), url(${client.image})`,
                                    backgroundSize: 'cover', backgroundPosition: 'center'
                                }}>
                                    <div style={{ position: 'absolute', bottom: '16px', left: '12px' }}>
                                        <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#fff', margin: '0 0 2px 0' }}>{client.name}</h4>
                                        <p style={{ fontSize: '10px', color: '#10b981', margin: 0 }}>{client.plan} plan</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </main>

            {/* KEEP EXISTING MODALS, update dark styling slightly to match */}
            {/* Add Client Modal */}
            {isAddMode && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ backgroundColor: '#15171e', border: '1px solid #2d3139', padding: '32px', borderRadius: '24px', width: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>Add New Client</h3>
                            <button onClick={() => { setIsAddMode(false); setShowQR(false); }} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#fff' }}><X /></button>
                        </div>
                        <form onSubmit={handleAddClient} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <input type="text" placeholder="Client Name" required value={newClient.name} onChange={e => setNewClient({ ...newClient, name: e.target.value })} style={{ padding: '12px', backgroundColor: '#0d0f11', border: '1px solid #2d3139', color: '#fff', borderRadius: '8px' }} />
                            <div style={{ display: 'flex', gap: '16px' }}>
                                <select value={newClient.plan} onChange={e => setNewClient({ ...newClient, plan: e.target.value })} style={{ flex: 1, padding: '12px', backgroundColor: '#0d0f11', border: '1px solid #2d3139', color: '#fff', borderRadius: '8px' }}>
                                    <option value="Premium">Premium Plan</option>
                                    <option value="Advanced">Advanced Plan</option>
                                    <option value="Basic">Basic Plan</option>
                                </select>
                                <select value={newClient.requirements} onChange={e => setNewClient({ ...newClient, requirements: e.target.value })} style={{ flex: 1, padding: '12px', backgroundColor: '#0d0f11', border: '1px solid #2d3139', color: '#fff', borderRadius: '8px' }}>
                                    <option value="Gain Muscle">Gain Muscle</option>
                                    <option value="Lose Fat">Lose Fat</option>
                                    <option value="Lean">Lean</option>
                                </select>
                            </div>
                            <input type="date" required value={newClient.expiry} onChange={e => setNewClient({ ...newClient, expiry: e.target.value })} style={{ padding: '12px', backgroundColor: '#0d0f11', border: '1px solid #2d3139', color: '#fff', borderRadius: '8px' }} />
                            <input type="url" placeholder="Client Image URL (optional)" value={newClient.image} onChange={e => setNewClient({ ...newClient, image: e.target.value })} style={{ padding: '12px', backgroundColor: '#0d0f11', border: '1px solid #2d3139', color: '#fff', borderRadius: '8px' }} />

                            <div style={{ padding: '16px', backgroundColor: '#0d0f11', border: '1px solid #2d3139', borderRadius: '8px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                    <span style={{ fontWeight: 500, fontSize: '14px' }}>Payment Status: <span style={{ color: newClient.payment === 'Paid' ? '#10b981' : '#f59e0b' }}>{newClient.payment}</span></span>
                                    {newClient.payment === 'Pending' && (
                                        <button type="button" onClick={() => setShowQR(!showQR)} style={{ padding: '6px 12px', backgroundColor: '#2d3139', color: '#fff', borderRadius: '4px', fontSize: '12px', border: 'none', cursor: 'pointer' }}>
                                            {showQR ? 'Hide QR' : 'Show Mobile QR'}
                                        </button>
                                    )}
                                </div>
                                {showQR && newClient.payment === 'Pending' && (
                                    <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#fff', borderRadius: '8px', marginBottom: '16px' }}>
                                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=simulate-payment" alt="Payment QR" style={{ width: '150px', height: '150px' }} />
                                        <p style={{ color: '#000', fontSize: '12px', marginTop: '12px', fontWeight: 'bold' }}>Scan to Pay</p>
                                        <button type="button" onClick={() => setNewClient({ ...newClient, payment: 'Paid' })} style={{ marginTop: '12px', padding: '8px 16px', backgroundColor: '#10b981', color: '#fff', borderRadius: '4px', border: 'none', cursor: 'pointer', fontSize: '12px' }}>
                                            Simulate Successful Scan
                                        </button>
                                    </div>
                                )}
                            </div>
                            <button type="submit" style={{ backgroundColor: '#10b981', color: '#000', padding: '12px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', marginTop: '8px' }}>Save Client</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Client Details Modal */}
            {selectedClient && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ backgroundColor: '#15171e', borderRadius: '24px', border: '1px solid #2d3139', width: '600px', overflow: 'hidden' }}>
                        <div style={{ position: 'relative', height: '200px' }}>
                            <img src={selectedClient.image} alt={selectedClient.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, #15171e, transparent)' }}></div>
                            <button onClick={() => setSelectedClient(null)} style={{ position: 'absolute', top: '16px', right: '16px', backgroundColor: 'rgba(0,0,0,0.5)', padding: '8px', borderRadius: '50%', border: 'none', cursor: 'pointer' }}><X color="#fff" size={20} /></button>
                        </div>
                        <div style={{ padding: '32px', marginTop: '-40px', position: 'relative', zIndex: 2 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                                <div>
                                    <h2 style={{ fontSize: '24px', margin: '0 0 4px 0', color: '#fff' }}>{selectedClient.name}</h2>
                                    <p style={{ color: '#94a3b8', margin: 0, fontSize: '14px' }}>{selectedClient.plan} Plan Member • Goal: {selectedClient.requirements}</p>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button style={{ backgroundColor: '#2d3139', color: '#fff', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}><Edit2 size={16} /></button>
                                    <button onClick={() => handleRemoveClient(selectedClient.id)} style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '8px', borderRadius: '8px', cursor: 'pointer' }}><Trash2 size={16} /></button>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', padding: '20px', backgroundColor: '#0d0f11', border: '1px solid #2d3139', borderRadius: '12px', marginBottom: '24px' }}>
                                <div>
                                    <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px 0' }}>Status</p>
                                    <p style={{ fontWeight: 500, margin: 0, color: selectedClient.status === 'Active' ? '#10b981' : '#ef4444' }}>{selectedClient.status}</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px 0' }}>Expiry Date</p>
                                    <p style={{ fontWeight: 500, margin: 0, color: '#fff' }}>{selectedClient.expiry}</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px 0' }}>Payment</p>
                                    <p style={{ fontWeight: 500, margin: 0, color: selectedClient.payment === 'Paid' ? '#10b981' : '#f59e0b' }}>{selectedClient.payment}</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '16px' }}>
                                <button style={{ flex: 1, padding: '12px', backgroundColor: '#2d3139', color: '#fff', borderRadius: '8px', fontWeight: 500, border: 'none', cursor: 'pointer' }}>View Diet Plan</button>
                                <button style={{ flex: 1, padding: '12px', backgroundColor: '#10b981', color: '#000', borderRadius: '8px', fontWeight: 600, border: 'none', cursor: 'pointer' }}>Assign Workout</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TrainerDashboard;

