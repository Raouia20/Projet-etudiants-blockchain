const { ethers } = require('ethers');
require('dotenv').config();

async function check() {
    console.log('🔍 Vérification des comptes...');
    
    const provider = new ethers.JsonRpcProvider(process.env.INFURA_URL);
    const wallet = ethers.Wallet.fromPhrase(process.env.MNEMONIC).connect(provider);
    
    console.log('📍 Compte utilisé par le script:', wallet.address);
    
    // Vérifie le solde de CE compte spécifique
    const balance = await provider.getBalance(wallet.address);
    console.log('💰 Solde de ce compte:', ethers.formatEther(balance), 'ETH');
    
    // Vérifie aussi les premiers comptes dérivés
    for (let i = 0; i < 5; i++) {
        const derivedWallet = ethers.HDNodeWallet.fromPhrase(process.env.MNEMONIC, "", `m/44'/60'/0'/0/${i}`);
        const derivedAddress = derivedWallet.address;
        const derivedBalance = await provider.getBalance(derivedAddress);
        console.log(`Compte ${i}: ${derivedAddress} - ${ethers.formatEther(derivedBalance)} ETH`);
    }
}

check().catch(console.error);