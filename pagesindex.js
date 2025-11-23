import { useState } from 'react';
import Web3 from 'web3';
import { CONTRACT_ADDRESS } from '../contract-address';
import { CONTRACT_ABI } from '../contract-abi';

export default function Home() {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');

  const connectWallet = async () => {
    if (window.ethereum) {
      const web3Instance = new Web3(window.ethereum);
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      const accounts = await web3Instance.eth.getAccounts();
      setAccount(accounts[0]);
      setWeb3(web3Instance);
      
      const contractInstance = new web3Instance.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);
      setContract(contractInstance);
    }
  };

  const inscrireEtudiant = async () => {
    if (!contract) return;
    
    await contract.methods.inscrireEtudiant(
      nom, 
      prenom, 
      Math.floor(Date.now() / 1000), // Date actuelle
      15 // Moyenne exemple
    ).send({ from: account });
    
    alert('Étudiant inscrit avec succès!');
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>🎓 Gestion des Étudiants - Blockchain</h1>
      
      {!account ? (
        <button onClick={connectWallet} style={{ padding: '10px 20px', fontSize: '16px' }}>
          🔗 Connecter MetaMask
        </button>
      ) : (
        <div>
          <p>Connecté: {account}</p>
          
          <div style={{ margin: '20px 0', padding: '20px', border: '1px solid #ccc' }}>
            <h3>Inscrire un étudiant</h3>
            <input 
              placeholder="Nom" 
              value={nom} 
              onChange={(e) => setNom(e.target.value)}
              style={{ margin: '5px', padding: '8px' }}
            />
            <input 
              placeholder="Prénom" 
              value={prenom} 
              onChange={(e) => setPrenom(e.target.value)}
              style={{ margin: '5px', padding: '8px' }}
            />
            <button onClick={inscrireEtudiant} style={{ margin: '5px', padding: '8px 16px' }}>
              📝 Inscrire
            </button>
          </div>
          
          <p>✅ Contrat déployé à: {CONTRACT_ADDRESS}</p>
        </div>
      )}
    </div>
  );
}