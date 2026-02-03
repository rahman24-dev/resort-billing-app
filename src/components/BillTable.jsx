import React from 'react';
import { Trash2 } from 'lucide-react';

function BillTable({ items, deleteItem }) {
  if (items.length === 0) {
    return null; // Don't show table if no items
  }

  return (
    <div className='table-container'>
      <table className='bill-table'>
        <thead>
          <tr>
            <th>Category</th>
            <th>Service</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td>{item.category}</td>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>{item.quantity}</td>
              <td>${item.total}</td>
              <td>
                <button
                  className='delete-btn'
                  onClick={() => {
                    if (window.confirm("Delete this item?")) {
                      deleteItem(index);
                    }
                  }}
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BillTable;