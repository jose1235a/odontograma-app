import React, { useState } from 'react';
import { Icon } from '../../shared/components/Icon';
import { AuthUser } from '../../shared/types/dental.types';
import { MOCK_AUTH_USERS } from '../../shared/data/mockData';
import { useTenant } from '../../shared/context/TenantContext';
import './LoginScreenLeft.css';
import './LoginScreenRight.css';

interface LoginScreenProps {
  onLoginSuccess: (user: AuthUser, tenantId: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const { tenants } = useTenant();
  const [email, setEmail] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Detección en vivo de qué tenant es según el correo
  const detectedTenant = React.useMemo(() => {
    const q = email.toLowerCase().trim();
    if (!q) return null;
    const mock = MOCK_AUTH_USERS[q];
    if (mock) {
      return tenants.find((t) => t.id === mock.user.tenantId) || tenants[0];
    }
    if (q.includes('mira') || q.includes('chavez')) return tenants.find((t) => t.id === 'TENANT-002');
    if (q.includes('isidro') || q.includes('cano')) return tenants.find((t) => t.id === 'TENANT-003');
    if (q.includes('olivos') || q.includes('becerra')) return tenants.find((t) => t.id === 'TENANT-004');
    if (q.includes('mendez') || q.includes('consultorio')) return tenants.find((t) => t.id === 'TENANT-005');
    return tenants[0];
  }, [email, tenants]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const cleanEmail = email.toLowerCase().trim();
    const cleanPass = password.trim();

    setTimeout(() => {
      // 1. Verificación de credenciales en catálogo mock o dinámico
      const found = MOCK_AUTH_USERS[cleanEmail];
      if (found) {
        if (cleanPass && cleanPass !== found.pass) {
          setErrorMsg('Contraseña incorrecta. (Prueba la clave sugerida en las cuentas demo)');
          setLoading(false);
          return;
        }
        onLoginSuccess(found.user, found.user.tenantId);
        setLoading(false);
        return;
      }

      // Si es un usuario nuevo registrado en vivo
      const targetTenant = detectedTenant || tenants[0];
      const dynamicUser: AuthUser = {
        id: `U-${Date.now().toString().slice(-4)}`,
        nombre: cleanEmail.split('@')[0].toUpperCase(),
        correo: cleanEmail,
        rol: 'Odontólogo Especialista',
        tenantId: targetTenant.id,
        sedeNombre: targetTenant.nombre,
        avatarInitials: cleanEmail.slice(0, 2).toUpperCase(),
        puedeCambiarTenant: false,
      };

      onLoginSuccess(dynamicUser, targetTenant.id);
      setLoading(false);
    }, 350);
  };

  const handleQuickFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMsg('');
  };

  return (
    <div className="login-screen-wrap">
      {/* LADO IZQUIERDO: SHOWCASE DENTAL (COLOR AZUL CLÍNICO PROFUNDO) */}
      <div className="login-split-left">
        <div className="login-left-content">
          <div className="showcase-header">
            <div className="showcase-badge">
              <span className="showcase-pulse-dot" />
              <span>Dental ArkFlow • Software Clínico</span>
            </div>

            <h1 className="showcase-title">
              Sonrisas Sanas, <span>Gestión Perfecta</span>
            </h1>

            <p className="showcase-subtitle">
              Historias clínicas electrónicas, odontograma interactivo FDI y control integral para clínicas dentales y odontólogos independientes.
            </p>
          </div>

          {/* Escenario Animado del Diente Cepillándose con Tarjetas Satélites */}
          <div className="dental-brush-stage">
            {/* Destellos de limpieza reluciente */}
            <span className="clean-sparkle s-1">✦</span>
            <span className="clean-sparkle s-2">✦</span>
            <span className="clean-sparkle s-3">✦</span>
            <span className="clean-sparkle s-4">✦</span>

            {/* Tarjeta flotante satélite izquierda */}
            <div className="brush-satellite-card sat-left">
              <div className="satellite-icon primary">
                <Icon name="shield" size="sm" />
              </div>
              <div className="satellite-info">
                <b>Seguridad Médica</b>
                <span>Historias Clínicas Cifradas</span>
              </div>
            </div>

            {/* Tarjeta flotante satélite derecha */}
            <div className="brush-satellite-card sat-right">
              <div className="satellite-icon ok">
                <Icon name="check" size="sm" />
              </div>
              <div className="satellite-info">
                <b>Odontograma FDI</b>
                <span>32 Piezas + Deciduas</span>
              </div>
            </div>

            <svg viewBox="0 0 260 230" className="dental-brush-svg" aria-label="Diente cepillándose">
              <defs>
                {/* Gradiente del esmalte del diente */}
                <linearGradient id="toothBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="60%" stopColor="#f0f9ff" />
                  <stop offset="100%" stopColor="#e0f2fe" />
                </linearGradient>

                {/* Sombra de volumen del diente */}
                <linearGradient id="toothShadowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="100%" stopColor="rgba(14, 165, 233, 0.14)" />
                </linearGradient>

                {/* Gradiente del mango del cepillo */}
                <linearGradient id="brushHandleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#0d9488" />
                </linearGradient>

                {/* Gradiente de la pasta dental fresca */}
                <linearGradient id="pasteGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#a5f3fc" />
                </linearGradient>

                {/* Gradiente de las burbujas de espuma */}
                <radialGradient id="bubbleGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="rgba(255, 255, 255, 0.95)" />
                  <stop offset="60%" stopColor="rgba(186, 230, 253, 0.65)" />
                  <stop offset="100%" stopColor="rgba(56, 189, 248, 0.35)" />
                </radialGradient>
              </defs>

              {/* Sombra base del diente en el piso */}
              <ellipse cx="130" cy="216" rx="60" ry="8" fill="rgba(0, 0, 0, 0.25)" />

              {/* CUERPO DEL DIENTE FELIZ */}
              <g className="happy-tooth-group">
                {/* Silueta anatómica del molar */}
                <path
                  d="M 90 60
                     C 105 50, 120 54, 130 62
                     C 140 54, 155 50, 170 60
                     C 192 72, 202 96, 196 128
                     C 190 152, 178 182, 164 206
                     C 158 215, 149 212, 146 195
                     C 142 165, 136 165, 132 195
                     C 130 212, 122 215, 116 206
                     C 102 182, 90 152, 84 128
                     C 78 96, 86 72, 90 60 Z"
                  fill="url(#toothBodyGrad)"
                  stroke="#38bdf8"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />

                {/* Sombra oclusal de volumen */}
                <path
                  d="M 90 60
                     C 105 50, 120 54, 130 62
                     C 140 54, 155 50, 170 60
                     C 192 72, 202 96, 196 128
                     C 190 152, 178 182, 164 206
                     C 158 215, 149 212, 146 195
                     C 142 165, 136 165, 132 195
                     C 130 212, 122 215, 116 206
                     C 102 182, 90 152, 84 128
                     C 78 96, 86 72, 90 60 Z"
                  fill="url(#toothShadowGrad)"
                />

                {/* Brillo de esmalte pulido en el costado */}
                <path
                  d="M 98 75 C 92 105, 96 135, 102 155"
                  stroke="rgba(255, 255, 255, 0.9)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Ojos alegres */}
                <path
                  d="M 108 116 Q 115 107 122 116"
                  stroke="#0f172a"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 138 116 Q 145 107 152 116"
                  stroke="#0f172a"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Mejillas sonrosadas */}
                <ellipse cx="103" cy="125" rx="6.5" ry="3.5" fill="#f43f5e" opacity="0.45" />
                <ellipse cx="157" cy="125" rx="6.5" ry="3.5" fill="#f43f5e" opacity="0.45" />

                {/* Sonrisa brillante */}
                <path
                  d="M 124 126 Q 130 135 136 126"
                  stroke="#0f172a"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              {/* CEPILLO DENTAL ANIMADO (Cepillando de lado a lado sobre la corona) */}
              <g className="brushing-tool-anim">
                {/* Mango ergonómico */}
                <path
                  d="M 215 14 L 142 42 C 138 43, 136 46, 137 50 L 139 56 C 140 59, 144 61, 147 60 L 220 32 C 227 29, 230 20, 225 15 C 223 13, 219 12, 215 14 Z"
                  fill="url(#brushHandleGrad)"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                />

                {/* Cabezal de soporte de cerdas */}
                <path
                  d="M 137 47 C 124 52, 108 58, 96 63 C 92 65, 92 70, 96 72 C 108 74, 124 70, 137 65 Z"
                  fill="#ffffff"
                  stroke="rgba(255,255,255,0.6)"
                  strokeWidth="1.5"
                />

                {/* Cerdas flexibles */}
                <line x1="102" y1="63" x2="100" y2="72" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="110" y1="60" x2="108" y2="69" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="118" y1="57" x2="116" y2="66" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="126" y1="54" x2="124" y2="63" stroke="#0284c7" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="134" y1="51" x2="132" y2="60" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />

                {/* Espuma de pasta dental sobre las cerdas */}
                <path
                  d="M 94 62 Q 112 46 130 52 Q 136 54 138 48 Q 140 42 131 44 Q 112 40 94 62 Z"
                  fill="url(#pasteGrad)"
                />
              </g>

              {/* BURBUJAS Y ESPUMA ANIMADA FLOTANTE */}
              <g className="brushing-foam-anim">
                <circle cx="94" cy="52" r="7.5" className="foam-b b-1" fill="url(#bubbleGrad)" stroke="rgba(255,255,255,0.9)" strokeWidth="1" />
                <circle cx="112" cy="44" r="9" className="foam-b b-2" fill="url(#bubbleGrad)" stroke="rgba(255,255,255,0.9)" strokeWidth="1" />
                <circle cx="132" cy="42" r="6.5" className="foam-b b-3" fill="url(#bubbleGrad)" stroke="rgba(255,255,255,0.9)" strokeWidth="1" />
                <circle cx="80" cy="62" r="8.5" className="foam-b b-4" fill="url(#bubbleGrad)" stroke="rgba(255,255,255,0.9)" strokeWidth="1" />
                <circle cx="144" cy="50" r="5.5" className="foam-b b-5" fill="url(#bubbleGrad)" stroke="rgba(255,255,255,0.9)" strokeWidth="1" />
                <circle cx="104" cy="34" r="7" className="foam-b b-6" fill="url(#bubbleGrad)" stroke="rgba(255,255,255,0.9)" strokeWidth="1" />
                <circle cx="124" cy="32" r="6" className="foam-b b-7" fill="url(#bubbleGrad)" stroke="rgba(255,255,255,0.9)" strokeWidth="1" />
              </g>
            </svg>
          </div>

          <div className="brush-showcase-pills">
            <span className="brush-pill">
              <Icon name="check" size="sm" />
              <span>Odontología de Precisión</span>
            </span>
            <span className="brush-pill">
              <Icon name="layers" size="sm" />
              <span>Multi-Sede Aislada</span>
            </span>
            <span className="brush-pill">
              <Icon name="building" size="sm" />
              <span>Normativa MINSA</span>
            </span>
          </div>
        </div>
      </div>

      {/* LADO DERECHO: FORMULARIO DE ACCESO PROFESIONAL */}
      <div className="login-split-right">
        <div className="login-card">
          <div className="login-header">
            <div className="login-logo-circle">
              <Icon name="tooth" size="lg" />
            </div>
            <h2 className="login-title">
              Dental <span>ArkFlow</span>
            </h2>
            <p className="login-sub">
              Suite Odontológica SaaS • Clínicas y Consultorios Independientes
            </p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {errorMsg && (
              <div className="login-error-msg">
                <Icon name="alert" size="sm" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="login-field">
              <label htmlFor="login-email">Usuario o Correo Electrónico</label>
              <div className="login-input-wrap">
                <span className="input-icon">
                  <Icon name="mail" size="sm" />
                </span>
                <input
                  id="login-email"
                  type="text"
                  className="login-input"
                  placeholder="ej: admin o usuario@dentalfc.pe"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                />
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="login-password">
                <span>Contraseña</span>
                <span
                  style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: 500, cursor: 'pointer' }}
                  onClick={() => alert('Para restablecer contraseña contacta al Super Administrador de tu clínica.')}
                >
                  ¿Olvidaste tu clave?
                </span>
              </label>
              <div className="login-input-wrap">
                <span className="input-icon">
                  <Icon name="lock" size="sm" />
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="login-input"
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="login-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Ocultar' : 'Mostrar'}
                >
                  <Icon name="eye" size="sm" />
                </button>
              </div>
            </div>

            <button type="submit" className="login-submit-btn" disabled={loading}>
              <Icon name="shield" size="sm" />
              <span>{loading ? 'Verificando Credenciales...' : 'Iniciar Sesión'}</span>
            </button>

            <p className="login-legal-notice">
              Acceso autorizado para odontólogos independientes y personal de clínicas dentales.
            </p>
          </form>

          {/* Cuentas de Demostración Rápida Estilo Chips */}
          <div className="login-demo-section">
            <div className="login-demo-title">
              <Icon name="users" size="xs" />
              <span>Acceso Rápido por Perfil (Demo)</span>
            </div>
            <div className="login-demo-chips">
              <button
                type="button"
                className={`demo-chip ${email === 'admin' ? 'active' : ''}`}
                onClick={() => handleQuickFill('admin', 'admin123')}
                title="Super Administrador Global"
              >
                <b>Admin</b>
                <span>admin / admin123</span>
              </button>

              <button
                type="button"
                className={`demo-chip ${email === 'fsilva@dentalfc.pe' ? 'active' : ''}`}
                onClick={() => handleQuickFill('fsilva@dentalfc.pe', 'surco123')}
                title="Dr. Fernando Silva (Sede Surco)"
              >
                <b>Dr. Silva</b>
                <span>Dir. Médico • Surco</span>
              </button>

              <button
                type="button"
                className={`demo-chip ${email === 'miraflores@dentalfc.pe' ? 'active' : ''}`}
                onClick={() => handleQuickFill('miraflores@dentalfc.pe', 'mira123')}
                title="Dra. Diana Chávez (Sede Miraflores)"
              >
                <b>Dra. Chávez</b>
                <span>Dir. Sede • Miraflores</span>
              </button>

              <button
                type="button"
                className={`demo-chip ${email === 'sanisidro@dentalfc.pe' ? 'active' : ''}`}
                onClick={() => handleQuickFill('sanisidro@dentalfc.pe', 'isidro123')}
                title="Dr. Sebastián Cano (Sede San Isidro)"
              >
                <b>Dr. Cano</b>
                <span>Especialista • San Isidro</span>
              </button>
            </div>
          </div>

          {/* Pie Corporativo Homologado */}
          <div className="login-footer-legal">
            <span className="login-copyright">
              Dental ArkFlow SaaS © {new Date().getFullYear()} • Plataforma Odontológica Multi-Sede Homologada
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

