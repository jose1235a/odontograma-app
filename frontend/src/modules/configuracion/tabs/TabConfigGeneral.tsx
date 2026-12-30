import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Tenant } from '../../../shared/types/dental.types';
import { ConfigFormData } from '../types/configuracion.types';

interface TabConfigGeneralProps {
  formData: ConfigFormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
  onLogoChange?: (url: string) => void;
  onSetVistaPredeterminada: (vista: 'cards' | 'tablas') => void;
  activeTenant: Tenant;
}

export const TabConfigGeneral: React.FC<TabConfigGeneralProps> = ({
  formData,
  onChange,
  onLogoChange,
  onSetVistaPredeterminada,
  activeTenant,
}) => {
  const isIndep = formData.modalidad === 'independiente';
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('La imagen seleccionada supera el límite máximo de 2MB. Por favor seleccione un archivo más liviano.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLogoChange?.(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    onLogoChange?.('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="grid g2">
      <div className="config-section-card">
        <div className="config-section-title">
          <Icon name="building" style={{ color: 'var(--primary-2)' }} />
          <span>Identidad de la Clínica o Consultorio</span>
        </div>
        <p className="config-section-sub">
          Estos datos aparecerán en los encabezados de recetas médicas, odontogramas y presupuestos emitidos.
        </p>

        {/* Subida de Logotipo / Foto de Perfil del Tenant */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            padding: '16px',
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            marginBottom: '18px',
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              width: '76px',
              height: '76px',
              borderRadius: '12px',
              border: '2px dashed var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              background: 'var(--surface)',
              flexShrink: 0,
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {formData.logoUrl ? (
              <img
                src={formData.logoUrl}
                alt="Logo del Tenant"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <Icon name="building" size="lg" />
              </div>
            )}
          </div>

          <div style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ fontWeight: 700, fontSize: '13.5px', color: 'var(--text)' }}>
              Logotipo / Foto de Perfil del Consultorio o Clínica
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
              PNG, JPG, WEBP o SVG (máx. 2MB). Se reflejará automáticamente en el menú lateral, barra superior y documentos.
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '4px', flexWrap: 'wrap' }}>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => fileInputRef.current?.click()}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', padding: '6px 12px' }}
              >
                <Icon name="upload" size="sm" />
                <span>{formData.logoUrl ? 'Cambiar Foto / Logo' : 'Subir Imagen'}</span>
              </button>

              {formData.logoUrl && (
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleRemoveLogo}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', padding: '6px 12px' }}
                >
                  <Icon name="trash" size="sm" />
                  <span>Quitar Foto</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="form-grid">
          <div className="field full">
            <label>Modalidad de Cuenta</label>
            <select
              className="select"
              name="modalidad"
              value={formData.modalidad}
              onChange={onChange}
            >
              <option value="clinica">Clínica Dental / Empresa (Multi-Sede)</option>
              <option value="independiente">Odontólogo Independiente (Consultorio Unipersonal)</option>
            </select>
          </div>

          <div className="field full">
            <label>
              {isIndep ? 'Nombre del Consultorio / Marca Personal' : 'Nombre Comercial de la Clínica'}
            </label>
            <input
              type="text"
              className="input"
              name="nombreComercial"
              value={formData.nombreComercial}
              onChange={onChange}
            />
          </div>

          <div className="field full">
            <label>
              {isIndep ? 'Nombre Completo del Odontólogo Titular' : 'Razón Social / Entidad'}
            </label>
            <input
              type="text"
              className="input"
              name="razonSocial"
              value={formData.razonSocial}
              onChange={onChange}
            />
          </div>

          <div className="field">
            <label>Tipo & N° de Documento (Opcional RUC)</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                className="select"
                name="documentoTipo"
                style={{ width: '88px', flexShrink: 0 }}
                value={formData.documentoTipo}
                onChange={onChange}
              >
                <option value="DNI">DNI</option>
                <option value="CE">C.E.</option>
                <option value="RUC">RUC</option>
              </select>
              <input
                type="text"
                className="input"
                name="documentoNumero"
                maxLength={formData.documentoTipo === 'DNI' ? 8 : formData.documentoTipo === 'RUC' ? 11 : 15}
                value={formData.documentoNumero}
                onChange={onChange}
              />
            </div>
          </div>

          {isIndep && (
            <div className="field">
              <label>N° Colegiatura (COP)</label>
              <input
                type="text"
                className="input"
                name="copTitular"
                placeholder="Ej. COP 31877"
                value={formData.copTitular}
                onChange={onChange}
              />
            </div>
          )}

          <div className="field">
            <label>Teléfono / Celular de Contacto</label>
            <input
              type="text"
              className="input"
              name="telefono"
              value={formData.telefono}
              onChange={onChange}
            />
          </div>

          {/* WhatsApp temporalmente oculto según directiva del usuario (Regla 4) */}
          {false && (
            <div className="field">
              <label>WhatsApp Oficial de Citas</label>
              <input
                type="text"
                className="input"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={onChange}
              />
            </div>
          )}

          <div className="field">
            <label>Correo Electrónico de Contacto</label>
            <input
              type="email"
              className="input"
              name="email"
              value={formData.email}
              onChange={onChange}
            />
          </div>

          <div className="field full">
            <label>
              {isIndep ? 'Dirección del Consultorio' : 'Dirección Física de la Sede'}
            </label>
            <input
              type="text"
              className="input"
              name="direccion"
              value={formData.direccion}
              onChange={onChange}
            />
          </div>
        </div>
      </div>

      <div className="config-section-card">
        <div className="config-section-title">
          <Icon name="grid" style={{ color: 'var(--primary-2)' }} />
          <span>Parámetros Regionales y Moneda</span>
        </div>
        <p className="config-section-sub">
          Configura el huso horario para el agendamiento y la divisa contable de cobros.
        </p>

        <div className="form-grid">
          <div className="field full">
            <label>Zona Horaria del Servidor</label>
            <select
              className="select"
              name="zonaHoraria"
              value={formData.zonaHoraria}
              onChange={onChange}
            >
              <option value="America/Lima (UTC-05:00)">America/Lima (UTC-05:00 - Perú)</option>
              <option value="America/Bogota (UTC-05:00)">America/Bogota (UTC-05:00 - Colombia)</option>
              <option value="America/Santiago (UTC-04:00)">America/Santiago (UTC-04:00 - Chile)</option>
            </select>
          </div>

          <div className="field full">
            <label>Moneda de Operación</label>
            <select
              className="select"
              name="moneda"
              value={formData.moneda}
              onChange={onChange}
            >
              <option value="PEN">Sol Peruano (PEN - S/)</option>
              <option value="USD">Dólar Estadounidense (USD - $)</option>
            </select>
          </div>

          <div className="field full">
            <label>Multi-Tenancy SaaS</label>
            <div
              style={{
                padding: '14px',
                borderRadius: '10px',
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                fontSize: '12.5px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Tenant ID Aislado:</span>
                <b style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary-2)' }}>{activeTenant.id || 'tenant_fjl_001'}</b>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Base de Datos:</span>
                <span style={{ color: 'var(--ok)', fontWeight: 600 }}>PostgreSQL 16+ / MySQL 8.x (Multi-Tenant RLS)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preferencia de Visualización: Tablas vs Cards */}
      <div className="config-section-card full" style={{ gridColumn: '1 / -1' }}>
        <div className="config-section-title">
          <Icon name="grid" style={{ color: 'var(--primary-2)' }} />
          <span>Modo Predeterminado de Visualización de la Información (Tablas o Tarjetas)</span>
        </div>
        <p className="config-section-sub">
          Define cómo el equipo clínico y administrativo de <b>{activeTenant.nombre}</b> visualizará por defecto los registros del sistema (Especialidades, Pacientes, Equipo, Insumos).
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginTop: '12px' }}>
          {/* Opción 1: Cards */}
          <div
            onClick={() => onSetVistaPredeterminada('cards')}
            style={{
              padding: '16px 18px',
              borderRadius: '12px',
              background: formData.vistaPredeterminada === 'cards' ? 'var(--primary-soft)' : 'var(--surface-2)',
              border: formData.vistaPredeterminada === 'cards' ? '2px solid var(--primary)' : '1px solid var(--border)',
              cursor: 'pointer',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'flex',
              gap: '14px',
              alignItems: 'flex-start',
              boxShadow: formData.vistaPredeterminada === 'cards' ? '0 4px 14px rgba(37, 99, 235, 0.12)' : 'none',
            }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: formData.vistaPredeterminada === 'cards' ? 'var(--primary)' : 'var(--surface)',
                color: formData.vistaPredeterminada === 'cards' ? '#ffffff' : 'var(--text-muted)',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
                boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
              }}
            >
              <Icon name="grid" size="md" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                <b style={{ fontSize: '14.5px', color: 'var(--text)' }}>Visualización por Tarjetas (Cards)</b>
                {formData.vistaPredeterminada === 'cards' && (
                  <span className="badge ok">Activo</span>
                )}
              </div>
              <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-soft)', lineHeight: 1.45 }}>
                Diseño Bento visual con avatares distintivos, métricas operativas destacadas y tarjetas interactivas. Ideal para recepcionistas y pantallas táctiles.
              </p>
            </div>
          </div>

          {/* Opción 2: Tablas */}
          <div
            onClick={() => onSetVistaPredeterminada('tablas')}
            style={{
              padding: '16px 18px',
              borderRadius: '12px',
              background: formData.vistaPredeterminada === 'tablas' ? 'var(--primary-soft)' : 'var(--surface-2)',
              border: formData.vistaPredeterminada === 'tablas' ? '2px solid var(--primary)' : '1px solid var(--border)',
              cursor: 'pointer',
              transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'flex',
              gap: '14px',
              alignItems: 'flex-start',
              boxShadow: formData.vistaPredeterminada === 'tablas' ? '0 4px 14px rgba(37, 99, 235, 0.12)' : 'none',
            }}
          >
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: formData.vistaPredeterminada === 'tablas' ? 'var(--primary)' : 'var(--surface)',
                color: formData.vistaPredeterminada === 'tablas' ? '#ffffff' : 'var(--text-muted)',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
                boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
              }}
            >
              <Icon name="list" size="md" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                <b style={{ fontSize: '14.5px', color: 'var(--text)' }}>Visualización por Tablas (Grid Detallado)</b>
                {formData.vistaPredeterminada === 'tablas' && (
                  <span className="badge ok">Activo</span>
                )}
              </div>
              <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-soft)', lineHeight: 1.45 }}>
                Formato tabular estructurado de alta densidad con columnas ordenables, detalles arancelarios y lectura operativa veloz. Ideal para administración.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

