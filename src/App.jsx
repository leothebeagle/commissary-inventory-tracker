import { useState, useEffect } from 'react';

export default function App() {
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem('inventoryItems');
    return savedItems
      ? JSON.parse(savedItems)
      : [
          { id: 1, name: 'Prosciutto', quantity: 3, unit: 'packs' },
          { id: 2, name: 'Flour', quantity: 2, unit: 'bags' },
        ];
  });

  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('inventoryItems', JSON.stringify(items));
  }, [items]);

  function handleAddItem() {
    if (!name.trim()) return;

    if (editingId) {
      const updatedItems = items.map((item) =>
        item.id === editingId ? { ...item, name, quantity, unit } : item,
      );
      setItems(updatedItems);
      setEditingId(null);
    } else {
      const newItem = {
        id: crypto.randomUUID(),
        name,
        quantity,
        unit,
      };
      setItems([...items, newItem]);
    }
    setName('');
    setQuantity('');
    setUnit('');
  }

  function handleDeleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  function handleEditItem(item) {
    setEditingId(item.id);
    setName(item.name);
    setQuantity(item.quantity);
    setUnit(item.unit);
  }

  function resetForm() {
    setName('');
    setQuantity('');
    setUnit('');
    setEditingId(null);
  }

  return (
    <div style={{ padding: '24px', fontFamily: 'Arial' }}>
      <h1>Commissary Inventory</h1>
      <input
        type='text'
        placeholder='Add new item'
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder='Quantity'
        type='text'
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />
      <input
        placeholder='Unit'
        type='text'
        value={unit}
        onChange={(e) => setUnit(e.target.value)}
      />
      <button onClick={handleAddItem} style={{ marginLeft: '8px' }}>
        {editingId ? 'Update Item' : 'Add Item'}
      </button>

      <button onClick={resetForm} style={{ marginLeft: '8px' }}>
        {' '}
        Clear{' '}
      </button>

      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={{ border: '1px solid black', padding: '8px' }}>Name</th>

            <th style={{ border: '1px solid black', padding: '8px' }}>Qty</th>

            <th style={{ border: '1px solid black', padding: '8px' }}>Unit</th>
            <th style={{ border: '1px solid black', padding: '8px' }} />
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td style={{ border: '1px solid black', padding: '8px' }}>
                {item.name}
              </td>

              <td style={{ border: '1px solid black', padding: '8px' }}>
                {item.quantity}
              </td>

              <td style={{ border: '1px solid black', padding: '8px' }}>
                {item.unit}
              </td>

              <td style={{ border: '1px solid black', padding: '8px' }}>
                <button onClick={() => handleEditItem(item)}>Edit</button>

                <button
                  onClick={() => handleDeleteItem(item.id)}
                  style={{ marginLeft: '8px' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
