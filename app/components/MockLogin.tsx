'use client';

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { brokers } from '../data/mockData';

export default function MockLogin() {
  const { login } = useAuth();
  const sophie = brokers.find((b) => b.id === 'b1');

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="sidebar-logo login-logo">
          <div className="logo-mark">
            <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="8" fill="url(#logo-grad-login)" />
              <text x="14" y="19" textAnchor="middle" fill="white" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">B</text>
              <defs>
                <linearGradient id="logo-grad-login" x1="0" y1="0" x2="28" y2="28">
                  <stop stopColor="#6366F1" />
                  <stop offset="1" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-title">BFS</span>
            <span className="logo-subtitle">CRM</span>
          </div>
        </div>

        <h2 className="login-title">Select Demo View</h2>
        <p className="login-subtitle">Choose your role to see the tailored experience.</p>

        <div className="login-options">
          <button
            className="login-btn admin-btn"
            onClick={() => login({ id: 'admin', name: 'Malek Ben Amor', role: 'admin', avatar: 'MA' })}
          >
            <div className="login-btn-avatar">MA</div>
            <div className="login-btn-info">
              <span className="login-btn-name">Login as Admin</span>
              <span className="login-btn-role">Global view & settings</span>
            </div>
          </button>

          <button
            className="login-btn broker-btn"
            onClick={() => {
              if (sophie) {
                login({ id: sophie.id, name: sophie.name, role: 'broker', avatar: sophie.avatar });
              }
            }}
          >
            <div className="login-btn-avatar">
              <img src={sophie?.avatar} alt="Sophie" className="broker-avatar-img" />
            </div>
            <div className="login-btn-info">
              <span className="login-btn-name">Login as Broker</span>
              <span className="login-btn-role">Sophie Laurent (Assigned leads)</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
