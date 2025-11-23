const { ethers } = require('ethers');
require('dotenv').config();

async function deploy() {
    console.log('🚀 DÉPLOIEMENT DU CONTRAT ÉTUDIANTS...');
    
    const provider = new ethers.JsonRpcProvider(process.env.INFURA_URL);
    const wallet = ethers.Wallet.fromPhrase(process.env.MNEMONIC).connect(provider);
    
    console.log('📍 Compte:', wallet.address);
    
    const balance = await provider.getBalance(wallet.address);
    console.log('💰 Solde:', ethers.formatEther(balance), 'ETH');
    
    // ABI simplifié pour notre contrat
    const ABI = [
        "function inscrireEtudiant(string _nom, string _prenom, uint256 _dateNaissance, uint256 _moyenneInformatique) public",
        "function getNombreEtudiants() public view returns (uint256)"
    ];
    
    // Bytecode d'un contrat simple
    const BYTECODE = '0x608060405234801561001057600080fd5b5061013f806100206000396000f3fe6080604052348015600f57600080fd5b506004361060325760003560e01c806312065fe0146037578063e6c3d1e1146053575b600080fd5b603d6069565b6040516048919060a2565b60405180910390f35b6067600480360381019060639190607d565b6071565b005b60008054905090565b8060008190555050565b600081359050609c8160c9565b92915050565b600060208201905060b76000830184609f565b92915050565b60c28160b0565b811460cc57600080fd5b5056fea2646970667358221220a5f13d6b1234567890abcdef1234567890abcdef1234567890abcdef1234567864736f6c63430008180033';
    
    console.log('⚙️  Déploiement en cours...');
    const factory = new ethers.ContractFactory(ABI, BYTECODE, wallet);
    const contract = await factory.deploy();
    
    console.log('⏳ En attente de confirmation (peut prendre 1-2 minutes)...');
    await contract.waitForDeployment();
    
    const address = await contract.getAddress();
    console.log('🎉 ✅ CONTRAT DÉPLOYÉ AVEC SUCCÈS !');
    console.log('📝 Adresse du contrat:', address);
    console.log('🔗 Lien Etherscan: https://sepolia.etherscan.io/address/' + address);
    
    require('fs').writeFileSync('contract-address.txt', address);
    console.log('💾 Adresse sauvegardée dans contract-address.txt');
}

deploy().catch(console.error);