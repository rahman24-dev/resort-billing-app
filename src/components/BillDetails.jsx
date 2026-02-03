import React from 'react';
import { Printer, ArrowLeft } from 'lucide-react';

function BillDetails({ bill, onBack }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className='bill-details'>
      <button onClick={onBack} className='back-btn'>
        <ArrowLeft size={18} />
        Back to Bills
      </button>

      <div className='invoice-detail'>
        {/* Header */}
        <div className='invoice-detail-header'>
          <h1>Green Valley Resort</h1>
          <p>Tax Invoice</p>
        </div>

        {/* Bill Info */}
        <div className='invoice-detail-info'>
          <div>
            <p><strong>Bill No:</strong> {bill.billNo}</p>
            <p><strong>Date:</strong> {bill.createdAt?.toDate ? bill.createdAt.toDate().toLocaleDateString() : new Date(bill.createdAt).toLocaleDateString()}</p>
            <p><strong>Payment:</strong> {bill.paymentMethod}</p>
          </div>
          <div>
            <p><strong>Customer:</strong> {bill.customerName}</p>
            <p><strong>Room:</strong> {bill.roomNumber}</p>
            <p><strong>Guests:</strong> {bill.guests}</p>
          </div>
        </div>

        {/* Items Table */}
        <table className='bill-table'>
          <thead>
            <tr>
              <th>Category</th>
              <th>Service</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {bill.items.map((item, index) => (
              <tr key={index}>
                <td>{item.category}</td>
                <td>{item.name}</td>
                <td>₹{item.price}</td>
                <td>{item.quantity}</td>
                <td>₹{item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className='invoice-detail-totals'>
          <p>Subtotal: ₹{bill.subTotal?.toFixed(2)}</p>
          <p>GST (18%): ₹{bill.gst?.toFixed(2)}</p>
          <h2>Grand Total: ₹{bill.grandTotal?.toFixed(2)}</h2>
        </div>

        {/* Footer */}
        <div className='invoice-detail-footer'>
          <p>Thank you for choosing Rest-O-Green Stays! 🙏</p>
          <button onClick={handlePrint} className='print-btn'>
            <Printer size={18} />
            Print Invoice
          </button>
        </div>
      </div>
    </div>
  );
}

export default BillDetails;