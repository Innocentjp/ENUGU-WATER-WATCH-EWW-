const { useState, useMemo, useCallback, useEffect, useRef } = React;

const Icons = {
    WaterDrop: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path></svg>
    ),
    MapPin: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
    ),
    CheckCircle: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
    ),
    AlertTriangle: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
    ),
    XCircle: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
    ),
    X: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    ),
    Clock: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
    ),
    Sun: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>
    ),
    Moon: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>
    ),
    Droplets: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7 2.9 7 2.9s-2.29 6.16-2.29 6.16C3.57 10 3 11.09 3 12.25c0 2.22 1.8 4.05 4 4.05z"></path><path d="M16 21c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19-.57-.47-1.14-1.15-1.71-2-.57.85-1.14 1.53-1.71 2-1.14.93-1.71 2.03-1.71 3.19 0 2.22 1.8 4.05 4 4.05z"></path></svg>
    ),
    Search: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
    ),
    ShieldCheck: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
    ),
    Bank: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="9" rx="2"/><path d="M12 2 2 9h20Z"/><path d="M6 13v4"/><path d="M10 13v4"/><path d="M14 13v4"/><path d="M18 13v4"></path></svg>
    ),
    Card: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"></line></svg>
    ),
    Edit: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
    ),
    Info: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
    ),
    LogOut: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
    ),
    Camera: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
    ),
    Cpu: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
    ),
    Lock: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
    ),
    Zap: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
    ),
    Users: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
    ),
    Tag: () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
    )
};

const ENUGU_LOCATIONS = [
    'Abakpa Nike', 'Achara Layout', 'Awkunanaw', 'Coal Camp',
    'Emene', 'Independence Layout', 'Maryland', 'New Haven',
    'Ogui', 'Trans-Ekulu', 'UNEC Campus', 'Uwani'
];

const MOCK_INFRASTRUCTURE = [
    { id: 'INF-001', name: 'Abakpa Solar Borehole', type: 'Solar Borehole', ward: 'Abakpa Nike', status: 'flowing', lastReported: '12 min ago', reportsToday: 24, coordinates: { lat: 6.4641, lng: 7.5102 } },
    { id: 'INF-002', name: 'New Haven Street Tap', type: 'Public Tap', ward: 'New Haven', status: 'low', lastReported: '47 min ago', reportsToday: 9, coordinates: { lat: 6.4326, lng: 7.4906 } },
    { id: 'INF-003', name: 'UNEC Campus Borehole', type: 'Solar Borehole', ward: 'Independence Layout', status: 'flowing', lastReported: '5 min ago', reportsToday: 41, coordinates: { lat: 6.4189, lng: 7.5079 } },
    { id: 'INF-004', name: 'Ogui Road Public Tap', type: 'Public Tap', ward: 'Ogui', status: 'faulty', lastReported: '2 hr ago', reportsToday: 17, coordinates: { lat: 6.4427, lng: 7.4985 } },
    { id: 'INF-005', name: 'Trans-Ekulu Solar Tank', type: 'Solar Tank', ward: 'Trans-Ekulu', status: 'flowing', lastReported: '23 min ago', reportsToday: 18, coordinates: { lat: 6.4712, lng: 7.5234 } },
    { id: 'INF-006', name: 'Achara Layout Borehole', type: 'Solar Borehole', ward: 'Achara Layout', status: 'low', lastReported: '1 hr ago', reportsToday: 12, coordinates: { lat: 6.4198, lng: 7.4798 } }
];

const MOCK_POOLS = [
    { id: 'POOL-101', title: 'UNEC Hostel C', location: 'University of Nigeria, Enugu Campus', organizer: 'Chinedu O.', totalCost: 35000, totalGallons: 5000, claimedGallons: 3500, deadline: 'Today, 6:00 PM', urgency: 'high', isJoined: false, delivered: false, type: 'shared' },
    { id: 'POOL-102', title: 'Independence Layout Block 7', location: 'Independence Layout, Enugu', organizer: 'Adaeze N.', totalCost: 35000, totalGallons: 5000, claimedGallons: 1000, deadline: 'Tomorrow, 12:00 PM', urgency: 'medium', isJoined: false, delivered: false, type: 'shared' },
    { id: 'POOL-103', title: 'New Haven Close 3', location: 'New Haven Estate, Enugu', organizer: 'Ifeanyi K.', totalCost: 42000, totalGallons: 6000, claimedGallons: 5500, deadline: 'Today, 4:00 PM', urgency: 'high', isJoined: false, delivered: false, type: 'shared' },
    { id: 'POOL-104', title: 'Trans-Ekulu Phase 2', location: 'Trans-Ekulu, Enugu', organizer: 'Ngozi A.', totalCost: 21000, totalGallons: 3000, claimedGallons: 500, deadline: 'Tomorrow, 9:00 AM', urgency: 'low', isJoined: false, delivered: false, type: 'shared' }
];

const formatNaira = (amount) => `₦${amount.toLocaleString('en-NG')}`;

const calculateProgress = (claimed, total) => Math.min(Math.round((claimed / total) * 100), 100);

const SkeletonCard = () => (
    <div className="asset-card" style={{ gap: '1rem' }}>
        <div className="asset-card-header">
            <div className="skeleton-box" style={{ width: '44px', height: '44px', borderRadius: '8px' }}></div>
            <div className="skeleton-box" style={{ width: '80px', height: '24px', borderRadius: '99px' }}></div>
        </div>
        <div className="skeleton-box" style={{ height: '20px', width: '70%', borderRadius: '4px' }}></div>
        <div className="skeleton-box" style={{ width: '50%', height: '14px', borderRadius: '4px' }}></div>
        <div className="asset-stats">
            <div className="skeleton-box" style={{ width: '80%', height: '14px', borderRadius: '4px' }}></div>
            <div className="skeleton-box" style={{ width: '80%', height: '14px', borderRadius: '4px' }}></div>
        </div>
        <div className="skeleton-box" style={{ height: '38px', borderRadius: '8px' }}></div>
    </div>
);

const Header = ({ activeView, onViewChange, isDark, toggleTheme, onLogout }) => (
    <header className="app-header">
        <div className="header-inner container">
            <div className="brand">
                <div className="brand-icon"><Icons.WaterDrop /></div>
                <h1 className="brand-title" style={{ fontSize: '1.1rem', margin: 0 }}>Enugu WaterWatch</h1>
            </div>
            <nav className="main-nav" style={{ display: 'flex', gap: '8px' }}>
                <button className={`nav-tab ${activeView === 'tracker' ? 'nav-tab--active' : ''}`} onClick={() => onViewChange('tracker')}>
                    <Icons.MapPin /> <span>Infrastructure</span>
                </button>
                <button className={`nav-tab ${activeView === 'pooling' ? 'nav-tab--active' : ''}`} onClick={() => onViewChange('pooling')}>
                    <Icons.Droplets /> <span>Marketplace</span>
                </button>
            </nav>
            <div className="header-actions">
                <button className="theme-toggle" onClick={toggleTheme}>
                    {isDark ? <Icons.Sun /> : <Icons.Moon />}
                </button>
                <button className="theme-toggle logout-btn" onClick={onLogout} title="Logout">
                    <Icons.LogOut />
                </button>
            </div>
        </div>
    </header>
);

const Footer = () => (
    <footer className="app-footer">
        <div className="footer-inner container">
            <div className="footer-brand">
                <div className="footer-brand-icon"><Icons.WaterDrop /></div>
                <div className="footer-brand-text">
                    <strong>Enugu WaterWatch</strong>
                    <span>A proposed digital infrastructure tool designed for Enugu State.</span>
                </div>
            </div>
            <div className="footer-meta">
                <span>© {new Date().getFullYear()} Enugu State</span>
                <span>•</span>
                <span>v1.2.0 MVP</span>
            </div>
        </div>
    </footer>
);

const WelcomeBanner = ({ stats, reputation, location, onChangeLocation }) => {
    const [showTooltip, setShowTooltip] = useState(false);

    return (
        <section className="welcome-banner">
            <div className="welcome-banner-content">
                <div className="welcome-greeting-container">
                    <button className="welcome-greeting" onClick={onChangeLocation}>
                        <Icons.CheckCircle /> Welcome, {location}
                        <span style={{ marginLeft: '4px', display: 'flex', alignItems: 'center', opacity: 0.7 }}><Icons.Edit /></span>
                    </button>
                    {reputation.verified && <span className="badge-verified"><Icons.ShieldCheck /> Verified Reporter</span>}
                </div>
                <h2 className="welcome-title">Monitor Enugu's water infrastructure</h2>
                <p className="welcome-subtitle">Your verified reports keep neighborhoods informed and earn you discount points on water deliveries.</p>
                <div style={{ marginTop: '12px' }} className="reputation-wrapper">
                    <button className="points-display" onClick={() => setShowTooltip(!showTooltip)} style={{ background: 'var(--color-primary-50)', color: 'var(--color-primary)', border: '1px solid var(--color-primary-100)' }}>
                        <Icons.Tag /> <span>{reputation.points} Discount Points</span>
                        <div className="info-target">
                            <Icons.Info />
                        </div>
                    </button>
                    <div className={`reputation-tooltip ${showTooltip ? 'reputation-tooltip--open' : ''}`}>
                        <div className="tooltip-header">
                            <strong>How Discounts Work</strong>
                            <button className="tooltip-close" onClick={(e) => { e.stopPropagation(); setShowTooltip(false); }}>
                                <Icons.X />
                            </button>
                        </div>
                        <div className="tooltip-item">
                            <div className="tooltip-icon"><Icons.Camera /></div>
                            <div className="tooltip-text">
                                <strong>+10 Points: Verified Report</strong>
                                <span>Submit an AI-authenticated photo of an asset. (10 Pts = ₦100 Off)</span>
                            </div>
                        </div>
                        <div className="tooltip-item">
                            <div className="tooltip-icon"><Icons.Users /></div>
                            <div className="tooltip-text">
                                <strong>+20 Points: Smart Pooling</strong>
                                <span>Successfully coordinate a shared water tanker with neighbors.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="welcome-stats">
                <div className="stat-pill"><strong>{stats.flowing}</strong><span>Flowing</span></div>
                <div className="stat-pill"><strong>{stats.low}</strong><span>Low</span></div>
                <div className="stat-pill"><strong>{stats.faulty}</strong><span>Faulty</span></div>
            </div>
        </section>
    );
};

const StatusBadge = ({ status }) => {
    const config = { flowing: { icon: <Icons.CheckCircle />, label: 'Flowing', className: 'badge--flowing' }, low: { icon: <Icons.AlertTriangle />, label: 'Low Pressure', className: 'badge--low' }, faulty: { icon: <Icons.XCircle />, label: 'Faulty', className: 'badge--faulty' } };
    const { icon, label, className } = config[status] || config.flowing;
    return <span className={`status-badge ${className}`}><span aria-hidden="true">{icon}</span><span>{label}</span></span>;
};

const MapVisualization = ({ assets, onSelectAsset }) => {
    const mapRef = useRef(null);
    const mapInstance = useRef(null);
    const markersRef = useRef([]);

    useEffect(() => {
        if (!mapInstance.current && mapRef.current) {
            mapInstance.current = L.map(mapRef.current, { zoomControl: false, scrollWheelZoom: false }).setView([6.4584, 7.5046], 12);
            L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { attribution: '&copy; OpenStreetMap', subdomains: 'abcd', maxZoom: 19 }).addTo(mapInstance.current);
            L.control.zoom({ position: 'topright' }).addTo(mapInstance.current);
        }

        markersRef.current.forEach(marker => mapInstance.current.removeLayer(marker));
        markersRef.current = [];

        assets.forEach(asset => {
            const markerHtml = `<div class="glow-marker ${asset.status}"></div>`;
            const customIcon = L.divIcon({ className: 'custom-div-icon', html: markerHtml, iconSize: [20, 20], iconAnchor: [10, 10], popupAnchor: [0, -15] });
            const marker = L.marker([asset.coordinates.lat, asset.coordinates.lng], { icon: customIcon }).addTo(mapInstance.current);

            marker.bindPopup(`<div><strong>${asset.name}</strong><span style="color: var(--color-muted); font-size: 13px;">${asset.type}</span></div>`, { closeButton: true, offset: [0, -10], minWidth: 160 });
            marker.on('mouseover', function () { this.openPopup(); });
            marker.on('mouseout', function () { this.closePopup(); });
            marker.on('click', () => onSelectAsset(asset));

            markersRef.current.push(marker);
        });
    }, [assets, onSelectAsset]);

    return (
        <div className="map-container" role="region" aria-label="Water infrastructure map">
            <div className="map-header">
                <h3 className="map-title"><Icons.MapPin /> Live Map View</h3>
                <span className="map-legend-text">Hover to view • Click to report</span>
            </div>
            <div className="map-canvas" ref={mapRef}></div>
            <div className="map-legend">
                <div className="map-legend-item"><span className="legend-dot dot-flowing"></span> Flowing</div>
                <div className="map-legend-item"><span className="legend-dot dot-low"></span> Low Pressure</div>
                <div className="map-legend-item"><span className="legend-dot dot-faulty"></span> Faulty / Dry</div>
            </div>
        </div>
    );
};

const AssetCard = ({ asset, onReport }) => (
    <article className="asset-card">
        <div className="asset-card-header">
            <div className="asset-icon">{asset.type === 'Solar Borehole' ? <Icons.Sun /> : <Icons.Droplets />}</div>
            <StatusBadge status={asset.status} />
        </div>
        <h3 className="asset-name">{asset.name}</h3>
        <p className="asset-meta"><span>{asset.type}</span><span>•</span><span>{asset.ward}</span></p>
        <div className="asset-stats">
            <div className="asset-stat"><span className="asset-stat-label">Last report</span><span className="asset-stat-value">{asset.lastReported}</span></div>
            <div className="asset-stat"><span className="asset-stat-label">Today's count</span><span className="asset-stat-value">{asset.reportsToday}</span></div>
        </div>
        <button className="btn btn-primary btn-block" onClick={() => onReport(asset)}>Report Status</button>
    </article>
);

const PoolCard = ({ pool, onAction, onDriverOTP }) => {
    const progress = calculateProgress(pool.claimedGallons, pool.totalGallons);
    const isFull = pool.claimedGallons >= pool.totalGallons;
    const isDirect = pool.type === 'direct';

    return (
        <article className="pool-card" style={pool.delivered ? { opacity: 0.7, filter: 'grayscale(0.5)' } : {}}>
            <div className="pool-card-header">
                <div>
                    <span className={`urgency-tag urgency-tag--${isDirect ? 'high' : pool.urgency}`}>
                        {isDirect ? <Icons.Zap /> : (pool.urgency === 'high' ? <Icons.AlertTriangle /> : pool.urgency === 'medium' ? <Icons.Clock /> : <Icons.CheckCircle />)}
                        {isDirect ? 'Direct Order' : (pool.urgency === 'high' ? 'Urgent' : pool.urgency === 'medium' ? 'Active' : 'Open')}
                    </span>
                    <h3 className="pool-title">{pool.title}</h3>
                    <p className="pool-location"><Icons.MapPin /> <span>{pool.location}</span></p>
                </div>
                <div className="pool-gallons" style={{textAlign: 'center'}}>
                    <strong>{pool.totalGallons.toLocaleString()}</strong><span>gal</span>
                </div>
            </div>
            
            {!pool.delivered ? (
                <div className="pool-progress-block">
                    {!isDirect ? (
                        <>
                            <div className="pool-progress-meta">
                                <span><strong>{pool.claimedGallons.toLocaleString()} gal</strong> claimed</span>
                                <span>{progress}%</span>
                            </div>
                            <div className="progress-bar"><div className="progress-bar-fill" style={{ width: `${progress}%` }}></div></div>
                            <div className="pool-progress-meta pool-progress-meta--bottom">
                                <span>Remaining: {(pool.totalGallons - pool.claimedGallons).toLocaleString()} gal</span>
                                <span>Cost: ₦{(pool.totalCost / pool.totalGallons).toFixed(0)}/gal</span>
                            </div>
                        </>
                    ) : (
                        <div style={{ background: 'var(--color-bg)', padding: '12px', borderRadius: '8px', textAlign: 'center' }}>
                            <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--color-muted)', marginBottom: '4px' }}>Status</span>
                            <strong style={{ color: 'var(--color-primary)' }}>Dispatching to your location</strong>
                        </div>
                    )}
                </div>
            ) : (
                <div style={{ padding: '16px', background: 'var(--color-success-bg)', color: 'var(--color-success)', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold', margin: '12px 0' }}>
                    <Icons.CheckCircle /> Water Delivered & Funds Released
                </div>
            )}

            <div className="pool-footer">
                <div className="pool-footer-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>By <strong>{pool.organizer}</strong></span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#10b981', fontSize: '0.8rem', fontWeight: '600' }}>
                            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '14px', height: '14px' }}><Icons.ShieldCheck /></span>
                            Verified
                        </span>
                    </div>
                    <span className="pool-deadline"><Icons.Clock /> {pool.deadline}</span>
                </div>
                
                {!pool.delivered && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {(isFull && pool.isJoined) || (isDirect && pool.isJoined) ? (
                            <>
                                <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', padding: '8px', borderRadius: '8px', textAlign: 'center', fontSize: '0.85rem' }}>
                                    <span style={{ color: 'var(--color-muted)', display: 'block', marginBottom: '4px' }}>Secure Delivery PIN</span>
                                    <strong style={{ fontSize: '1.2rem', letterSpacing: '4px', color: 'var(--color-heading)' }}>4289</strong>
                                </div>
                                <button className="btn btn-primary" onClick={() => onDriverOTP(pool)} style={{ background: '#10b981', borderColor: '#10b981', color: 'white' }}>
                                    Driver Simulator: Enter PIN
                                </button>
                            </>
                        ) : (
                            <button className={`btn ${pool.isJoined ? 'btn-leave' : 'btn-primary'}`} onClick={() => onAction(pool)} disabled={isFull && !pool.isJoined}>
                                {pool.isJoined ? 'Manage Order' : (isFull ? 'Tanker Full' : 'Buy Water')}
                            </button>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
};

const OnboardingModal = ({ onComplete, onClose, canClose }) => {
    const [selected, setSelected] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selected) onComplete(selected);
    };

    return (
        <div className="modal-overlay" role="presentation" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', boxSizing: 'border-box', background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
            <div className="modal" role="dialog" aria-modal="true" style={{ margin: 'auto', width: '100%', maxWidth: '560px', maxHeight: 'calc(100vh - 48px)', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                <div className="modal-header" style={{ flexShrink: 0 }}>
                    <div>
                        <span className="modal-eyebrow">Welcome to WaterWatch</span>
                        <h2 className="modal-title">Where do you live?</h2>
                        <p className="modal-subtitle">Select your neighborhood to get localized water updates.</p>
                    </div>
                    {canClose && <button type="button" className="modal-close" onClick={onClose}><Icons.X /></button>}
                </div>
                <form className="modal-body" style={{ overflowY: 'auto', flex: 1 }} onSubmit={handleSubmit}>
                    <div className="location-grid">
                        {ENUGU_LOCATIONS.map(loc => (
                            <button
                                key={loc}
                                type="button"
                                className={`filter-chip ${selected === loc ? 'filter-chip--active' : ''}`}
                                onClick={() => setSelected(loc)}
                                style={{ width: '100%', justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
                            >
                                <Icons.MapPin /> {loc}
                            </button>
                        ))}
                    </div>
                    <div className="modal-actions" style={{ marginTop: '20px' }}>
                        {canClose && <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>}
                        <button type="submit" className="btn btn-primary btn-block" disabled={!selected}>
                            {canClose ? 'Update Location' : 'Continue'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const PaymentModal = ({ pool, onClose, onConfirm, reputation }) => {
    const maxAvailable = pool.totalGallons - pool.claimedGallons;
    const pricePerGal = pool.totalCost / pool.totalGallons;
    const [gallons, setGallons] = useState(Math.min(500, maxAvailable));
    const [forceDispatch, setForceDispatch] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('bank');

    const maxDiscountNaira = reputation.points * 10;
    const [useDiscount, setUseDiscount] = useState(maxDiscountNaira > 0);

    const finalGallons = forceDispatch ? maxAvailable : gallons;
    const baseCost = finalGallons * pricePerGal;
    const appliedDiscount = useDiscount && maxDiscountNaira > 0 ? Math.min(maxDiscountNaira, baseCost * 0.5) : 0;
    const totalToPay = Math.max(0, baseCost - appliedDiscount);

    return (
        <div className="modal-overlay" role="presentation" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', boxSizing: 'border-box', background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
            <div className="modal" role="dialog" aria-modal="true" style={{ margin: 'auto', width: '100%', maxWidth: '400px', maxHeight: 'calc(100vh - 48px)', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                <div className="modal-header" style={{ flexShrink: 0 }}>
                    <div>
                        <span className="modal-eyebrow">Secure Escrow Payment</span>
                        <h2 className="modal-title">Join {pool.title}</h2>
                        <p className="modal-subtitle">Specify your volume. Funds held securely until delivery.</p>
                    </div>
                    <button className="modal-close" onClick={onClose}><Icons.X /></button>
                </div>
                <div className="modal-body" style={{ gap: '1rem', overflowY: 'auto', flex: 1 }}>
                    <div className="form-group">
                        <label className="form-label" style={{display: 'flex', justifyContent: 'space-between'}}>
                            <span>How many gallons do you need?</span>
                            <strong style={{color: 'var(--color-primary)'}}>{gallons} gal</strong>
                        </label>
                        <input 
                            type="range" 
                            min="100" 
                            max={maxAvailable} 
                            step="100" 
                            value={gallons} 
                            onChange={(e) => { setGallons(Number(e.target.value)); setForceDispatch(false); }}
                            disabled={forceDispatch}
                            style={{width: '100%', accentColor: 'var(--color-primary)'}}
                        />
                        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--color-muted)'}}>
                            <span>Min: 100</span>
                            <span>Max Available: {maxAvailable.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="checkbox-group" style={{background: 'var(--color-bg)', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-border)'}}>
                        <input
                            type="checkbox"
                            id="force-dispatch"
                            checked={forceDispatch}
                            onChange={(e) => setForceDispatch(e.target.checked)}
                        />
                        <label htmlFor="force-dispatch" style={{display: 'flex', flexDirection: 'column'}}>
                            <span style={{fontWeight: 700, color: 'var(--color-heading)'}}>Force Immediate Dispatch</span>
                            <span style={{fontSize: '0.75rem', fontWeight: 400}}>I don't want to wait. I will cover the remaining {maxAvailable.toLocaleString()} gallons so the tanker dispatches right now.</span>
                        </label>
                    </div>

                    {maxDiscountNaira > 0 && (
                        <div className="checkbox-group" style={{background: 'var(--color-primary-50)', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-primary-100)'}}>
                            <input
                                type="checkbox"
                                id="apply-discount"
                                checked={useDiscount}
                                onChange={(e) => setUseDiscount(e.target.checked)}
                            />
                            <label htmlFor="apply-discount" style={{display: 'flex', flexDirection: 'column'}}>
                                <span style={{fontWeight: 700, color: 'var(--color-primary)'}}>Apply Discount Points</span>
                                <span style={{fontSize: '0.75rem', fontWeight: 400, color: 'var(--color-body)'}}>Use {reputation.points} points for up to {formatNaira(maxDiscountNaira)} off.</span>
                            </label>
                        </div>
                    )}

                    <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Total Escrow Amount</span>
                        {appliedDiscount > 0 && (
                            <div style={{ fontSize: '0.9rem', color: '#10b981', fontWeight: 600, marginTop: '4px' }}>
                                Discount Applied: -{formatNaira(appliedDiscount)}
                            </div>
                        )}
                        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-primary)', margin: '4px 0' }}>{formatNaira(totalToPay)}</h1>
                    </div>

                    <div className="payment-options">
                        <div className={`payment-option ${paymentMethod === 'bank' ? 'payment-option--active' : ''}`} onClick={() => setPaymentMethod('bank')}>
                            <span className="payment-icon"><Icons.Bank /></span>
                            <div style={{ flex: 1 }}>
                                <strong style={{ display: 'block', fontSize: '0.9rem' }}>Bank Transfer</strong>
                                <small style={{ color: 'var(--color-body)' }}>Instant verification</small>
                            </div>
                        </div>
                        <div className={`payment-option ${paymentMethod === 'card' ? 'payment-option--active' : ''}`} onClick={() => setPaymentMethod('card')}>
                            <span className="payment-icon"><Icons.Card /></span>
                            <div style={{ flex: 1 }}>
                                <strong style={{ display: 'block', fontSize: '0.9rem' }}>Debit Card</strong>
                                <small style={{ color: 'var(--color-body)' }}>Visa, Mastercard, Verve</small>
                            </div>
                        </div>
                    </div>
                    
                    <div className="modal-actions" style={{ marginTop: '20px' }}>
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
                        <button type="button" className="btn btn-primary" onClick={() => onConfirm(finalGallons, appliedDiscount / 10)}>Confirm Payment</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const NewOrderModal = ({ onClose, onSubmit, reputation }) => {
    const [mode, setMode] = useState('shared');
    const [form, setForm] = useState({ organizer: '', address: '', totalGallons: '5000', myGallons: '1000' });
    
    const maxDiscountNaira = reputation.points * 10;
    const [useDiscount, setUseDiscount] = useState(maxDiscountNaira > 0);

    const baseCost = mode === 'shared' ? (parseInt(form.myGallons) * 7) : (parseInt(form.myGallons) * 10);
    const appliedDiscount = useDiscount && maxDiscountNaira > 0 ? Math.min(maxDiscountNaira, baseCost * 0.5) : 0;
    const finalCost = Math.max(0, baseCost - appliedDiscount);

    return (
        <div className="modal-overlay" role="presentation" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', boxSizing: 'border-box', background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
            <div className="modal" role="dialog" aria-modal="true" style={{ margin: 'auto', width: '100%', maxWidth: '400px', maxHeight: 'calc(100vh - 48px)', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                <div className="modal-header" style={{ flexShrink: 0 }}>
                    <div>
                        <span className="modal-eyebrow">Water Marketplace</span>
                        <h2 className="modal-title">Request Water Delivery</h2>
                    </div>
                    <button className="modal-close" onClick={onClose}><Icons.X /></button>
                </div>
                <form className="modal-body" style={{ overflowY: 'auto', flex: 1 }} onSubmit={(e) => { e.preventDefault(); onSubmit({...form, mode}, appliedDiscount / 10); }}>
                    
                    <div className="form-group">
                        <label className="form-label">Delivery Speed & Mode</label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div 
                                className={`payment-option ${mode === 'shared' ? 'payment-option--active' : ''}`} 
                                onClick={() => setMode('shared')}
                                style={{ cursor: 'pointer', padding: '12px' }}
                            >
                                <span className="payment-icon" style={{ color: mode === 'shared' ? 'var(--color-primary)' : 'var(--color-muted)' }}><Icons.Users /></span>
                                <div style={{ flex: 1 }}>
                                    <strong style={{ display: 'block', fontSize: '1rem', marginBottom: '4px' }}>Shared Pool (₦7/gal)</strong>
                                    <small style={{ color: 'var(--color-body)' }}>Cheaper. Tanker dispatches when neighbors fill the remaining volume. Takes 1-3 days.</small>
                                </div>
                            </div>
                            <div 
                                className={`payment-option ${mode === 'direct' ? 'payment-option--active' : ''}`} 
                                onClick={() => setMode('direct')}
                                style={{ cursor: 'pointer', padding: '12px' }}
                            >
                                <span className="payment-icon" style={{ color: mode === 'direct' ? 'var(--color-primary)' : 'var(--color-muted)' }}><Icons.Zap /></span>
                                <div style={{ flex: 1 }}>
                                    <strong style={{ display: 'block', fontSize: '1rem', marginBottom: '4px' }}>Direct Order (₦10/gal)</strong>
                                    <small style={{ color: 'var(--color-body)' }}>Urgent. Specify your exact volume. Dispatches immediately to your house.</small>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-group"><label className="form-label">Delivery Address</label><input type="text" className="form-input" placeholder="House number and Street" required value={form.address} onChange={e => setForm({...form, address: e.target.value})} /></div>
                    
                    {mode === 'shared' ? (
                        <div className="form-row">
                            <div className="form-group"><label className="form-label">Tanker Size</label><select className="form-input" value={form.totalGallons} onChange={e => setForm({...form, totalGallons: e.target.value})}><option value="3000">3,000 gal</option><option value="5000">5,000 gal</option></select></div>
                            <div className="form-group"><label className="form-label">Your Needed Volume</label><input type="number" className="form-input" min="100" max={form.totalGallons} step="100" value={form.myGallons} onChange={e => setForm({...form, myGallons: e.target.value})} /></div>
                        </div>
                    ) : (
                        <div className="form-group"><label className="form-label">Exact Gallons Needed</label><input type="number" className="form-input" min="100" max="10000" step="100" value={form.myGallons} onChange={e => setForm({...form, myGallons: e.target.value})} /></div>
                    )}

                    {maxDiscountNaira > 0 && (
                        <div className="checkbox-group" style={{background: 'var(--color-primary-50)', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-primary-100)'}}>
                            <input
                                type="checkbox"
                                id="apply-discount-new"
                                checked={useDiscount}
                                onChange={(e) => setUseDiscount(e.target.checked)}
                            />
                            <label htmlFor="apply-discount-new" style={{display: 'flex', flexDirection: 'column'}}>
                                <span style={{fontWeight: 700, color: 'var(--color-primary)'}}>Apply Discount Points</span>
                                <span style={{fontSize: '0.75rem', fontWeight: 400, color: 'var(--color-body)'}}>Use {reputation.points} points for up to {formatNaira(maxDiscountNaira)} off.</span>
                            </label>
                        </div>
                    )}

                    <div className="cost-preview">
                        {appliedDiscount > 0 && (
                            <div className="cost-preview-row">
                                <span>Discount Applied</span>
                                <strong style={{color: '#10b981'}}>-{formatNaira(appliedDiscount)}</strong>
                            </div>
                        )}
                        <div className="cost-preview-row cost-preview-row--highlight">
                            <span>Amount to Escrow</span>
                            <strong>{formatNaira(finalCost)}</strong>
                        </div>
                    </div>
                    <div className="modal-actions" style={{ marginTop: '20px' }}>
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">Pay & Request Delivery</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const DriverOTPModal = ({ pool, onClose, onConfirm }) => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (pin === '4289') {
            onConfirm(pool);
        } else {
            setError(true);
            setPin('');
        }
    };

    return (
        <div className="modal-overlay" role="presentation" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', boxSizing: 'border-box', background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
            <div className="modal" role="dialog" aria-modal="true" style={{ margin: 'auto', width: '100%', maxWidth: '400px', maxHeight: 'calc(100vh - 48px)', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                <div className="modal-header" style={{ flexShrink: 0 }}>
                    <div>
                        <span className="modal-eyebrow">Driver Interface Simulation</span>
                        <h2 className="modal-title">Confirm Delivery</h2>
                        <p className="modal-subtitle">Enter the PIN provided by the pool organizer to release escrowed funds.</p>
                    </div>
                    <button className="modal-close" onClick={onClose}><Icons.X /></button>
                </div>
                <form className="modal-body" style={{ gap: '1rem', overflowY: 'auto', flex: 1 }} onSubmit={handleSubmit}>
                    <div className="form-group" style={{ textAlign: 'center' }}>
                        <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
                            <div style={{ background: 'var(--color-primary-50)', padding: '20px', borderRadius: '50%', color: 'var(--color-primary)' }}>
                                <Icons.Lock />
                            </div>
                        </div>
                        <label className="form-label" style={{ textAlign: 'center' }}>4-Digit Delivery PIN</label>
                        <input 
                            type="text" 
                            className="form-input" 
                            maxLength="4" 
                            placeholder="Enter PIN" 
                            value={pin}
                            onChange={(e) => { setPin(e.target.value); setError(false); }}
                            style={{ textAlign: 'center', fontSize: '2rem', letterSpacing: '8px', padding: '16px' }}
                            required
                        />
                        {error && <span style={{ color: 'var(--color-danger)', fontSize: '0.85rem', display: 'block', marginTop: '8px' }}>Incorrect PIN. Please ask the organizer.</span>}
                    </div>
                    
                    <div className="modal-actions" style={{ marginTop: '20px' }}>
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary" style={{ background: '#10b981', borderColor: '#10b981', color: 'white' }}>Verify & Release Funds</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const ReportModal = ({ asset, onClose, onSubmit }) => {
    const [selectedStatus, setSelectedStatus] = useState(asset?.status || 'flowing');
    const [note, setNote] = useState('');
    const [image, setImage] = useState(null);
    const [aiState, setAiState] = useState('idle');

    const handleImageUpload = (e) => {
        if(e.target.files && e.target.files[0]) {
            setImage(URL.createObjectURL(e.target.files[0]));
            setAiState('scanning');
            setTimeout(() => setAiState('verified'), 2500);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ assetId: asset.id, status: selectedStatus, note });
    };

    if (!asset) return null;

    return (
        <div className="modal-overlay" role="presentation" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', boxSizing: 'border-box', background: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}>
            <div className="modal" role="dialog" aria-modal="true" style={{ margin: 'auto', width: '100%', maxWidth: '400px', maxHeight: 'calc(100vh - 48px)', display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
                <div className="modal-header" style={{ flexShrink: 0 }}>
                    <div>
                        <span className="modal-eyebrow">Report Status</span>
                        <h2 className="modal-title">{asset.name}</h2>
                        <p className="modal-subtitle">{asset.type} • {asset.ward}</p>
                    </div>
                    <button className="modal-close" onClick={onClose}><Icons.X /></button>
                </div>
                <form className="modal-body" style={{ gap: '10px', overflowY: 'auto', flex: 1 }} onSubmit={handleSubmit}>
                    <div className="form-group" style={{marginBottom: 0}}>
                        <label className="form-label" style={{marginBottom: '4px'}}>Current condition</label>
                        <div className="status-options" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {[
                                { value: 'flowing', icon: <Icons.CheckCircle />, label: 'Flowing', desc: 'Running normally' },
                                { value: 'low', icon: <Icons.AlertTriangle />, label: 'Low Pressure', desc: 'Trickles or weak' },
                                { value: 'faulty', icon: <Icons.XCircle />, label: 'Faulty / Dry', desc: 'No water at all' }
                            ].map((opt) => (
                                <label key={opt.value} className={`status-option ${selectedStatus === opt.value ? 'status-option--selected' : ''}`} style={{padding: '6px 12px'}}>
                                    <input type="radio" name="status" value={opt.value} checked={selectedStatus === opt.value} onChange={(e) => setSelectedStatus(e.target.value)} />
                                    <span className="status-option-icon" aria-hidden="true" style={{color: opt.value === 'flowing' ? '#16a34a' : opt.value === 'low' ? '#d97706' : '#dc2626'}}>{opt.icon}</span>
                                    <span className="status-option-text" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                                        <strong>{opt.label}</strong>
                                        <small style={{margin: 0}}>{opt.desc}</small>
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-group" style={{marginBottom: 0}}>
                        <label className="form-label" style={{marginBottom: '4px'}}>
                            Upload Proof 
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-muted)', fontWeight: 'normal', marginLeft: '4px' }}>
                                (AI Authenticated)
                            </span>
                        </label>
                        <div style={{ border: '2px dashed var(--color-border-strong)', padding: '10px', textAlign: 'center', borderRadius: '8px', cursor: 'pointer', position: 'relative', background: 'var(--color-nav-track)', transition: 'var(--transition)' }}>
                            <input type="file" accept="image/*" onChange={handleImageUpload} style={{position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', zIndex: 10}} />
                            {!image ? (
                                <div style={{color: 'var(--color-body)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'}}>
                                    <Icons.Camera />
                                    <span style={{fontSize: '0.85rem', fontWeight: 500}}>Tap to upload photo of infrastructure</span>
                                </div>
                            ) : (
                                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px'}}>
                                   <img src={image} alt="Uploaded proof" style={{maxHeight: '70px', borderRadius: '8px', objectFit: 'cover', boxShadow: 'var(--shadow-sm)'}} />
                                   
                                   {aiState === 'scanning' && (
                                       <div style={{color: 'var(--color-warning)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600}}>
                                           <span style={{animation: 'pulse-faulty 1.5s infinite'}}><Icons.Cpu /></span> 
                                           AI Analysis in progress...
                                       </div>
                                   )}
                                   
                                   {aiState === 'verified' && (
                                       <div style={{color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', fontWeight: 600, background: 'var(--color-success-bg)', padding: '4px 10px', borderRadius: '20px'}}>
                                           <Icons.CheckCircle /> 
                                           AI Verified: Asset Detected
                                       </div>
                                   )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="form-group" style={{marginBottom: 0}}>
                        <label className="form-label" style={{marginBottom: '4px'}}>Additional Note (optional)</label>
                        <textarea className="form-textarea" placeholder="e.g., Pipe is leaking near the tap..." value={note} onChange={(e) => setNote(e.target.value)} rows="1" maxLength="200" style={{minHeight: '36px', padding: '8px 12px'}}/>
                    </div>
                    
                    <div className="modal-actions" style={{ marginTop: '16px' }}>
                        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary" disabled={aiState !== 'verified'}>
                            {aiState !== 'verified' ? 'Awaiting AI Verification' : 'Submit Verified Report'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const InfrastructureTrackerView = ({ assets, onReport, isLoading, userLocation, onChangeLocation, reputation }) => {
    const stats = useMemo(() => ({ flowing: assets.filter(a => a.status === 'flowing').length, low: assets.filter(a => a.status === 'low').length, faulty: assets.filter(a => a.status === 'faulty').length }), [assets]);
    const [filter, setFilter] = useState('all');

    const filteredAssets = useMemo(() => {
        if (filter === 'all') return assets;
        return assets.filter(a => a.status === filter);
    }, [assets, filter]);

    return (
        <div className="view view--tracker">
            <WelcomeBanner stats={stats} reputation={reputation} location={userLocation || 'Enugu Resident'} onChangeLocation={onChangeLocation} />
            <MapVisualization assets={assets} onSelectAsset={onReport} />
            <section className="section">
                <div className="section-header">
                    <div>
                        <h2 className="section-title">Public Water Assets Near You</h2>
                        <p className="section-subtitle">Tap any asset to report its current status</p>
                    </div>
                    <div className="filter-chips">
                        {[
                            { key: 'all', label: 'All', icon: <Icons.MapPin /> },
                            { key: 'flowing', label: 'Flowing', icon: <Icons.CheckCircle /> },
                            { key: 'low', label: 'Low', icon: <Icons.AlertTriangle /> },
                            { key: 'faulty', label: 'Faulty', icon: <Icons.XCircle /> }
                        ].map(chip => (
                            <button key={chip.key} className={`filter-chip ${filter === chip.key ? 'filter-chip--active' : ''}`} onClick={() => setFilter(chip.key)}>{chip.icon} {chip.label}</button>
                        ))}
                    </div>
                </div>
                {isLoading ? (
                    <div className="asset-grid">{[1,2,3,4,5,6].map(i => <SkeletonCard key={i} />)}</div>
                ) : filteredAssets.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-state-icon"><Icons.Search /></span>
                        <p>No assets match this filter</p>
                    </div>
                ) : (
                    <div className="asset-grid">{filteredAssets.map(a => <AssetCard key={a.id} asset={a} onReport={onReport} />)}</div>
                )}
            </section>
        </div>
    );
};

const SmartPoolingView = ({ pools, onToggleJoin, onCreate, onDriverOTP, isLoading }) => {
    return (
        <div className="view view--pooling">
            <section className="pooling-hero">
                <div className="pooling-hero-content">
                    <span className="pooling-hero-eyebrow"><Icons.Droplets /> Marketplace</span>
                    <h2 className="pooling-hero-title">Water Delivery on Your Terms.</h2>
                    <p className="pooling-hero-subtitle">Start a shared pool with neighbors to save money, or place an urgent direct order for immediate delivery.</p>
                    <div style={{ marginTop: '1rem' }}>
                        <button className="btn btn-light btn-large" onClick={onCreate}>Request Delivery</button>
                    </div>
                </div>
                <div className="pooling-hero-stats">
                    <div><strong>{pools.length}</strong><span>Active Orders</span></div>
                    <div><strong>{(pools.reduce((sum, p) => sum + p.claimedGallons, 0)).toLocaleString()}</strong><span>Gallons Claimed</span></div>
                    <div><strong>₦{(pools.reduce((sum, p) => sum + (p.claimedGallons * (p.totalCost/p.totalGallons)), 0) / 1000).toFixed(0)}K</strong><span>In Escrow</span></div>
                </div>
            </section>
            <section className="section">
                <div className="section-header">
                    <div>
                        <h2 className="section-title">Active Pools Near You</h2>
                        <p className="section-subtitle">Buy water from a pool below or start your own</p>
                        <div className="pool-legend">
                            <div className="pool-legend-item">
                                <span className="urgency-tag urgency-tag--high" style={{marginBottom: 0, padding: '2px 6px', fontSize: '0.65rem'}}><Icons.Zap /> Direct</span> (Dispatching now)
                            </div>
                            <div className="pool-legend-item">
                                <span className="urgency-tag urgency-tag--medium" style={{marginBottom: 0, padding: '2px 6px', fontSize: '0.65rem'}}><Icons.Clock /> Shared</span> (Filling up)
                            </div>
                        </div>
                    </div>
                </div>
                {isLoading ? (
                    <div className="pool-grid">{[1,2,3,4].map(i => <SkeletonCard key={i} />)}</div>
                ) : (
                    <div className="pool-grid">{pools.map(pool => <PoolCard key={pool.id} pool={pool} onAction={onToggleJoin} onDriverOTP={onDriverOTP} />)}</div>
                )}
            </section>
        </div>
    );
};

const AuthView = ({ mode, onNavigate }) => {
    const [rememberMe, setRememberMe] = useState(false);
    const isLogin = mode === 'login';

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.removeItem('waterwatch_location');
        onNavigate('app');
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-brand">
                    <div className="brand-icon"><Icons.WaterDrop /></div>
                    <div className="brand-text">
                        <h1 className="brand-title">Enugu WaterWatch</h1>
                    </div>
                </div>
                <h2 className="auth-title">{isLogin ? 'Welcome back' : 'Create an account'}</h2>
                <p className="auth-subtitle">
                    {isLogin ? 'Enter your details to access your dashboard.' : 'Join your neighborhood water network today.'}
                </p>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {!isLogin && (
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input type="text" className="form-input" placeholder="e.g. Chisom Okafor" required />
                        </div>
                    )}
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input type="email" className="form-input" placeholder="you@example.com" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input type="password" className="form-input" placeholder="••••••••" required />
                    </div>
                    {isLogin && (
                        <div className="checkbox-group">
                            <input
                                type="checkbox"
                                id="remember-me"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            <label htmlFor="remember-me">Remember me</label>
                        </div>
                    )}
                    <button type="submit" className="btn btn-primary btn-block btn-large">
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>
                <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-body)' }}>
                    {isLogin ? (
                        <>Don't have an account? <span className="auth-link" onClick={() => onNavigate('signup')}>Sign up</span></>
                    ) : (
                        <>Already have an account? <span className="auth-link" onClick={() => onNavigate('login')}>Sign in</span></>
                    )}
                </div>
            </div>
        </div>
    );
};

const LandingView = ({ onNavigate, isDark, toggleTheme }) => (
    <div className="app landing-wrapper">
        <header className="app-header">
            <div className="header-inner container">
                <div className="brand">
                    <div className="brand-icon"><Icons.WaterDrop /></div>
                    <div className="brand-text">
                        <h1 className="brand-title">Enugu WaterWatch</h1>
                        <span className="brand-subtitle">Citizen × ENUGU GOVERNMENT</span>
                    </div>
                </div>
                <div className="header-actions">
                    <button className="btn btn-ghost" onClick={() => onNavigate('login')}>Sign In</button>
                    <button className="btn btn-primary hide-on-mobile" onClick={() => onNavigate('signup')}>Create Account</button>
                    <button className="theme-toggle" onClick={toggleTheme}>
                        {isDark ? <Icons.Sun /> : <Icons.Moon />}
                    </button>
                </div>
            </div>
        </header>
        <main className="main-content container landing-hero">
            <div className="landing-content">
                <h1 className="landing-title">Water Security for <span>Enugu State</span></h1>
                <p className="landing-subtitle">Track public water infrastructure in real-time, report faulty boreholes, and coordinate Smart Tanker Pooling with your neighbors securely.</p>
                <div className="landing-actions">
                    <button className="btn btn-primary btn-large" onClick={() => onNavigate('signup')}>
                        Get Started
                    </button>
                </div>
            </div>
        </main>
        <Footer />
    </div>
);

const MainApp = ({ isDark, toggleTheme, onLogout }) => {
    const [view, setView] = useState('tracker');
    const [assets, setAssets] = useState(MOCK_INFRASTRUCTURE);
    const [pools, setPools] = useState(MOCK_POOLS);
    const [reporting, setReporting] = useState(null);
    const [creating, setCreating] = useState(false);
    const [paying, setPaying] = useState(null);
    const [verifyingDriver, setVerifyingDriver] = useState(null);
    const [toast, setToast] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [userLocation, setUserLocation] = useState('');
    const [showOnboarding, setShowOnboarding] = useState(true);
    const [reputation, setReputation] = useState({ points: 450, verified: true });
    
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [showInstallBanner, setShowInstallBanner] = useState(false);

    useEffect(() => {
        const handleInstallPrompt = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setShowInstallBanner(true);
        };

        window.addEventListener('beforeinstallprompt', handleInstallPrompt);

        const savedLocation = localStorage.getItem('waterwatch_location');
        if (savedLocation) {
            setUserLocation(savedLocation);
            setShowOnboarding(false);
        } else {
            setShowOnboarding(true);
        }
        
        const timer = setTimeout(() => setIsLoading(false), 1200);
        
        return () => {
            clearTimeout(timer);
            window.removeEventListener('beforeinstallprompt', handleInstallPrompt);
        };
    }, []);

    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => setToast(null), 5000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    const handleInstallClick = async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') {
                setDeferredPrompt(null);
                setShowInstallBanner(false);
            }
        }
    };

    const handleLocationComplete = (loc) => {
        localStorage.setItem('waterwatch_location', loc);
        setUserLocation(loc);
        setShowOnboarding(false);
        setToast({ message: `Location set to ${loc}. Welcome!`, type: 'success' });
    };

    const handleReportSubmit = useCallback(({ assetId, status, note }) => {
        setAssets(prev => prev.map(a => a.id === assetId ? { ...a, status, lastReported: 'Just now', reportsToday: a.reportsToday + 1 } : a));
        setReputation(prev => ({ ...prev, points: prev.points + 10 }));
        setReporting(null);
        setToast({ message: 'AI Verified! +10 Discount Points earned.', type: 'success' });
    }, []);

    const triggerJoin = (pool) => {
        if (pool.isJoined) {
            setToast({ message: "Order management is restricted in prototype.", type: "info" });
        } else {
            setPaying(pool);
        }
    };

    const confirmPayment = (gallonsPurchased, pointsUsed) => {
        const pool = paying;
        setPools(pools.map(p => {
            if (p.id === pool.id) {
                const newClaimed = p.claimedGallons + gallonsPurchased;
                return { ...p, isJoined: true, claimedGallons: newClaimed };
            }
            return p;
        }));
        
        if (pointsUsed > 0) {
            setReputation(prev => ({ ...prev, points: Math.max(0, prev.points - pointsUsed) }));
        }

        setPaying(null);
        
        if (pool.claimedGallons + gallonsPurchased >= pool.totalGallons) {
            setToast({ message: "Tanker fully funded! Dispatching to escrow...", type: "success" });
        } else {
            setToast({ message: `${gallonsPurchased} gal reserved. Funds in Escrow.`, type: "success" });
        }
    };

    const handleCreateOrder = (f, pointsUsed) => {
        setCreating(false);
        const tGal = parseInt(f.mode === 'shared' ? f.totalGallons : f.myGallons);
        const myGal = parseInt(f.myGallons);
        const baseCost = f.mode === 'shared' ? (tGal * 7) : (tGal * 10); 
        
        const newPool = {
            id: `POOL-${Date.now()}`,
            title: f.mode === 'direct' ? 'Direct Delivery' : f.address.split(',')[0],
            location: f.address,
            organizer: 'You',
            totalCost: baseCost,
            totalGallons: tGal,
            claimedGallons: f.mode === 'direct' ? myGal : 0,
            deadline: f.mode === 'direct' ? 'ASAP' : 'Tomorrow 5pm',
            urgency: f.mode === 'direct' ? 'high' : 'low',
            isJoined: f.mode === 'direct',
            delivered: false,
            type: f.mode
        };
        
        setPools([newPool, ...pools]);
        
        if (f.mode === 'shared') {
            setPaying(newPool); 
        } else {
            if (pointsUsed > 0) {
                setReputation(prev => ({ ...prev, points: Math.max(0, prev.points - pointsUsed) }));
            }
            setToast({ message: "Direct Order Placed! Driver dispatched.", type: "success" });
        }
    };

    const handleDriverDelivery = (pool) => {
        setPools(pools.map(p => {
            if (p.id === pool.id) {
                return { ...p, delivered: true };
            }
            return p;
        }));
        setVerifyingDriver(null);
        setToast({ message: "Funds Released successfully!", type: "success" });
    };

    return (
        <div className="app">
            <header className="app-header">
                <div className="header-inner container">
                    <div className="brand">
                        <div className="brand-icon"><Icons.WaterDrop /></div>
                        <h1 className="brand-title" style={{ fontSize: '1.1rem', margin: 0 }}>Enugu WaterWatch</h1>
                    </div>
                    <nav className="main-nav" style={{ display: 'flex', gap: '8px' }}>
                        <button className={`nav-tab ${view === 'tracker' ? 'nav-tab--active' : ''}`} onClick={() => setView('tracker')}>
                            <Icons.MapPin /> <span>Infrastructure</span>
                        </button>
                        <button className={`nav-tab ${view === 'pooling' ? 'nav-tab--active' : ''}`} onClick={() => setView('pooling')}>
                            <Icons.Droplets /> <span>Marketplace</span>
                        </button>
                    </nav>
                    <div className="header-actions">
                        {deferredPrompt && (
                            <button className="btn btn-primary" onClick={handleInstallClick} style={{ padding: '4px 12px', fontSize: '0.8rem' }}>
                                Install App
                            </button>
                        )}
                        <button className="theme-toggle" onClick={toggleTheme}>
                            {isDark ? <Icons.Sun /> : <Icons.Moon />}
                        </button>
                        <button className="theme-toggle logout-btn" onClick={onLogout} title="Logout">
                            <Icons.LogOut />
                        </button>
                    </div>
                </div>
            </header>
            <main className="main-content container">
                {view === 'tracker' ? (
                    <InfrastructureTrackerView
                        assets={assets}
                        onReport={setReporting}
                        isLoading={isLoading}
                        userLocation={userLocation}
                        onChangeLocation={() => setShowOnboarding(true)}
                        reputation={reputation}
                    />
                ) : (
                    <SmartPoolingView pools={pools} onToggleJoin={triggerJoin} onCreate={() => setCreating(true)} onDriverOTP={setVerifyingDriver} isLoading={isLoading} />
                )}
            </main>
            <Footer />
            
            {showOnboarding && <OnboardingModal onComplete={handleLocationComplete} onClose={() => setShowOnboarding(false)} canClose={!!userLocation} />}
            {creating && <NewOrderModal onClose={() => setCreating(false)} onSubmit={handleCreateOrder} reputation={reputation} />}
            {paying && <PaymentModal pool={paying} onClose={() => setPaying(null)} onConfirm={confirmPayment} reputation={reputation} />}
            {reporting && <ReportModal asset={reporting} onClose={() => setReporting(null)} onSubmit={handleReportSubmit} />}
            {verifyingDriver && <DriverOTPModal pool={verifyingDriver} onClose={() => setVerifyingDriver(null)} onConfirm={handleDriverDelivery} />}
            
            {showInstallBanner && deferredPrompt && (
                <div style={{
                    position: 'fixed', bottom: '20px', left: '16px', right: '16px', margin: '0 auto',
                    maxWidth: '400px', zIndex: 6000, background: 'var(--color-surface)',
                    border: '1px solid var(--color-border-strong)', borderRadius: '12px',
                    padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-xl)', animation: 'slideUpToast 0.3s ease-out'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ background: 'var(--color-primary-50)', color: 'var(--color-primary)', padding: '10px', borderRadius: '10px' }}>
                            <Icons.WaterDrop />
                        </div>
                        <div>
                            <h4 style={{ margin: '0 0 2px 0', fontSize: '0.95rem', fontWeight: '700', color: 'var(--color-heading)' }}>Install WaterWatch</h4>
                            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-body)' }}>Add to your home screen for quick access</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <button className="btn btn-primary" onClick={handleInstallClick} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Install</button>
                        <button onClick={() => setShowInstallBanner(false)} style={{ fontSize: '0.75rem', color: 'var(--color-muted)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>Not now</button>
                    </div>
                </div>
            )}

            {toast && (
                <div className="toast">
                    <div className="toast-header"><div className="toast-content"><span className="toast-icon">{toast.type === 'success' ? <Icons.CheckCircle /> : <Icons.AlertTriangle />}</span><span>{toast.message}</span></div><button className="toast-close" onClick={() => setToast(null)}><Icons.X /></button></div>
                </div>
            )}
        </div>
    );
};

const App = () => {
    const [screen, setScreen] = useState('landing');
    const [isDark, setIsDark] = useState(false);
    useEffect(() => { document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light'); }, [isDark]);
    const handleLogout = () => {
        localStorage.removeItem('waterwatch_location');
        setScreen('login');
    };
    if (screen === 'landing') return <LandingView onNavigate={setScreen} isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />;
    if (screen === 'login' || screen === 'signup') return <AuthView mode={screen} onNavigate={setScreen} />;
    return <MainApp isDark={isDark} toggleTheme={() => setIsDark(!isDark)} onLogout={handleLogout} />;
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);