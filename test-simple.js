const { ethers } = require('ethers');
require('dotenv').config();

console.log('🔍 Test simple...');
console.log('MNEMONIC length:', process.env.MNEMONIC?.length);
console.log('INFURA_URL:', process.env.INFURA_URL);

// Test direct
const wallet = ethers.Wallet.fromPhrase(process.env.MNEMONIC);
console.log('Adresse générée:', wallet.address);