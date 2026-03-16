"use client";
import { useAuth } from './context/AuthProvider';

export default function BoutonConnexion() {
  const { user, login, logout } = useAuth();

  if (user) {
    return (
      <button
        onClick={logout}
        style={{
          cursor: 'pointer',
          padding: '8px 12px',
          backgroundColor: '#e74c3c',
          color: '#fff',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        Se déconnecter
      </button>
    );
  }

  return (
    <button
      onClick={login}
      style={{
        cursor: 'pointer',
        padding: '8px 12px',
        backgroundColor: '#3498db',
        color: '#fff',
        border: 'none',
        borderRadius: '4px'
      }}
    >
      Se connecter
    </button>
  );
}