'use client';
import { useState } from 'react';
import Axios from 'axios';
import {useRouter} from 'next/navigation';

function Donation () {
    const [donationType, setDonationType] = useState('');
    const [amount, setAmount] = useState('');
    const [items, setItems] = useState('');
    const [name, setName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleDonationTypeChange = (e) => {
        setDonationType(e.target.value);
    };

    const handleAmountChange = (e) => {
        setAmount(e.target.value);
    };

    const handleItemsChange = (e) => {
        setItems(e.target.value);
    };

    const handleNameChange = (e) => {
        setName(e.target.value);
    };

    const handlePhoneNumberChange =  (e) => {
        setPhoneNumber(e.target.value);
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        const donationData = {
            donationType, amount, items, name, phoneNumber,
        };
        
        try {
            const response = await fetch('https: api/api.php',{
            method:'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body:JSON.stringify(donationData),
        });
        if (response.ok) {
            console.log('Donation submitted successfully!');
        } else {
            console.error('Error submitting donation:', response.statusText);
        }
        } catch (error) {
            console.error('Error submitting donation:', error);
        }
    
};


    return (
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24 text-black">
        <h1 className="text-3xl font-bold mb-4">Make a Donation</h1>
        <form onSubmit={handleSubmit}>
            <div className="mb-4">
            <label className="block text-lg font-bold mb-2">Name:</label>
            <input type="text" className="block w-full p-2 border border-gray-400 rounded" value={name} onChange={handleNameChange} />
            </div> 
            <div className="mb-4">
            <label className="block text-lg font-bold mb-2">Phone Number:</label>
            <input type="tel" className="block w-full p-2 border border-gray-400 rounded" value={phoneNumber} onChange={handlePhoneNumberChange} />
            </div> 
            <div className="mb-4">
            <label className="block text-lg font-bold mb-2">Donation Type:</label>
            <select className="block w-full p-2 border border-gray-400 rounded" value={donationType} onChange={handleDonationTypeChange}>
                <option value="">Select a donation type </option>
                <option value="cash">Cash</option>
                 <option value="items">Items</option>
                  <option value="others">Others</option>
            </select>
            </div> 
            {donationType === 'cash' && (
                <div className="mb-4">
                    <label className="block text-lg font-bold mb-2">Amount:</label>
                    <input type="number" className="block w-full p-2 border border-gray-400 rounded" value={amount} onChange={handleAmountChange}/>
                </div>
            )}
            {donationType === 'items' && (
                <div className="mb-4"> 
                 <label className="block text-lg font-bold mb-2">items:</label>
                    <textarea className="block w-full p-2 border border-gray-400 rounded" value={items} onChange={handleItemsChange}/>
                </div>
            )}
            <button type="submit" className="bg-purple-500 hover:bg-transparent text-white font-bold py-2 px-4 rounded">Send</button>
            </form>
      </div>
    );
}

export default Donation;