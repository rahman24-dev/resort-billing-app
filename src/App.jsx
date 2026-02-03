import React, { useEffect, useState } from 'react';
import { db } from './firebase';
import { collection, addDoc, Timestamp, getDocs, deleteDoc, doc } from 'firebase/firestore';
import logo from '/rest-o-green.jpeg';
import BillForm from './components/BillForm';
import BillTable from './components/BillTable';
import Invoice from './components/Invoice';
import ViewBills from './components/ViewBills';
import { Plus, Eye } from 'lucide-react';
import './Style.css';
import { onAuthStateChanged } from 'firebase/auth';
import { signOut } from 'firebase/auth';
import { auth } from './firebase';
import Login from './components/Login';



function App() {
  // New Bill States
  const [items, setItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [organizerName, setOrganizerName] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [user , setUser] = useState(null);
  
  // View Management
  const [currentView, setCurrentView] = useState('newBill'); // 'newBill' or 'viewBills'
  const [savedBills, setSavedBills] = useState([]);
  const [billCounter, setBillCounter] = useState(1001);

  useEffect(()=> {
    onAuthStateChanged(auth , (currentUser)=> {
      setUser(currentUser);
    });
  },[]);

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "bills"));
      const billsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setSavedBills(billsData);
      
      // Set next bill number
      if (billsData.length > 0) {
        const maxBillNo = Math.max(...billsData.map(b => b.billNo || 0));
        setBillCounter(maxBillNo + 1);
      }
    } catch (error) {
      console.error("Error fetching bills:", error);
    }
  };

  const saveBill = async () => {
    if (!customerName || items.length === 0) {
      alert("Customer name or items missing");
      return;
    }

    const subTotal = items.reduce((sum, item) => sum + item.total, 0);
    const gst = subTotal * 0.18;
    const grandTotal = subTotal + gst;

    try {
      await addDoc(collection(db, "bills"), {
        billNo: billCounter,
        customerName: customerName,
        organizerName: organizerName,
        roomNumber: roomNumber || 'N/A',
        checkInDate: checkInDate || 'N/A',
        checkOutDate: checkOutDate || 'N/A',
        guests: guests,
        paymentMethod: paymentMethod,
        items: items,
        subTotal: subTotal,
        gst: gst,
        grandTotal: grandTotal,
        createdAt: Timestamp.now()
      });

      alert("Bill saved successfully! 🎉");

      // Reset form
      setItems([]);
      setCustomerName('');
      setOrganizerName('');
      setRoomNumber('');
      setCheckInDate('');
      setCheckOutDate('');
      setGuests(1);
      setPaymentMethod('Cash');
      setBillCounter(billCounter + 1);
      
      fetchBills();
    } catch (error) {
      console.error("Error Saving bill:", error);
      alert("Error saving bill. Please try again.");
    }
  };

  const addItem = (item) => {
    setItems([...items, item]);
  };

  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const deleteBill = async (id) => {
    if (window.confirm("Delete this bill permanently?")) {
      try {
        await deleteDoc(doc(db, "bills", id));
        alert("Bill deleted!");
        fetchBills();
      } catch (error) {
        console.error("Error deleting bill:", error);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch {
      console.error("Logout failed", error)
    }
  }

  return (
    !user ? <Login setUser={setUser} /> :
    <div className='app-container'>
      <div className='app-wrapper'>
        {/* Header */}
        <div className='app-header'>
          <h1> <img src={logo} alt="Logo" />Rest-O-Green Stays</h1>
          <p>Professional Billing System</p>
          <button className="logout-btn" onClick={()=> {
            if (window.confirm("Are You Sure You Want to Logout?")){
            handleLogout();
            }
          }}>Logout</button>
        </div>

        {/* Navigation Tabs */}
        <div className='nav-tabs'>
          <button
            className={`nav-tab ${currentView === 'newBill' ? 'active' : ''}`}
            onClick={() => setCurrentView('newBill')}
          >
            <Plus size={20} />
            New Bill
          </button>
          <button
            className={`nav-tab ${currentView === 'viewBills' ? 'active' : ''}`}
            onClick={() => setCurrentView('viewBills')}
          >
            <Eye size={20} />
            View Bills ({savedBills.length})
          </button>
        </div>

        {/* Content */}
        <div className='app-content'>
          {currentView === 'newBill' ? (
            <>
              <BillForm
                addItem={addItem}
                customerName={customerName}
                setCustomerName={setCustomerName}
                organizerName={organizerName}
                setOrganizerName={setOrganizerName}
                roomNumber={roomNumber}
                setRoomNumber={setRoomNumber}
                checkInDate={checkInDate}
                setCheckInDate={setCheckInDate}
                checkOutDate={checkOutDate}
                setCheckOutDate={setCheckOutDate}
                guests={guests}
                setGuests={setGuests}
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
              />
              
              <BillTable items={items} deleteItem={deleteItem} />
              
              <Invoice
                items={items}
                customerName={customerName}
                organizerName={organizerName}
                saveBill={saveBill}
                billNo={billCounter}
              />
            </>
          ) : (
            <ViewBills
              bills={savedBills}
              deleteBill={deleteBill}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;