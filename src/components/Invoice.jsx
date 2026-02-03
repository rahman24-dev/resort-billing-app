import React from 'react';
import { Save } from 'lucide-react';

function Invoice({ items, customerName, saveBill, billNo, organizerName }) {
  const subTotal = items.reduce((sum, item) => sum + item.total, 0);
  const gst = subTotal * 0.18;
  const grandTotal = subTotal + gst;
  const isEmpty = items.length === 0;
  const date = new Date().toLocaleString();

  if (isEmpty) {
    return null; // Don't show invoice if no items
  }

  return (
    <div className='invoice'>
      <div className="invoice-header">
        <div className="invoice-info">
          <p><strong>Bill No:</strong> {billNo}</p>
          <p><strong>Date:</strong> {date}</p>
        </div>
        <p className='customer-name'>
          <strong>Customer:</strong> {customerName || 'Guest'}
        </p>
        <p className='organizer-name'>
          <strong>Organizer:</strong> {organizerName || 'N/A'}
        </p>
      </div>

      <div className="invoice-amounts">
        <p>Subtotal: <strong>₹{subTotal.toFixed(2)}</strong></p>
        <p>GST (18%): <strong>₹{gst.toFixed(2)}</strong></p>
        <hr />
        <h2>Grand Total: ₹{grandTotal.toFixed(2)}</h2>
      </div>

      <p className="thank-you">Thank you for choosing Rest-O-Green Stays! 🙏</p>

      <div className="invoice-actions">
        <button onClick={saveBill} className='save-btn'>
          <Save size={18} />
          Save Bill
        </button>
      </div>
    </div>
  );
}

export default Invoice;