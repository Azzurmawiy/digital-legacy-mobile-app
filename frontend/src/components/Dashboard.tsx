import { useEffect } from 'react';
import { Activity, ShieldCheck, Clock, FileText, AlertTriangle } from 'lucide-react';
import { useDmsStore } from '../store/useDmsStore';
import { impactMedium, hapticSuccess, hapticError } from '../utils/haptics';

const Dashboard = () => {
  const { config, isLoading, fetchConfig, sendHeartbeat } = useDmsStore();

  useEffect(() => {
    fetchConfig();
  }, []);

  const handleHeartbeat = async () => {
    try {
      await impactMedium();
      await sendHeartbeat();
      await hapticSuccess();
      alert("Heartbeat successfully sent. Timer reset.");
    } catch (err) {
      await hapticError();
      alert("Failed to send heartbeat.");
    }
  };

  const getStatusColor = (status: string) => {
    if (status === 'ACTIVE') return 'var(--success)';
    if (status === 'COOLING_OFF') return 'var(--error)';
    return 'var(--warning)';
  };

  const getStatusIcon = (status: string) => {
    if (status === 'ACTIVE') return <ShieldCheck color="var(--success)" size={24} />;
    return <AlertTriangle color={getStatusColor(status)} size={24} />;
  };

  return (
    <div className="dashboard">
      <div className="section-header">
        <h2>Dashboard Overview</h2>
        <button className="btn-primary" onClick={handleHeartbeat} disabled={isLoading}>
          <Activity size={18} /> {isLoading ? 'Sending...' : 'Send Heartbeat'}
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card glass-panel">
          <div className="stat-header">
            <span>DMS Status</span>
            {getStatusIcon(config?.status || 'ACTIVE')}
          </div>
          <div className="stat-value" style={{ color: getStatusColor(config?.status || 'ACTIVE') }}>
            {config?.status || 'UNKNOWN'}
          </div>
          <div className="stat-footer">
            {config?.status === 'ACTIVE' ? 'Monitoring normal' : 'Action required!'}
          </div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-header">
            <span>Inactivity Threshold</span>
            <Clock color="var(--primary)" size={24} />
          </div>
          <div className="stat-value">{config?.inactivity_threshold_days || '--'} Days</div>
          <div className="stat-footer">Cooling off: {config?.cooling_off_days || '--'} days</div>
        </div>

        <div className="stat-card glass-panel">
          <div className="stat-header">
            <span>Encrypted Assets</span>
            <FileText color="var(--accent)" size={24} />
          </div>
          <div className="stat-value">14 Items</div>
          <div className="stat-footer">250 MB used</div>
        </div>
      </div>

      <div className="dms-status glass-panel">
        <h3>Dead Man's Switch Engine</h3>
        <div className="status-indicator" style={{ 
          color: getStatusColor(config?.status || 'ACTIVE'), 
          borderColor: getStatusColor(config?.status || 'ACTIVE'),
          boxShadow: `0 0 30px ${getStatusColor(config?.status || 'ACTIVE')}33`
        }}>
          {getStatusIcon(config?.status || 'ACTIVE')}
        </div>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', lineHeight: '1.8' }}>
          Your digital legacy is currently secure. The monitoring engine is actively watching your status.
          As long as you log in or send a heartbeat within your {config?.inactivity_threshold_days || '90'}-day threshold, your assets will remain locked.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
