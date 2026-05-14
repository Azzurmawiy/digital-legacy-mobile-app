import { useEffect, useState } from 'react';
import { Lock, FileUp, Key, FileText, Image, Mic, Video, Trash2, X, Edit3 } from 'lucide-react';
import { useVaultStore } from '../store/useVaultStore';

const ITEM_TYPE_ICONS: Record<string, ReturnType<typeof FileText>> = {
  document: <FileText color="var(--primary)" size={24} />,
  photo:    <Image    color="var(--secondary)" size={24} />,
  video:    <Video    color="var(--accent)" size={24} />,
  voice:    <Mic      color="var(--success)" size={24} />,
  memory:   <Key      color="var(--error)" size={24} />,
  NOTE:     <Key      color="var(--error)" size={24} />,
};

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const Vault = () => {
  const { items, isLoading, isUploading, error, fetch, upload, remove, update } = useVaultStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [form, setForm] = useState({ title: '', description: '', item_type: 'document' });
  const [file, setFile] = useState<File | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => { fetch(); }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (editingId) {
      try {
        await update(editingId, { title: form.title, description: form.description });
        setIsAdding(false);
        setEditingId(null);
        setForm({ title: '', description: '', item_type: 'document' });
      } catch (err: any) {
        setFormError(err.message);
      }
      return;
    }

    if (!file) { setFormError('Please select a file.'); return; }

    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', form.title);
    fd.append('description', form.description);
    fd.append('item_type', form.item_type);

    try {
      await upload(fd);
      setIsAdding(false);
      setForm({ title: '', description: '', item_type: 'document' });
      setFile(null);
    } catch (err: any) {
      setFormError(err.message);
    }
  };

  const handleEdit = (item: any) => {
    setForm({
      title: item.title,
      description: item.description || '',
      item_type: item.item_type
    });
    setEditingId(item.id);
    setIsAdding(true);
  };

  return (
    <div className="vault-container">
      <div className="section-header">
        <div>
          <h2>Encrypted Vault</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            All assets are encrypted with AES-256-GCM before uploading.
          </p>
        </div>
        <button className="btn-primary" onClick={() => {
          setIsAdding(!isAdding);
          setEditingId(null);
          setForm({ title: '', description: '', item_type: 'document' });
        }}>
          {isAdding ? <><X size={18} /> Cancel</> : <><FileUp size={18} /> Upload Asset</>}
        </button>
      </div>

      {isAdding && (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>{editingId ? 'Edit Asset Details' : 'Upload New Asset'}</h3>
          {formError && (
            <div style={{ background: 'rgba(255,76,76,0.1)', color: 'var(--error)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem' }}>
              {formError}
            </div>
          )}
          <form onSubmit={handleUpload} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Title</label>
                <input className="input-field" required placeholder="e.g. Will and Testament" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Asset Type</label>
                <select className="input-field" disabled={!!editingId} value={form.item_type} onChange={e => setForm(f => ({ ...f, item_type: e.target.value }))}>
                  <option value="document">Document</option>
                  <option value="photo">Photo</option>
                  <option value="video">Video</option>
                  <option value="voice">Voice Note</option>
                  <option value="memory">Memory / Note</option>
                  <option value="NOTE">Note</option>
                </select>
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Description / Content</label>
              <textarea 
                className="input-field" 
                style={{ minHeight: '100px', resize: 'vertical' }}
                placeholder="Brief description or content of this asset" 
                value={form.description} 
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))} 
              />
            </div>
            {!editingId && (
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>File</label>
                <input
                  type="file"
                  required
                  style={{ width: '100%', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', border: '1px dashed var(--border-color)', borderRadius: '8px', color: 'var(--text-muted)', cursor: 'pointer' }}
                  onChange={e => setFile(e.target.files?.[0] || null)}
                />
                {file && <p style={{ fontSize: '0.85rem', color: 'var(--primary)', marginTop: '0.5rem' }}>Selected: {file.name} ({formatBytes(file.size)})</p>}
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              {editingId && <button type="button" className="btn-secondary" onClick={() => setIsAdding(false)}>Cancel</button>}
              <button type="submit" className="btn-primary" disabled={isUploading || isLoading}>
                {(isUploading || isLoading) ? 'Processing...' : (editingId ? 'Save Changes' : 'Encrypt & Upload')}
              </button>
            </div>
          </form>
        </div>
      )}

      {error && <p style={{ color: 'var(--error)', marginBottom: '1rem' }}>{error}</p>}

      <div className="glass-panel" style={{ padding: '2rem' }}>
        {isLoading && !items.length ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>Loading vault...</p>
        ) : items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <Lock size={48} style={{ marginBottom: '1rem', opacity: 0.4 }} />
            <p>Your vault is empty. Upload your first encrypted asset to get started.</p>
          </div>
        ) : (
          <div className="data-list">
            {items.map((item) => (
              <div key={item.id} className="data-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.875rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', flexShrink: 0 }}>
                    {ITEM_TYPE_ICONS[item.item_type] || <FileText color="var(--text-muted)" size={24} />}
                  </div>
                  <div className="data-info">
                    <h3>{item.title}</h3>
                    <p>
                      {item.original_filename || 'Secure Note'} &bull; {formatBytes(item.file_size || 0)} &bull;{' '}
                      {new Date(item.uploaded_at).toLocaleDateString()}
                      <span style={{ marginLeft: '0.5rem', color: 'var(--success)', fontSize: '0.8rem' }}>🔒 Encrypted</span>
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => handleEdit(item)} className="btn-secondary" style={{ padding: '0.5rem' }} title="Edit details">
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={() => remove(item.id)}
                    style={{ padding: '0.5rem', color: 'var(--error)', background: 'rgba(255,76,76,0.08)', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
                    title="Delete asset"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Vault;
