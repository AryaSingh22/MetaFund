import React, { useState, useEffect } from 'react';
import Web3 from 'web3';

const Wallet = () => {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('');
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  // Connect MetaMask
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const web3Instance = new Web3(window.ethereum);
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const accounts = await web3Instance.eth.getAccounts();
        setWeb3(web3Instance);
        setAccount(accounts[0]);

        const balanceWei = await web3Instance.eth.getBalance(accounts[0]);
        const balanceEth = web3Instance.utils.fromWei(balanceWei, 'ether');
        setBalance(balanceEth);
      } catch (err) {
        console.error(err);
        alert("Wallet connection failed");
      }
    } else {
      alert('MetaMask is not installed');
    }
  };

  // Send ETH
  const sendETH = async () => {
    if (!web3 || !account || !recipient || !amount) {
      alert('Please fill all fields and connect wallet');
      return;
    }

    try {
      await web3.eth.sendTransaction({
        from: account,
        to: recipient,
        value: web3.utils.toWei(amount, 'ether'),
      });

      alert('Transaction sent!');
      // Refresh balance
      const balanceWei = await web3.eth.getBalance(account);
      setBalance(web3.utils.fromWei(balanceWei, 'ether'));
    } catch (err) {
      console.error(err);
      alert('Transaction failed: ' + err.message);
    }
  };

  return (
    <div style={{ padding: 20, border: '1px solid #ccc', borderRadius: 10, backgroundColor: '#fff' }}>
      <h2>Simple Web3 Wallet</h2>
      {!account ? (
        <button onClick={connectWallet}>Connect MetaMask</button>
      ) : (
        <div>
          <p><strong>Account:</strong> {account}</p>
          <p><strong>Balance:</strong> {balance} ETH</p>

          <h3>Send ETH</h3>
          <input
            type="text"
            placeholder="Recipient address"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />
          <input
            type="text"
            placeholder="Amount (ETH)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
          />
          <button onClick={sendETH}>Send ETH</button>
        </div>
      )}
    </div>
  );
};

export default Wallet;
