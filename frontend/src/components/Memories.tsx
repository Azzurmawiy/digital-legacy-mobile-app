import { useEffect, useState } from 'react';
import { MessageCircle, Heart, Plus, Trash2, Edit3, ShieldCheck } from 'lucide-react';
import { useVaultStore } from '../store/useVaultStore';

const Memories = () => {
  const { items, fetch, upload, remove, update, isLoading } = useVaultStore();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    item_type: 'note'
  });

  useEffect(() => {
    fetch();
  }, []);

  // Filter items that are notes/memories
  const memoryItems = items.filter(item => item.item_type === 'note' || item.item_type === 'memory' || item.item_type === 'message');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      await update(editingId, { title: formData.title, description: formData.description });
      setEditingId(null);
    } else {
      // Create a small text file for the memory content
      const blob = new Blob([formData.description], { type: 'text/plain' });
      const file = new File([blob], `${formData.title}.txt`, { type: 'text/plain' });
      
      const data = new FormData();
      data.append('file', file);
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('item_type', 'note');
      
      await upload(data);
    }
    
    setIsAdding(false);
    setFormData({ title: '', description: '', item_type: 'note' });
  };

  const handleEdit = (item: any) => {
    setFormData({
      title: item.title,
      description: item.description || '',
      item_type: item.item_type
    });
    setEditingId(item.id);
    setIsAdding(true);
  };

  return (
    <div className="memories-container">
      <div className="section-header">
        <div>
          <h2>Memories & Messages</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Leave behind personal notes, last testaments, or cherished memories for your loved ones.
          </p>
        </div>
        <button className="btn-primary" onClick={() => {
          setIsAdding(!isAdding);
          setEditingId(null);
          setFormData({ title: '', description: '', item_type: 'note' });
        }}>
          {isAdding ? 'Cancel' : <><Plus size={18} /> Create New</>}
        </button>
      </div>

      {isAdding && (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MessageCircle color="var(--secondary)" size={20} /> 
            {editingId ? 'Edit Message' : 'Compose New Message'}
          </h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Title / Subject</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="e.g. My favorite memory of our trip to Paris" 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Message Content</label>
              <textarea 
                className="input-field" 
                style={{ minHeight: '150px', resize: 'vertical' }}
                placeholder="Write your message here. This will be encrypted with AES-256-GCM before it ever leaves your browser."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '0.5rem' }}>
              <button type="button" className="btn-secondary" onClick={() => setIsAdding(false)}>Cancel</button>
              <button type="submit" className="btn-primary" disabled={isLoading}>
                {isLoading ? 'Saving...' : <><ShieldCheck size={18} /> {editingId ? 'Update & Encrypt' : 'Encrypt & Save'}</>}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="dashboard-grid">
        {memoryItems.map((item) => (
          <div key={item.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ padding: '0.75rem', background: 'rgba(227, 175, 50, 0.1)', borderRadius: '8px' }}>
                <Heart color="var(--secondary)" size={24} />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => handleEdit(item)} style={{ color: 'var(--text-muted)', padding: '0.4rem' }}>
                  <Edit3 size={16} />
                </button>
                <button onClick={() => remove(item.id)} style={{ color: 'var(--error)', padding: '0.4rem' }}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>{item.title}</h3>
            <p style={{ 
              color: 'var(--text-muted)', 
              fontSize: '0.9rem', 
              marginBottom: '1rem',
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {item.description}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {new Date(item.uploaded_at).toLocaleDateString()}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--success)', fontSize: '0.75rem' }}>
                <ShieldCheck size={12} /> Encrypted
              </div>
            </div>
          </div>
        ))}

        {!isLoading && memoryItems.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem' }}>
            <MessageCircle size={48} style={{ color: 'var(--text-muted)', opacity: 0.3, marginBottom: '1rem' }} />
            <p style={{ color: 'var(--text-muted)' }}>You haven't written any memories or messages yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Memories;
