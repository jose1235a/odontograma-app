import React, { useState, useEffect } from 'react';
import { Icon } from '../../shared/components/Icon';
import { EstadoPaciente, Paciente, Sexo, TipoDocumento } from '../../shared/types/dental.types';
import { useTenant } from '../../shared/context/TenantContext';
import { EditPacienteTabFiliacion } from './tabs/EditPacienteTabFiliacion';
import { EditPacienteTabAlertas } from './tabs/EditPacienteTabAlertas';
import { EditPacienteTabSeguro } from './tabs/EditPacienteTabSeguro';

interface EditPacienteModalProps {
  paciente: Paciente | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (paciente: Paciente) => void;
}

export const EditPacienteModal: React.FC<EditPacienteModalProps> = ({
  paciente,
  isOpen,
  onClose,
  onSubmit,
}) => {
  const { tenants, activeTenant } = useTenant();
  const [selectedTenantId, setSelectedTenantId] = useState(paciente?.tenantId || activeTenant.id);
  const [activeTab, setActiveTab] = useState<'filiacion' | 'alertas' | 'seguro'>('filiacion');

  // Tab 1: Filiación & Contacto
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [tipo, setTipo] = useState<TipoDocumento>('DNI');
  const [doc, setDoc] = useState('');
  const [fechaNac, setFechaNac] = useState('');
  const [edad, setEdad] = useState<number>(30);
  const [sex, setSex] = useState<Sexo>('F');
  const [tel, setTel] = useState('');
  const [mail, setMail] = useState('');
  const [dir, setDir] = useState('');

  // Tab 2: Alertas Médicas & Antecedentes
  const [alergias, setAlergias] = useState('');
  const [enfermedades, setEnfermedades] = useState('');
  const [medicamentos, setMedicamentos] = useState('');
  const [motivoConsulta, setMotivoConsulta] = useState('');

  // Tab 3: Apoderado, Seguro & Clasificación
  const [contactoEmergenciaNom, setContactoEmergenciaNom] = useState('');
  const [contactoEmergenciaTel, setContactoEmergenciaTel] = useState('');
  const [contactoEmergenciaParentesco, setContactoEmergenciaParentesco] = useState('Familiar');
  const [apoderadoNom, setApoderadoNom] = useState('');
  const [apoderadoDoc, setApoderadoDoc] = useState('');
  const [apoderadoTel, setApoderadoTel] = useState('');
  const [aseguradora, setAseguradora] = useState('Particular (Sin seguro)');
  const [polizaSeguro, setPolizaSeguro] = useState('');
  const [tagsStr, setTagsStr] = useState('');
  const [est, setEst] = useState<EstadoPaciente>('Activo');
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (paciente) {
      const parts = paciente.nom.split(' ');
      if (parts.length > 2) {
        setNombres(parts.slice(0, -2).join(' '));
        setApellidos(parts.slice(-2).join(' '));
      } else if (parts.length === 2) {
        setNombres(parts[0]);
        setApellidos(parts[1]);
      } else {
        setNombres(paciente.nom);
        setApellidos('');
      }

      setTipo(paciente.tipo);
      setDoc(paciente.doc);
      setFechaNac(paciente.fecha_nacimiento || '1995-05-15');
      setEdad(paciente.edad);
      setSex(paciente.sex);
      setTel(paciente.tel);
      setMail(paciente.mail);
      setDir(paciente.dir);

      setAlergias(paciente.alergias || '');
      setEnfermedades(paciente.enfermedades || '');
      setMedicamentos(paciente.medicamentos || '');
      setMotivoConsulta(paciente.motivo_consulta || '');

      setContactoEmergenciaNom(paciente.contacto_emergencia_nombre || '');
      setContactoEmergenciaTel(paciente.contacto_emergencia_telefono || '');
      setContactoEmergenciaParentesco(paciente.contacto_emergencia_parentesco || 'Familiar');
      setApoderadoNom(paciente.apoderado_nombre || '');
      setApoderadoDoc(paciente.apoderado_documento || '');
      setApoderadoTel(paciente.apoderado_telefono || '');
      setAseguradora(paciente.aseguradora || 'Particular (Sin seguro)');
      setPolizaSeguro(paciente.poliza_seguro || '');

      setTagsStr(paciente.tags.join(', '));
      setEst(paciente.est);
      setIsFav(paciente.fav || false);
      setSelectedTenantId(paciente.tenantId || activeTenant.id);
    }
  }, [paciente, activeTenant.id]);

  if (!isOpen || !paciente) return null;

  const handleFechaNacChange = (dateStr: string) => {
    setFechaNac(dateStr);
    if (dateStr) {
      const birth = new Date(dateStr);
      const today = new Date();
      let calculatedAge = today.getFullYear() - birth.getFullYear();
      const m = today.getMonth() - birth.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
        calculatedAge--;
      }
      if (calculatedAge >= 0 && calculatedAge <= 120) {
        setEdad(calculatedAge);
      }
    }
  };

  const addAlergiaPreset = (tag: string) => {
    if (!alergias.includes(tag)) {
      setAlergias((prev) => (prev ? `${prev}, ${tag}` : tag));
    }
  };

  const addEnfermedadPreset = (tag: string) => {
    if (!enfermedades.includes(tag)) {
      setEnfermedades((prev) => (prev ? `${prev}, ${tag}` : tag));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${nombres.trim()} ${apellidos.trim()}`.trim() || paciente.nom;

    const tags = tagsStr
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const targetTenant = tenants.find((t) => t.id === selectedTenantId) || activeTenant;

    onSubmit({
      ...paciente,
      nom: fullName,
      tipo,
      doc,
      fecha_nacimiento: fechaNac,
      edad: Number(edad),
      sex,
      tel,
      mail,
      dir,
      alergias: alergias.trim() || undefined,
      enfermedades: enfermedades.trim() || undefined,
      medicamentos: medicamentos.trim() || undefined,
      motivo_consulta: motivoConsulta.trim() || undefined,
      contacto_emergencia_nombre: contactoEmergenciaNom.trim() || undefined,
      contacto_emergencia_telefono: contactoEmergenciaTel.trim() || undefined,
      contacto_emergencia_parentesco: contactoEmergenciaParentesco.trim() || undefined,
      apoderado_nombre: apoderadoNom.trim() || undefined,
      apoderado_documento: apoderadoDoc.trim() || undefined,
      apoderado_telefono: apoderadoTel.trim() || undefined,
      aseguradora: aseguradora.trim() || undefined,
      poliza_seguro: polizaSeguro.trim() || undefined,
      tags,
      est,
      fav: isFav,
      tenantId: targetTenant.id,
      sedeNombre: targetTenant.nombre,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal modal-lg"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '780px', maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}
      >
        {/* Encabezado del modal */}
        <div className="modal-head" style={{ borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '8px',
                background: 'rgba(59, 130, 246, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)',
              }}
            >
              <Icon name="users" size="md" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '16px' }}>Editar Expediente de Paciente</h3>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
                {paciente.nom} · {paciente.doc} · HC: #{paciente.id.toString().padStart(5, '0')}
              </p>
            </div>
          </div>
          <button className="btn btn-ghost" onClick={onClose} title="Cerrar ventana">
            <Icon name="x" size="sm" />
          </button>
        </div>

        {/* Barra de pestañas */}
        <div
          style={{
            display: 'flex',
            borderBottom: '1px solid var(--border)',
            background: 'var(--surface-2)',
            padding: '0 16px',
            gap: '8px',
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab('filiacion')}
            style={{
              padding: '10px 14px',
              fontSize: '13px',
              fontWeight: 600,
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              color: activeTab === 'filiacion' ? 'var(--primary)' : 'var(--text-muted)',
              borderBottom: activeTab === 'filiacion' ? '2px solid var(--primary)' : '2px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Icon name="user" size="sm" />
            <span>1. Filiación y Contacto</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('alertas')}
            style={{
              padding: '10px 14px',
              fontSize: '13px',
              fontWeight: 600,
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              color: activeTab === 'alertas' ? 'var(--danger)' : 'var(--text-muted)',
              borderBottom: activeTab === 'alertas' ? '2px solid var(--danger)' : '2px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Icon name="alert" size="sm" />
            <span>2. Alertas Médicas</span>
            {(alergias || enfermedades) && (
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: 'var(--danger)',
                  display: 'inline-block',
                }}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('seguro')}
            style={{
              padding: '10px 14px',
              fontSize: '13px',
              fontWeight: 600,
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              color: activeTab === 'seguro' ? 'var(--primary)' : 'var(--text-muted)',
              borderBottom: activeTab === 'seguro' ? '2px solid var(--primary)' : '2px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Icon name="shield" size="sm" />
            <span>3. Seguro y Extras</span>
          </button>
        </div>

        {/* Cuerpo del formulario con scroll independiente */}
        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}
        >
          <div className="modal-body" style={{ overflowY: 'auto', flex: 1, padding: '20px' }}>
            {/* TAB 1: FILIACIÓN */}
            {activeTab === 'filiacion' && (
              <EditPacienteTabFiliacion
                tenants={tenants}
                activeTenant={activeTenant}
                selectedTenantId={selectedTenantId}
                setSelectedTenantId={setSelectedTenantId}
                nombres={nombres}
                setNombres={setNombres}
                apellidos={apellidos}
                setApellidos={setApellidos}
                tipo={tipo}
                setTipo={setTipo}
                doc={doc}
                setDoc={setDoc}
                fechaNac={fechaNac}
                onFechaNacChange={handleFechaNacChange}
                edad={edad}
                setEdad={setEdad}
                sex={sex}
                setSex={setSex}
                tel={tel}
                setTel={setTel}
                mail={mail}
                setMail={setMail}
                dir={dir}
                setDir={setDir}
              />
            )}

            {/* TAB 2: ALERTAS MÉDICAS & ANTECEDENTES */}
            {activeTab === 'alertas' && (
              <EditPacienteTabAlertas
                alergias={alergias}
                setAlergias={setAlergias}
                addAlergiaPreset={addAlergiaPreset}
                enfermedades={enfermedades}
                setEnfermedades={setEnfermedades}
                addEnfermedadPreset={addEnfermedadPreset}
                medicamentos={medicamentos}
                setMedicamentos={setMedicamentos}
                motivoConsulta={motivoConsulta}
                setMotivoConsulta={setMotivoConsulta}
              />
            )}

            {/* TAB 3: SEGURO, APODERADO & CLASIFICACIÓN */}
            {activeTab === 'seguro' && (
              <EditPacienteTabSeguro
                contactoEmergenciaNom={contactoEmergenciaNom}
                setContactoEmergenciaNom={setContactoEmergenciaNom}
                contactoEmergenciaTel={contactoEmergenciaTel}
                setContactoEmergenciaTel={setContactoEmergenciaTel}
                contactoEmergenciaParentesco={contactoEmergenciaParentesco}
                setContactoEmergenciaParentesco={setContactoEmergenciaParentesco}
                edad={edad}
                apoderadoNom={apoderadoNom}
                setApoderadoNom={setApoderadoNom}
                apoderadoDoc={apoderadoDoc}
                setApoderadoDoc={setApoderadoDoc}
                apoderadoTel={apoderadoTel}
                setApoderadoTel={setApoderadoTel}
                aseguradora={aseguradora}
                setAseguradora={setAseguradora}
                polizaSeguro={polizaSeguro}
                setPolizaSeguro={setPolizaSeguro}
                tagsStr={tagsStr}
                setTagsStr={setTagsStr}
                est={est}
                setEst={setEst}
                isFav={isFav}
                setIsFav={setIsFav}
              />
            )}
          </div>

          {/* Pie del modal con navegación */}
          <div className="modal-foot" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              {activeTab !== 'filiacion' && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    if (activeTab === 'seguro') setActiveTab('alertas');
                    else if (activeTab === 'alertas') setActiveTab('filiacion');
                  }}
                >
                  <Icon name="arrow-left" size="sm" />
                  <span>Anterior</span>
                </button>
              )}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="button" className="btn" onClick={onClose}>
                Cancelar
              </button>

              {activeTab !== 'seguro' ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    if (activeTab === 'filiacion') setActiveTab('alertas');
                    else if (activeTab === 'alertas') setActiveTab('seguro');
                  }}
                >
                  <span>Siguiente</span>
                  <Icon name="chevron-r" size="sm" />
                </button>
              ) : (
                <button type="submit" className="btn btn-primary">
                  <Icon name="check" size="sm" />
                  <span>Guardar Cambios</span>
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
