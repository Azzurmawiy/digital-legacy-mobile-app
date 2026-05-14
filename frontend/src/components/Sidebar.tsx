import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Lock, Users, Settings, Activity, Heart } from 'lucide-react';
import { impactLight } from '../utils/haptics';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Activity color="var(--secondary)" size={28} />
        Digital Legacy
      </div>
      
      <nav className="nav-links">
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          onClick={impactLight}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        
        <NavLink 
          to="/vault" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          onClick={impactLight}
        >
          <Lock size={20} />
          Encrypted Vault
        </NavLink>
        
        <NavLink 
          to="/memories" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          onClick={impactLight}
        >
          <Heart size={20} />
          Memories & Messages
        </NavLink>
        
        <NavLink 
          to="/beneficiaries" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          onClick={impactLight}
        >
          <Users size={20} />
          Beneficiaries
        </NavLink>
        
        <NavLink 
          to="/settings" 
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          onClick={impactLight}
        >
          <Settings size={20} />
          DMS Config
        </NavLink>
      </nav>
      
      <div style={{ marginTop: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Securely backing up your legacy using AES-256-GCM.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
