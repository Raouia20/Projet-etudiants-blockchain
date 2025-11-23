import { useState, useEffect } from 'react'
import Web3 from 'web3'

// Adresse du contrat déployé sur Sepolia
const CONTRACT_ADDRESS = '0x7e420CF5b5DDEE549214c4Ef65805784C6FA2727'

// ABI du contrat
const CONTRACT_ABI = [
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
]

export default function Home() {
  const [web3, setWeb3] = useState(null)
  const [account, setAccount] = useState('')
  const [contract, setContract] = useState(null)
  const [etudiants, setEtudiants] = useState([])
  const [loading, setLoading] = useState(false)
  
  const [nom, setNom] = useState('')
  const [prenom, setPrenom] = useState('')
  const [dateNaissance, setDateNaissance] = useState('')
  const [moyenne, setMoyenne] = useState('')

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        console.log('Connecting to MetaMask...')
        const web3Instance = new Web3(window.ethereum)
        await window.ethereum.request({ method: 'eth_requestAccounts' })
        const accounts = await web3Instance.eth.getAccounts()
        console.log('Connected account:', accounts[0])
        setAccount(accounts[0])
        setWeb3(web3Instance)
        
        console.log('Creating contract instance...', CONTRACT_ADDRESS)
        const contractInstance = new web3Instance.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS)
        setContract(contractInstance)
        
        console.log('Loading students...')
        await chargerEtudiants(contractInstance)
      } catch (error) {
        console.error('Erreur connexion:', error)
        alert('Erreur de connexion: ' + error.message)
      }
    } else {
      alert('MetaMask non installé')
    }
  }

  const chargerEtudiants = async (contractInstance) => {
    try {
      console.log('Loading student count...')
      const nombre = await contractInstance.methods.getNombreEtudiants().call()
      console.log('Number of students:', nombre)
      
      const etudiantsArray = []
      for (let i = 0; i < nombre; i++) {
        console.log('Loading student', i)
        const etudiant = await contractInstance.methods.etudiants(i).call()
        etudiantsArray.push(etudiant)
      }
      setEtudiants(etudiantsArray)
      console.log('Students loaded:', etudiantsArray)
    } catch (error) {
      console.error('Erreur chargement étudiants:', error)
    }
  }

  const inscrireEtudiant = async (e) => {
    e.preventDefault()
    if (!contract || !account) {
      alert("Connectez d'abord votre wallet")
      return
    }

    setLoading(true)
    try {
      const dateTimestamp = Math.floor(new Date(dateNaissance).getTime() / 1000)
      
      if (!nom || !prenom || !dateNaissance || !moyenne) {
        alert('Remplissez tous les champs')
        return
      }

      console.log('Sending transaction...', { nom, prenom, dateTimestamp, moyenne })
      
      const transaction = await contract.methods.inscrireEtudiant(
        nom,
        prenom,
        dateTimestamp,
        parseInt(moyenne)
      ).send({ 
        from: account,
        gas: 300000
      })

      console.log('Transaction successful:', transaction)
      
      setNom('')
      setPrenom('')
      setDateNaissance('')
      setMoyenne('')
      
      await chargerEtudiants(contract)
      alert('✅ Étudiant inscrit avec succès!')
      
    } catch (error) {
      console.error('Erreur inscription:', error)
      alert('❌ Erreur: ' + (error.message || 'Transaction échouée'))
    }
    setLoading(false)
  }

  // Fonction pour formater la date
  const formatDate = (timestamp) => {
    return new Date(parseInt(timestamp) * 1000).toLocaleDateString('fr-FR')
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(30, 30, 30, 0.9)',
        backdropFilter: 'blur(10px)',
        padding: '30px 20px',
        color: '#d4af37',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
        borderBottom: '1px solid rgba(212, 175, 55, 0.3)'
      }}>
        <h1 style={{ 
          margin: 0, 
          fontSize: '2.8rem', 
          fontWeight: '700',
          background: 'linear-gradient(45deg, #d4af37, #ffd700)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          🎓 Gestion des Étudiants
        </h1>
        <p style={{ 
          margin: '10px 0 0 0', 
          fontSize: '1.1rem',
          opacity: 0.9,
          fontWeight: '300',
          color: '#b0b0b0'
        }}>
          Système décentralisé sur Blockchain Sepolia
        </p>
      </div>

      {/* Main Content */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '40px 20px' 
      }}>
        {/* Wallet Connection */}
        {!account ? (
          <div style={{
            background: 'rgba(40, 40, 40, 0.95)',
            borderRadius: '20px',
            padding: '50px',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(212, 175, 55, 0.3)'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #d4af37, #ffd700)',
              borderRadius: '50%',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem'
            }}>
              🔗
            </div>
            <h2 style={{ 
              color: '#d4af37', 
              marginBottom: '15px',
              fontSize: '1.8rem',
              fontWeight: '600'
            }}>
              Connectez votre Wallet
            </h2>
            <p style={{ 
              color: '#b0b0b0', 
              marginBottom: '30px',
              fontSize: '1.1rem',
              lineHeight: '1.6'
            }}>
              Connectez-vous avec MetaMask pour gérer les étudiants<br/>sur la blockchain Sepolia
            </p>
            <button 
              onClick={connectWallet}
              style={{
                background: 'linear-gradient(135deg, #d4af37 0%, #ffd700 100%)',
                color: '#000000',
                border: 'none',
                padding: '16px 40px',
                fontSize: '1.1rem',
                borderRadius: '50px',
                cursor: 'pointer',
                fontWeight: '600',
                boxShadow: '0 10px 20px rgba(212, 175, 55, 0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)'
                e.target.style.boxShadow = '0 15px 30px rgba(212, 175, 55, 0.4)'
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)'
                e.target.style.boxShadow = '0 10px 20px rgba(212, 175, 55, 0.3)'
              }}
            >
              🔗 Connecter MetaMask
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '30px' }}>
            {/* Connected Wallet Info */}
            <div style={{
              background: 'rgba(40, 40, 40, 0.95)',
              borderRadius: '15px',
              padding: '25px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(212, 175, 55, 0.3)'
            }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '15px'
              }}>
                <div>
                  <p style={{ 
                    margin: '0 0 5px 0', 
                    color: '#ffffff', 
                    fontWeight: '600',
                    fontSize: '1.1rem'
                  }}>
                    👤 {account.slice(0, 6)}...{account.slice(-4)}
                  </p>
                  <p style={{ 
                    margin: 0, 
                    color: '#d4af37', 
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    ✅ Connecté au réseau Sepolia
                  </p>
                </div>
                <div style={{
                  background: 'rgba(212, 175, 55, 0.1)',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  color: '#d4af37',
                  fontWeight: '500',
                  border: '1px solid rgba(212, 175, 55, 0.3)'
                }}>
                  📍 Contrat: {CONTRACT_ADDRESS.slice(0, 6)}...{CONTRACT_ADDRESS.slice(-4)}
                </div>
              </div>
            </div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: '1fr 1fr', 
              gap: '30px',
              alignItems: 'start'
            }}>
              {/* Formulaire d'inscription */}
              <div style={{
                background: 'rgba(40, 40, 40, 0.95)',
                borderRadius: '20px',
                padding: '35px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(212, 175, 55, 0.3)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '25px'
                }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: 'linear-gradient(135deg, #d4af37, #ffd700)',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    marginRight: '15px'
                  }}>
                    📝
                  </div>
                  <div>
                    <h2 style={{ 
                      color: '#d4af37', 
                      margin: 0,
                      fontSize: '1.5rem',
                      fontWeight: '600'
                    }}>
                      Inscrire un Étudiant
                    </h2>
                    <p style={{ 
                      color: '#b0b0b0', 
                      margin: '5px 0 0 0',
                      fontSize: '0.95rem'
                    }}>
                      Ajouter un nouvel étudiant à la blockchain
                    </p>
                  </div>
                </div>
                
                <form onSubmit={inscrireEtudiant}>
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#d4af37',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}>
                      Nom
                    </label>
                    <input 
                      type="text" 
                      placeholder="Entrez le nom" 
                      value={nom} 
                      onChange={(e) => setNom(e.target.value)} 
                      required 
                      style={{
                        width: '100%',
                        padding: '14px',
                        border: '2px solid rgba(212, 175, 55, 0.3)',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        background: 'rgba(30, 30, 30, 0.8)',
                        color: '#ffffff'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#d4af37'
                        e.target.style.background = 'rgba(40, 40, 40, 0.9)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)'
                        e.target.style.background = 'rgba(30, 30, 30, 0.8)'
                      }}
                    />
                  </div>
                  
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#d4af37',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}>
                      Prénom
                    </label>
                    <input 
                      type="text" 
                      placeholder="Entrez le prénom" 
                      value={prenom} 
                      onChange={(e) => setPrenom(e.target.value)} 
                      required 
                      style={{
                        width: '100%',
                        padding: '14px',
                        border: '2px solid rgba(212, 175, 55, 0.3)',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        background: 'rgba(30, 30, 30, 0.8)',
                        color: '#ffffff'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#d4af37'
                        e.target.style.background = 'rgba(40, 40, 40, 0.9)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)'
                        e.target.style.background = 'rgba(30, 30, 30, 0.8)'
                      }}
                    />
                  </div>
                  
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#d4af37',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}>
                      Date de naissance
                    </label>
                    <input 
                      type="date" 
                      value={dateNaissance} 
                      onChange={(e) => setDateNaissance(e.target.value)} 
                      required 
                      style={{
                        width: '100%',
                        padding: '14px',
                        border: '2px solid rgba(212, 175, 55, 0.3)',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        background: 'rgba(30, 30, 30, 0.8)',
                        color: '#ffffff'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#d4af37'
                        e.target.style.background = 'rgba(40, 40, 40, 0.9)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)'
                        e.target.style.background = 'rgba(30, 30, 30, 0.8)'
                      }}
                    />
                  </div>
                  
                  <div style={{ marginBottom: '30px' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '8px',
                      color: '#d4af37',
                      fontWeight: '600',
                      fontSize: '0.9rem'
                    }}>
                      Moyenne en Informatique
                    </label>
                    <input 
                      type="number" 
                      placeholder="0-20" 
                      min="0" 
                      max="20" 
                      step="0.1"
                      value={moyenne} 
                      onChange={(e) => setMoyenne(e.target.value)} 
                      required 
                      style={{
                        width: '100%',
                        padding: '14px',
                        border: '2px solid rgba(212, 175, 55, 0.3)',
                        borderRadius: '12px',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease',
                        background: 'rgba(30, 30, 30, 0.8)',
                        color: '#ffffff'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#d4af37'
                        e.target.style.background = 'rgba(40, 40, 40, 0.9)'
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)'
                        e.target.style.background = 'rgba(30, 30, 30, 0.8)'
                      }}
                    />
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={loading}
                    style={{
                      width: '100%',
                      background: loading ? 'rgba(80, 80, 80, 0.8)' : 'linear-gradient(135deg, #d4af37 0%, #ffd700 100%)',
                      color: loading ? '#b0b0b0' : '#000000',
                      border: 'none',
                      padding: '16px',
                      fontSize: '1.1rem',
                      borderRadius: '12px',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      fontWeight: '600',
                      boxShadow: loading ? 'none' : '0 10px 20px rgba(212, 175, 55, 0.3)',
                      transition: 'all 0.3s ease',
                      opacity: loading ? 0.7 : 1
                    }}
                    onMouseOver={(e) => {
                      if (!loading) {
                        e.target.style.transform = 'translateY(-2px)'
                        e.target.style.boxShadow = '0 15px 30px rgba(212, 175, 55, 0.4)'
                      }
                    }}
                    onMouseOut={(e) => {
                      if (!loading) {
                        e.target.style.transform = 'translateY(0)'
                        e.target.style.boxShadow = '0 10px 20px rgba(212, 175, 55, 0.3)'
                      }
                    }}
                  >
                    {loading ? (
                      <>
                        ⏳ Transaction en cours...
                      </>
                    ) : (
                      <>
                        🚀 Inscrire sur la Blockchain
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Liste des étudiants */}
              <div style={{
                background: 'rgba(40, 40, 40, 0.95)',
                borderRadius: '20px',
                padding: '35px',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.3)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                maxHeight: '600px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  marginBottom: '25px',
                  flexShrink: 0
                }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      background: 'linear-gradient(135deg, #d4af37, #ffd700)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      marginRight: '15px'
                    }}>
                      👥
                    </div>
                    <div>
                      <h2 style={{ 
                        color: '#d4af37', 
                        margin: 0,
                        fontSize: '1.5rem',
                        fontWeight: '600'
                      }}>
                        Étudiants Inscrits
                      </h2>
                      <p style={{ 
                        color: '#b0b0b0', 
                        margin: '5px 0 0 0',
                        fontSize: '0.95rem'
                      }}>
                        Liste des étudiants sur la blockchain
                      </p>
                    </div>
                  </div>
                  <div style={{
                    background: 'linear-gradient(135deg, #d4af37, #ffd700)',
                    color: '#000000',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    boxShadow: '0 4px 12px rgba(212, 175, 55, 0.3)'
                  }}>
                    {etudiants.length} étudiant(s)
                  </div>
                </div>
                
                {etudiants.length === 0 ? (
                  <div style={{ 
                    textAlign: 'center', 
                    color: '#808080', 
                    fontStyle: 'italic',
                    flexGrow: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    padding: '40px 20px'
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📚</div>
                    <p style={{ fontSize: '1.1rem', margin: 0, color: '#b0b0b0' }}>
                      Aucun étudiant inscrit pour le moment.
                    </p>
                    <p style={{ fontSize: '0.9rem', margin: '5px 0 0 0', color: '#808080' }}>
                      Inscrivez le premier étudiant !
                    </p>
                  </div>
                ) : (
                  <div style={{ 
                    overflowY: 'auto',
                    flexGrow: 1,
                    paddingRight: '10px'
                  }}>
                    {etudiants.map((etudiant, index) => (
                      <div key={index} style={{
                        border: '1px solid rgba(212, 175, 55, 0.3)',
                        borderRadius: '12px',
                        padding: '20px',
                        marginBottom: '15px',
                        background: 'rgba(30, 30, 30, 0.8)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)'
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(212, 175, 55, 0.2)'
                        e.currentTarget.style.background = 'rgba(40, 40, 40, 0.9)'
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)'
                        e.currentTarget.style.boxShadow = 'none'
                        e.currentTarget.style.background = 'rgba(30, 30, 30, 0.8)'
                      }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div style={{ flex: 1 }}>
                            <h3 style={{ 
                              margin: '0 0 8px 0', 
                              color: '#ffffff',
                              fontSize: '1.2rem',
                              fontWeight: '600'
                            }}>
                              {etudiant.prenom} {etudiant.nom}
                            </h3>
                            <div style={{ 
                              display: 'flex', 
                              alignItems: 'center',
                              gap: '15px',
                              flexWrap: 'wrap'
                            }}>
                              <span style={{ 
                                color: '#b0b0b0', 
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px'
                              }}>
                                🎂 {formatDate(etudiant.dateNaissance)}
                              </span>
                              <span style={{ 
                                color: '#b0b0b0', 
                                fontSize: '0.9rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px'
                              }}>
                                📊 Moyenne: {etudiant.moyenneInformatique}/20
                              </span>
                            </div>
                          </div>
                          <div style={{
                            background: etudiant.moyenneInformatique >= 10 ? 
                              'linear-gradient(135deg, #d4af37, #ffd700)' : 
                              'linear-gradient(135deg, #8b0000, #a52a2a)',
                            color: etudiant.moyenneInformatique >= 10 ? '#000000' : '#ffffff',
                            padding: '6px 12px',
                            borderRadius: '15px',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            minWidth: '60px',
                            textAlign: 'center',
                            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
                          }}>
                            {etudiant.moyenneInformatique >= 10 ? '✅ Réussi' : '❌ Échec'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        background: 'rgba(30, 30, 30, 0.9)',
        backdropFilter: 'blur(10px)',
        padding: '20px',
        color: '#d4af37',
        textAlign: 'center',
        marginTop: '50px',
        borderTop: '1px solid rgba(212, 175, 55, 0.3)'
      }}>
        <p style={{ margin: 0, opacity: 0.8, fontSize: '0.9rem' }}>
          Système de gestion des étudiants décentralisé - Déployé sur Sepolia
        </p>
      </div>
    </div>
  )
}
