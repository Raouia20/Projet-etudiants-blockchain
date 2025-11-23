import { useState, useEffect, useCallback } from 'react';
import Web3 from 'web3';
import { CONFIG, CONTRACT_ABI } from '../config/constants';

export const useWeb3 = () => {
    const [web3, setWeb3] = useState(null);
    const [account, setAccount] = useState('');
    const [contract, setContract] = useState(null);
    const [isConnected, setIsConnected] = useState(false);
    const [network, setNetwork] = useState(null);

    const connectWallet = useCallback(async () => {
        if (typeof window.ethereum !== 'undefined') {
            try {
                const web3Instance = new Web3(window.ethereum);
                
                // Vérifier le réseau
                const chainId = await web3Instance.eth.getChainId();
                if (chainId !== 11155111) { // Sepolia
                    try {
                        await window.ethereum.request({
                            method: 'wallet_switchEthereumChain',
                            params: [{ chainId: CONFIG.NETWORK.CHAIN_ID }],
                        });
                    } catch (switchError) {
                        // Si le réseau n'est pas ajouté, l'ajouter
                        await window.ethereum.request({
                            method: 'wallet_addEthereumChain',
                            params: [{
                                chainId: CONFIG.NETWORK.CHAIN_ID,
                                chainName: CONFIG.NETWORK.NAME,
                                rpcUrls: [CONFIG.NETWORK.RPC_URL],
                                blockExplorerUrls: [CONFIG.NETWORK.BLOCK_EXPLORER]
                            }],
                        });
                    }
                }

                const accounts = await window.ethereum.request({ 
                    method: 'eth_requestAccounts' 
                });
                
                setWeb3(web3Instance);
                setAccount(accounts[0]);
                setIsConnected(true);
                
                const contractInstance = new web3Instance.eth.Contract(
                    CONTRACT_ABI, 
                    CONFIG.CONTRACT_ADDRESS
                );
                setContract(contractInstance);
                setNetwork(chainId);
                
                return true;
            } catch (error) {
                console.error('Erreur connexion:', error);
                return false;
            }
        } else {
            alert('MetaMask n\'est pas installé!');
            return false;
        }
    }, []);

    const disconnectWallet = useCallback(() => {
        setWeb3(null);
        setAccount('');
        setContract(null);
        setIsConnected(false);
        setNetwork(null);
    }, []);

    // Écouter les changements de compte
    useEffect(() => {
        if (window.ethereum) {
            const handleAccountsChanged = (accounts) => {
                if (accounts.length === 0) {
                    disconnectWallet();
                } else {
                    setAccount(accounts[0]);
                }
            };

            const handleChainChanged = (chainId) => {
                setNetwork(parseInt(chainId, 16));
                window.location.reload();
            };

            window.ethereum.on('accountsChanged', handleAccountsChanged);
            window.ethereum.on('chainChanged', handleChainChanged);

            return () => {
                window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
                window.ethereum.removeListener('chainChanged', handleChainChanged);
            };
        }
    }, [disconnectWallet]);

    return {
        web3,
        account,
        contract,
        isConnected,
        network,
        connectWallet,
        disconnectWallet
    };
};