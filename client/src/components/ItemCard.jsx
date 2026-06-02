import { useNavigate } from 'react-router-dom';

function daysLeft(date) {
  if (!date) return null;
  return Math.ceil((new Date(date).getTime() - Date.now()) / 86400000);
}

export default function ItemCard({ item, onChangeQty, onDelete }) {
  const navigate = useNavigate();
  const dl = daysLeft(item.expiryDate);
  const low = item.quantity <= item.minStock;
  const expiring = dl !== null && dl <= 7;

  const stripClass = low ? 'low' : expiring ? 'exp' : '';

  let badgeClass = 'ok', badgeText = '✓ In Stock';
  if (low)     { badgeClass = 'low'; badgeText = '⚠ Low Stock'; }
  if (expiring){ badgeClass = 'expiring'; badgeText = dl < 0 ? '✕ Expired' : `⏰ ${dl}d left`; }
  if (low && expiring) { badgeClass = 'low'; badgeText = '⚠ Low + Expiring'; }

  return (
    <div className="item-card">
      <div className={`item-card-strip ${stripClass}`} />
      <div className="item-card-glow" />

      <div className="item-card-body">
        <div className="item-card-header">
          <div>
            <div className="item-name">{item.name}</div>
            <span className="item-cat">{item.category}</span>
          </div>
          <span className={`item-badge ${badgeClass}`}>{badgeText}</span>
        </div>

        <div className="item-qty-row">
          <button
            className="qty-btn minus"
            onClick={() => onChangeQty(item._id, -1)}
            title="Decrease stock"
          >−</button>
          <div className="qty-display">
            {item.quantity}
            <span className="qty-unit">{item.unit}</span>
          </div>
          <button
            className="qty-btn plus"
            onClick={() => onChangeQty(item._id, 1)}
            title="Increase stock"
          >+</button>
        </div>

        <div className="item-meta-row">
          <span>Min stock: <strong style={{color:'var(--t1)'}}>{item.minStock} {item.unit}</strong></span>
          {item.expiryDate
            ? <span>Exp: <strong style={{color: expiring ? 'var(--amber)' : 'var(--t2)'}}>
                {new Date(item.expiryDate).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}
              </strong></span>
            : <span style={{color:'var(--t3)'}}>No expiry</span>
          }
        </div>
      </div>

      <div className="item-card-actions">
        <button
          className="item-action-btn edit"
          onClick={() => navigate(`/edit/${item._id}`)}
        >✏ Edit</button>
        <button
          className="item-action-btn delete"
          onClick={() => onDelete(item._id)}
        >🗑 Delete</button>
      </div>
    </div>
  );
}
