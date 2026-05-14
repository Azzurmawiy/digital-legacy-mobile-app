import { useState, useEffect } from 'react';
import { Settings2, BellRing, Save } from 'lucide-react';
import { useDmsStore } from '../store/useDmsStore';

const DMSConfig = () => {
  const { config, isLoading, fetchConfig, updateConfig } = useDmsStore();
  const [inactivityThreshold, setInactivityThreshold] = useState(90);
  const [coolingOff, setCoolingOff] = useState(7);

  useEffect(() => {
    fetchConfig();
  }, []);

  useEffect(() => {
    if (config) {
      setInactivityThreshold(config.inactivity_threshold_days);
      setCoolingOff(config.cooling_off_days);
    }
  }, [config]);

  const handleSave = async () => {
    try {
      await updateConfig({
        inactivity_threshold_days: inactivityThreshold,
        cooling_off_days: coolingOff
      });
      alert('DMS configuration saved successfully.');
    } catch (err) {
      alert('Failed to save configuration.');
    }
  };

  return (
    <div className="config-container">
      <div className="section-header">
        <div>
          <h2>Dead Man's Switch Configuration</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Configure how and when the system determines you are inactive.
          </p>
        </div>
        <button className="btn-primary" onClick={handleSave} disabled={isLoading}>
          <Save size={18} /> {isLoading ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Settings2 color="var(--primary)" size={24} />
            <h3 style={{ margin: 0 }}>Threshold Settings</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                Inactivity Threshold (Days)
              </label>
              <input 
                type="number" 
                className="input-field" 
                value={inactivityThreshold}
                onChange={(e) => setInactivityThreshold(Number(e.target.value))} 
              />
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                How long the system waits without a heartbeat before starting the release process.
              </p>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
                Cooling Off Period (Days)
              </label>
              <input 
                type="number" 
                className="input-field" 
                value={coolingOff}
                onChange={(e) => setCoolingOff(Number(e.target.value))} 
              />
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                Grace period after threshold is reached. If you don't respond, assets are released.
              </p>
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <BellRing color="var(--secondary)" size={24} />
            <h3 style={{ margin: 0 }}>Notification Sequence</h3>
          </div>

          <div className="data-list">
            <div className="data-item" style={{ borderLeft: '3px solid var(--primary)' }}>
              <div>
                <strong style={{ display: 'block' }}>Warning 1 (75%)</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Email sent at {Math.floor(inactivityThreshold * 0.75)} days of inactivity.
                </span>
              </div>
            </div>
            
            <div className="data-item" style={{ borderLeft: '3px solid var(--warning)' }}>
              <div>
                <strong style={{ display: 'block' }}>Warning 2 (90%)</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Email & SMS sent at {Math.floor(inactivityThreshold * 0.90)} days of inactivity.
                </span>
              </div>
            </div>

            <div className="data-item" style={{ borderLeft: '3px solid var(--error)' }}>
              <div>
                <strong style={{ display: 'block' }}>Cooling Off (100%)</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Urgent alerts sent. {coolingOff} days to cancel before release.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DMSConfig;
