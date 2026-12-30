import React, { useState, useRef, useEffect } from 'react';
import { Icon } from '../Icon';
import { AuthUser } from '../../types/dental.types';
import './UserProfileModal.css';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthUser | null;
  onUpdateUser: (updatedUser: AuthUser) => void;
  onShowToast?: (msg: string) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateUser,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'datos' | 'seguridad' | 'preferencias'>('datos');

  // Datos Personales y Profesionales
  const [nombre, setNombre] = useState(currentUser?.nombre || '');
  const [correo, setCorreo] = useState(currentUser?.correo || '');
  const [telefono, setTelefono] = useState(currentUser?.telefono || '');
  const [dni, setDni] = useState(currentUser?.dni || '');
  const [cop, setCop] = useState(currentUser?.cop || '');
  const [especialidad, setEspecialidad] = useState(currentUser?.especialidad || 'Odontología General');
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(currentUser?.avatarUrl);

  // Seguridad / Contraseña
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Preferencias
  const [colorAgenda, setColorAgenda] = useState(currentUser?.colorAgenda || '#0d9488');
  const [firmaUrl, setFirmaUrl] = useState<string | undefined>(currentUser?.firmaUrl);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const firmaInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (currentUser) {
      setNombre(currentUser.nombre || '');
      setCorreo(currentUser.correo || '');
      setTelefono(currentUser.telefono || '');
      setDni(currentUser.dni || '');
      setCop(currentUser.cop || '');
      setEspecialidad(currentUser.especialidad || 'Odontología General');
      setAvatarUrl(currentUser.avatarUrl);
      setColorAgenda(currentUser.colorAgenda || '#0d9488');
      setFirmaUrl(currentUser.firmaUrl);
    }
  }, [currentUser, isOpen]);

  if (!isOpen || !currentUser) return null;

  const handleAvatarFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert('La foto no debe superar los 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setAvatarUrl(reader.result as string);
      onShowToast?.('Foto de perfil cargada. Haz clic en Guardar para confirmar.');
    };
    reader.readAsDataURL(file);
  };

  const handleFirmaFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      alert('La imagen de la firma no debe superar los 3 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFirmaUrl(reader.result as string);
      onShowToast?.('Firma digital cargada. Haz clic en Guardar para confirmar.');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword || confirmPassword) {
      if (newPassword.length < 6) {
        alert('La nueva contraseña debe tener al menos 6 caracteres.');
        return;
      }
      if (newPassword !== confirmPassword) {
        alert('Las contraseñas no coinciden. Por favor verifica.');
        return;
      }
    }

    // Calcular iniciales si cambió el nombre
    const words = nombre.trim().split(' ').filter(Boolean);
    const initials = words.length >= 2
      ? (words[0][0] + words[1][0]).toUpperCase()
      : (nombre.slice(0, 2)).toUpperCase() || 'US';

    const updated: AuthUser = {
      ...currentUser,
      nombre,
      correo,
      telefono,
      dni,
      cop,
      especialidad,
      avatarInitials: initials,
      avatarUrl,
      colorAgenda,
      firmaUrl,
    };

    onUpdateUser(updated);
    onShowToast?.('Perfil y credenciales actualizadas con éxito.');
    onClose();
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 1200 }}>
      <div className="user-profile-modal">
        {/* Cabecera del Modal */}
        <div className="modal-head" style={{ padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(13, 148, 136, 0.12)',
                color: 'var(--brand)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="user" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
                Mi Perfil de Usuario
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                {currentUser.rol} · {currentUser.sedeNombre}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar modal de perfil"
          >
            <Icon name="x" size="sm" />
          </button>
        </div>

        {/* Pestañas de Navegación del Perfil */}
        <div className="profile-tabs-nav">
          <button
            type="button"
            className={`profile-tab-btn ${activeTab === 'datos' ? 'active' : ''}`}
            onClick={() => setActiveTab('datos')}
          >
            <Icon name="user" size="sm" />
            <span>Datos Personales &amp; COP</span>
          </button>
          <button
            type="button"
            className={`profile-tab-btn ${activeTab === 'seguridad' ? 'active' : ''}`}
            onClick={() => setActiveTab('seguridad')}
          >
            <Icon name="lock" size="sm" />
            <span>Seguridad &amp; Contraseña</span>
          </button>
          <button
            type="button"
            className={`profile-tab-btn ${activeTab === 'preferencias' ? 'active' : ''}`}
            onClick={() => setActiveTab('preferencias')}
          >
            <Icon name="file" size="sm" />
            <span>Firma Digital &amp; Sello</span>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ padding: '20px', maxHeight: '68vh', overflowY: 'auto' }}>
            {/* PESTAÑA 1: DATOS PERSONALES */}
            {activeTab === 'datos' && (
              <>
                <div className="profile-photo-card">
                  <div className="profile-avatar-large">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt={nombre} />
                    ) : (
                      <span>{currentUser.avatarInitials}</span>
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{ margin: '0 0 4px', fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>
                      Foto de Perfil del Usuario
                    </h4>
                    <p style={{ margin: '0 0 10px', fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      Se mostrará en la barra superior, en el menú lateral y en las evoluciones clínicas que registres.
                    </p>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleAvatarFile}
                    />
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Icon name="camera" size="xs" />
                        <span>Subir Foto</span>
                      </button>
                      {avatarUrl && (
                        <button
                          type="button"
                          className="btn btn-sm"
                          style={{ color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}
                          onClick={() => setAvatarUrl(undefined)}
                        >
                          <Icon name="trash" size="xs" />
                          <span>Quitar</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px' }}>
                  <div className="field">
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                      Nombre Completo:
                    </label>
                    <input
                      className="input"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      required
                      placeholder="Ej. Dr. Fernando Silva Castro"
                    />
                  </div>

                  <div className="field">
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                      Correo Electrónico:
                    </label>
                    <input
                      className="input"
                      type="email"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      required
                      placeholder="ejemplo@dentalfc.pe"
                    />
                  </div>

                  <div className="field">
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                      Teléfono / WhatsApp:
                    </label>
                    <input
                      className="input"
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                      placeholder="Ej. 998 765 432"
                    />
                  </div>

                  <div className="field">
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                      DNI / Documento de Identidad:
                    </label>
                    <input
                      className="input"
                      value={dni}
                      onChange={(e) => setDni(e.target.value)}
                      placeholder="Ej. 10748291"
                    />
                  </div>

                  <div className="field">
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                      N° Colegiatura Odontológica (COP):
                    </label>
                    <input
                      className="input"
                      value={cop}
                      onChange={(e) => setCop(e.target.value)}
                      placeholder="Ej. COP 24510"
                    />
                  </div>

                  <div className="field">
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                      Especialidad Principal:
                    </label>
                    <input
                      className="input"
                      value={especialidad}
                      onChange={(e) => setEspecialidad(e.target.value)}
                      placeholder="Ej. Rehabilitación Oral e Implantología"
                    />
                  </div>

                  <div className="field">
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                      Rol en el Sistema:
                    </label>
                    <input
                      className="input"
                      value={currentUser.rol}
                      disabled
                      style={{ background: 'var(--surface-2)', opacity: 0.8, cursor: 'not-allowed' }}
                    />
                  </div>

                  <div className="field">
                    <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                      Sede Principal:
                    </label>
                    <input
                      className="input"
                      value={currentUser.sedeNombre}
                      disabled
                      style={{ background: 'var(--surface-2)', opacity: 0.8, cursor: 'not-allowed' }}
                    />
                  </div>
                </div>
              </>
            )}

            {/* PESTAÑA 2: SEGURIDAD & CONTRASEÑA */}
            {activeTab === 'seguridad' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div
                  style={{
                    background: 'rgba(59, 130, 246, 0.08)',
                    border: '1px solid rgba(59, 130, 246, 0.25)',
                    padding: '12px 14px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: 'var(--text-soft)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <Icon name="shield" size="sm" style={{ color: 'var(--primary)' }} />
                  <span>
                    Para garantizar la confidencialidad de las historias clínicas odontológicas, utiliza una contraseña de al menos 6 caracteres.
                  </span>
                </div>

                <div className="field">
                  <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                    Contraseña Actual:
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="input"
                    placeholder="Ingresa tu contraseña actual"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                    Nueva Contraseña:
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="input"
                    placeholder="Mínimo 6 caracteres"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)' }}>
                    Confirmar Nueva Contraseña:
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="input"
                    placeholder="Repite la nueva contraseña"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', cursor: 'pointer', color: 'var(--text-muted)' }}>
                  <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={(e) => setShowPassword(e.target.checked)}
                  />
                  <span>Mostrar contraseñas</span>
                </label>
              </div>
            )}

            {/* PESTAÑA 3: FIRMA DIGITAL */}
            {activeTab === 'preferencias' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text)', display: 'block', marginBottom: '4px' }}>
                    Firma Digitalizada &amp; Sello Médico Oficial:
                  </label>
                  <p style={{ margin: '0 0 10px', fontSize: '11.5px', color: 'var(--text-muted)' }}>
                    Se estampará automáticamente al pie de las recetas odontológicas y recetas médicas emitidas a tus pacientes.
                  </p>

                  <input
                    type="file"
                    ref={firmaInputRef}
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFirmaFile}
                  />

                  <div
                    style={{
                      border: '2px dashed var(--border)',
                      borderRadius: '10px',
                      padding: '16px',
                      textAlign: 'center',
                      background: 'var(--surface-2)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    {firmaUrl ? (
                      <div style={{ position: 'relative', display: 'inline-block' }}>
                        <img
                          src={firmaUrl}
                          alt="Firma del doctor"
                          style={{ maxHeight: '90px', maxWidth: '240px', objectFit: 'contain' }}
                        />
                        <button
                          type="button"
                          className="btn btn-sm"
                          style={{ marginTop: '8px', color: 'var(--danger)' }}
                          onClick={() => setFirmaUrl(undefined)}
                        >
                          <Icon name="trash" size="xs" />
                          <span>Remover Firma</span>
                        </button>
                      </div>
                    ) : (
                      <>
                        <Icon name="upload" size="md" style={{ color: 'var(--text-muted)' }} />
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                          Sube una imagen de tu firma o sello en formato PNG con fondo transparente
                        </span>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => firmaInputRef.current?.click()}
                        >
                          <Icon name="upload" size="xs" />
                          <span>Seleccionar Archivo de Firma</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Pie del Modal */}
          <div className="modal-foot" style={{ padding: '14px 20px', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="save" size="sm" />
              <span>Guardar Cambios</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

