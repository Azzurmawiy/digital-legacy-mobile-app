import { useEffect, useState } from 'react';
import { UserPlus, Mail, ShieldAlert, Trash2, X } from 'lucide-react';
import { useBeneficiaryStore } from '../store/useBeneficiaryStore';

const Beneficiaries = () => {
  const { beneficiaries, isLoading, error, fetch, add, remove } = useBeneficiaryStore();
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', relationship: '', permissions: { can_view_vault: true } });
  const [formError, setFormError] = useState('');

  useEffect(() => { fetch(); }, []);

  const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    try {
      await add(form);
      setIsAdding(false);
      setForm({ name: '', email: '', relationship: '', permissions: { can_view_vault: true } });
    } catch (err: any) {
      setFormError(err.message);
    }
  };

  return (
    <div className="beneficiaries-container">
      <div className="section-header">
        <div>
          <h2>Heir Management</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            People who will receive your assets when the Dead Man's Switch triggers.
          </p>
        </div>
        <button className="btn-primary" onClick={() => setIsAdding(!isAdding)}>
          {isAdding ? <><X size={18} /> Cancel</> : <><UserPlus size={18} /> Add Beneficiary</>}
        </button>
      </div>

      {isAdding && (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>New Beneficiary</h3>
          {formError && (
            <div style={{ background: 'rgba(255,76,76,0.1)', color: 'var(--error)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem' }}>
              {formError}
            </div>
          )}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Full Name</label>
                <input className="input-field" required placeholder="Jane Doe" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Relationship</label>
                <input className="input-field" required placeholder="Spouse, Son, Daughter..." value={form.relationship} onChange={e => setForm(f => ({ ...f, relationship: e.target.value }))} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Email Address</label>
              <input type="email" className="input-field" required placeholder="beneficiary@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <input type="checkbox" id="can_view_vault" checked={form.permissions.can_view_vault} onChange={e => setForm(f => ({ ...f, permissions: { can_view_vault: e.target.checked } }))} style={{ width: '18px', height: '18px', accentColor: 'var(--secondary)' }} />
              <label htmlFor="can_view_vault" style={{ color: 'var(--text-muted)' }}>Grant Full Vault Access</label>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn-primary" disabled={isLoading}>
                {isLoading ? 'Saving...' : 'Add Beneficiary'}
              </button>
            </div>
          </form>
        </div>
      )}

      {error && <p style={{ color: 'var(--error)', marginBottom: '1rem' }}>{error}</p>}

      {isLoading && !beneficiaries.length ? (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem' }}>Loading beneficiaries...</p>
      ) : (
        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
          {beneficiaries.map((b) => (
            <div key={b.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div className="avatar" style={{ background: 'var(--bg-surface-light)' }}>{getInitials(b.name)}</div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{b.name}</h3>
                    <span style={{ color: 'var(--primary)', fontSize: '0.85rem' }}>{b.relationship}</span>
                  </div>
                </div>
                <button onClick={() => remove(b.id)} title="Remove beneficiary" style={{ color: 'var(--error)', padding: '0.5rem', borderRadius: '6px', background: 'rgba(255,76,76,0.08)' }}>
                  <Trash2 size={16} />
                </button>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <Mail size={16} /> {b.email}
              </div>
              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Access: <strong>{b.permissions?.can_view_vault ? 'Full Vault' : 'Selective Assets'}</strong>
                </span>
              </div>
            </div>
          ))}

          {!beneficiaries.length && !isLoading && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              <UserPlus size={48} style={{ marginBottom: '1rem', opacity: 0.4 }} />
              <p>No beneficiaries added yet. Click "Add Beneficiary" to get started.</p>
            </div>
          )}
        </div>
      )}

      <div className="glass-panel" style={{ marginTop: '2rem', padding: '1.5rem', display: 'flex', gap: '1rem', borderLeft: '4px solid var(--warning)' }}>
        <ShieldAlert color="var(--warning)" size={24} style={{ flexShrink: 0 }} />
        <div>
          <h4 style={{ margin: '0 0 0.5rem 0' }}>Security Note</h4>
          <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem' }}>
            Beneficiaries cannot access your vault until your Dead Man's Switch reaches the <strong>RELEASED</strong> status.
            You can revoke their access at any time before then.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Beneficiaries;
