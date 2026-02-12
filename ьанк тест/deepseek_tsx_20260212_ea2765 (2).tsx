'use client'

import { useState } from 'react'

export default function Home() {
  const [balance, setBalance] = useState(100)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  if (!isLoggedIn) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '20px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          maxWidth: '400px',
          width: '100%'
        }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '30px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            🏦 Kids Bank
          </h1>
          
          <input
            type="text"
            placeholder="Имя пользователя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              border: '2px solid #e0e0e0',
              borderRadius: '10px',
              fontSize: '16px'
            }}
          />
          
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '20px',
              border: '2px solid #e0e0e0',
              borderRadius: '10px',
              fontSize: '16px'
            }}
          />
          
          <button
            onClick={() => {
              if (username === 'алиса' && password === '123') {
                setIsLoggedIn(true)
              } else {
                alert('Неверный логин или пароль!')
              }
            }}
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            🚀 Войти
          </button>
          
          <div style={{
            marginTop: '30px',
            padding: '20px',
            background: '#f5f5f5',
            borderRadius: '10px'
          }}>
            <p style={{ fontWeight: 'bold', marginBottom: '10px' }}>📋 Тестовые аккаунты:</p>
            <p>👧 алиса / 123</p>
            <p>👦 борис / 123</p>
            <p>🧒 вика / 123</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '600px',
        width: '100%',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>🪙</h1>
        <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '10px', color: '#333' }}>
          {balance} 🪙
        </h2>
        <button
          onClick={() => setBalance(balance + 1)}
          style={{
            background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            padding: '20px 40px',
            fontSize: '24px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '20px'
          }}
        >
          👆 КЛИКАЙ!
        </button>
        <button
          onClick={() => setIsLoggedIn(false)}
          style={{
            marginTop: '30px',
            padding: '10px 20px',
            background: '#f0f0f0',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer'
          }}
        >
          Выйти
        </button>
      </div>
    </div>
  )
}