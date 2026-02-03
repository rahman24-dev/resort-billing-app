import React, { useState } from 'react';
import { Plus } from 'lucide-react';

function BillForm({
  addItem,
  customerName,
  setCustomerName,
  organizerName,
  setOrganizerName,
  roomNumber,
  setRoomNumber,
  checkInDate,
  setCheckInDate,
  checkOutDate,
  setCheckOutDate,
  guests,
  setGuests,
  paymentMethod,
  setPaymentMethod
}) {
  const [serviceName, setServiceName] = useState('');
  const [serviceCategory, setServiceCategory] = useState('Room');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleSubmit = () => {
    if (!serviceName || !price || !quantity) {
      alert("Please fill all item fields!");
      return;
    }

    addItem({
      name: serviceName,
      category: serviceCategory,
      price: Number(price),
      quantity: Number(quantity),
      total: Number(price) * Number(quantity),
    });

    // Reset item fields only
    setServiceName('');
    setPrice('');
    setQuantity('');
  };

  return (
    <div className='form-container'>
      {/* Customer Information Section */}
      <div className='form-section'>
        <h3>Customer Information</h3>
        <div className='form-grid'>
          <input
            type="text"
            name='Customer-name'
            placeholder="Customer Name *"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className='form-input'
          />

          <input
            type="text"
            name='Room-number'
            placeholder="Room Number"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            className='form-input'
          />

          <input 
          type="text"
          name='Co-ordinator-name'
          placeholder="Co-Ordinator Name" 
          value={organizerName}
          onChange={(e) => setOrganizerName(e.target.value)}
          className='form-input'
          />

          <input
            type="date"
            name='Check-in-date'
            placeholder="Check-in Date"
            value={checkInDate}
            onChange={(e) => setCheckInDate(e.target.value)}
            className='form-input'
          />

          <input
            type="date"
            name='Check-out-date'
            placeholder="Check-out Date"
            value={checkOutDate}
            onChange={(e) => setCheckOutDate(e.target.value)}
            className='form-input'
          />

          <input
            type="number"
            name='Number-of-guest'
            placeholder="Number of Guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            min="1"
            className='form-input'
          />

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className='form-input'
          >
            <option>Cash</option>
            <option>Card</option>
            <option>UPI</option>
            <option>Net Banking</option>
          </select>
        </div>
      </div>

      {/* Add Service Section */}
      <div className='form-section'>
        <h3>Add Service/Item</h3>
        <div className='form-grid'>
          <select
            value={serviceCategory}
            onChange={(e) => setServiceCategory(e.target.value)}
            className='form-input'
          >
            <option>Room</option>
            <option>Jeep Safari</option>
            <option>Package</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            placeholder="Room Type *"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            className='form-input'
          />

          <input
            type="number"
            placeholder="Price *"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className='form-input'
          />

          <input
            type="number"
            placeholder="Quantity *"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min="1"
            className='form-input'
          />
        </div>
        
        <button className='add-item-btn' onClick={handleSubmit}>
          <Plus size={18} />
          Add Item
        </button>
      </div>
    </div>
  );
}

export default BillForm;