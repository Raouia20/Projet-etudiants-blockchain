import { useWeb3 } from '../hooks/useWeb3';

export const WalletConnection = () => {
    const { account, isConnected, connectWallet, disconnectWallet, network } = useWeb3();

    if (!isConnected) {
        return (
            <div style={{
                background: 'white',
                borderRadius: '15px',
                padding: '40px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                marginBottom: '30px'
            }}>
                <h2 style={{ color: '#333', marginBottom: '20px' }}>🔗 Connectez votre Wallet</h2>
                <p style={{ color: '#666', marginBottom: '20px' }}>
                    Connectez-vous avec MetaMask pour interagir avec le contrat
                </p>
                <button 
                    onClick={connectWallet}
                    style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '15px 30px',
                        fontSize: '18px',
                        borderRadius: '50px',
                        cursor: 'pointer',
                        fontWeight: 'bold'
                    }}
                >
                    Connecter MetaMask
                </button>
            </div>
        );
    }

    return (
        <div style={{
            background: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '15px',
            padding: '20px',
            marginBottom: '30px',
            textAlign: 'center'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ textAlign: 'left' }}>
                    <p style={{ margin: 0, color: '#333', fontWeight: 'bold' }}>
                        👤 {account.slice(0, 6)}...{account.slice(-4)}
                    </p>
                    <p style={{ margin: '5px 0 0 0', color: network === 11155111 ? '#28a745' : '#dc3545', fontSize: '14px' }}>
                        📍 {network === 11155111 ? 'Réseau Sepolia' : 'Mauvais réseau'}
                    </p>
                </div>
                <button 
                    onClick={disconnectWallet}
                    style={{
                        background: '#dc3545',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '14px'
                    }}
                >
                    Déconnecter
                </button>
            </div>
        </div>
    );
};