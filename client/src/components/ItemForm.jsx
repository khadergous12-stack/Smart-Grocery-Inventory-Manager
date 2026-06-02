const CATEGORIES = ['General','Dairy','Produce','Grains','Bakery','Snacks','Beverages'];
const UNITS = ['pcs','kg','g','L','ml','pack'];

export default function ItemForm({ form, setForm, onSubmit, submitLabel, error }) {
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <form onSubmit={onSubmit} className="form-card">
      {error && <div className="error-box">{error}</div>}

      <div className="field">
        <label>Item Name *</label>
        <input name="name" value={form.name} onChange={change} required placeholder="e.g. Amul Milk" />
      </div>

      <div className="form-row">
        <div className="field">
          <label>Category</label>
          <select name="category" value={form.category} onChange={change}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Unit</label>
          <select name="unit" value={form.unit} onChange={change}>
            {UNITS.map(u => <option key={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label>Quantity</label>
          <input name="quantity" type="number" min="0" value={form.quantity} onChange={change} />
        </div>
        <div className="field">
          <label>Min Stock Level</label>
          <input name="minStock" type="number" min="0" value={form.minStock} onChange={change} />
        </div>
      </div>

      <div className="field">
        <label>Expiry Date (optional)</label>
        <input name="expiryDate" type="date" value={form.expiryDate} onChange={change} />
      </div>

      <button className="btn btn-primary btn-lg" style={{width:'100%',marginTop:8}}>{submitLabel}</button>
    </form>
  );
}
