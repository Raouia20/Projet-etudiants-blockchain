export const CONFIG = {
    CONTRACT_ADDRESS: "0x7e420CF5b5DDEE549214c4Ef65805784C6FA2727",
    NETWORK: {
        NAME: "Sepolia",
        CHAIN_ID: "0xAA36A7", // 11155111 en décimal
        RPC_URL: "https://sepolia.infura.io/v3/",
        BLOCK_EXPLORER: "https://sepolia.etherscan.io"
    },
    GAS_LIMIT: 300000,
    CONFIRMATIONS: 2
};

export const CONTRACT_ABI = [
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "_nom",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "_prenom",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "_dateNaissance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "_moyenneInformatique",
                "type": "uint256"
            }
        ],
        "name": "inscrireEtudiant",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "etudiants",
        "outputs": [
            {
                "internalType": "string",
                "name": "nom",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "prenom",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "dateNaissance",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "moyenneInformatique",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getNombreEtudiants",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];