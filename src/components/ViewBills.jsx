import React, { useState } from 'react';
import { Search, Trash2, Eye, Printer } from 'lucide-react';
import BillDetails from './BillDetails';

function ViewBills({ bills, deleteBill }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBill, setSelectedBill] = useState(null);


  const HandlePrint = () => {
    window.print();
  };

  // If viewing a specific bill
  if (selectedBill) {
    return (
      <BillDetails
        bill={selectedBill}
        onBack={() => setSelectedBill(null)}
      />
    );
  }

  // Filter bills based on search
  const filteredBills = bills.filter(bill =>
    bill.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bill.billNo.toString().includes(searchTerm) ||
    bill.roomNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className='view-bills'>
      {/* Search Bar */}
      <div className='search-bar'>
        <Search size={20} className='search-icon' />
        <input
          type="text"
          placeholder="Search by customer name, bill number, or room..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='search-input'
        />
      </div>

      {/* Bills Table */}
      {filteredBills.length === 0 ? (
        <div className='empty-state'>
          <p>
            {searchTerm
              ? 'No bills found matching your search.'
              : 'No bills saved yet. Create your first bill!'}
          </p>
        </div>
      ) : (
        <div className='table-container'>
          <table className='bills-table'>
            <thead>
              <tr>
                <th>Bill No</th>
                <th>Date</th>
                <th>Customer Name</th>
                <th>Room</th>
                <th>Guests</th>
                <th>Payment</th>
                <th>Co-Ordinator</th>
                <th>Total Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBills.map((bill) => (
                <tr key={bill.id}>
                  <td>#{bill.billNo}</td>
                  <td>
                    {bill.createdAt?.toDate
                      ? bill.createdAt.toDate().toLocaleDateString()
                      : new Date(bill.createdAt).toLocaleDateString()}
                  </td>
                  <td>{bill.customerName}</td>
                  <td>{bill.roomNumber}</td>
                  <td>{bill.guests}</td>
                  <td>{bill.paymentMethod}</td>
                  <td>{bill.organizerName}</td>
                  <td className='total-amount'>₹{bill.grandTotal?.toFixed(2)}</td>
                  <td>
                    <div className='action-buttons'>
                      <button
                        className='view-btn-small'
                        onClick={() => setSelectedBill(bill)}
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className='delete-btn-small'
                        onClick={() => deleteBill(bill.id)}
                        title="Delete Bill"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button className='Print-viewBill' onClick={HandlePrint}>
        <Printer size={18}/>
        Print Bills
        </button>
    </div>
  );
}

export default ViewBills;