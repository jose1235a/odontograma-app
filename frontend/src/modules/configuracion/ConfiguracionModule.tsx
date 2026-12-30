import React, { useState, useEffect } from 'react';
import { useTenant } from '../../shared/context/TenantContext';
import { EspecialidadesModule } from '../especialidades/EspecialidadesModule';
import {
  ConfiguracionModuleProps,
  ConfigTab,
  ConfigFormData,
} from './types/configuracion.types';
import { ConfiguracionBanner } from './components/ConfiguracionBanner';
import { ConfiguracionNavTabs } from './components/ConfiguracionNavTabs';
import { TabConfigGeneral } from './tabs/TabConfigGeneral';
import { TabConfigSunat } from './tabs/TabConfigSunat';
import { TabConfigNotificaciones } from './tabs/TabConfigNotificaciones';
import { TabConfigHorarios } from './tabs/TabConfigHorarios';
import './ConfiguracionModule.css';

export * from './types/configuracion.types';

export const ConfiguracionModule: React.FC<ConfiguracionModuleProps> = ({
  onShowToast,
  onNavigate,
  especialidades = [],
  onUpdateEspecialidades,
}) => {
  const [activeTab, setActiveTab] = useState<ConfigTab>('general');
  const { activeTenant, updateActiveTenant } = useTenant();

  // Form states sincronizados con el Tenant Activo
  const [formData, setFormData] = useState<ConfigFormData>({
    logoUrl: activeTenant.logoUrl || '',
    modalidad:
      activeTenant.modalidad ||
      (activeTenant.tipo === 'independiente' ? 'independiente' : 'clinica'),
    nombreComercial: activeTenant.nombreCorto || activeTenant.nombre,
    razonSocial: activeTenant.razonSocial,
    documentoTipo: activeTenant.documentoTipo || (activeTenant.ruc ? 'RUC' : 'DNI'),
    documentoNumero: activeTenant.documentoNumero || activeTenant.ruc || '',
    copTitular: activeTenant.copTitular || '',
    ruc: activeTenant.ruc,
    telefono: activeTenant.telefono,
    whatsapp: activeTenant.whatsapp,
    email: activeTenant.correo,
    direccion: activeTenant.direccion,
    slogan: activeTenant.slogan,
    zonaHoraria: 'America/Lima (UTC-05:00)',
    moneda: 'PEN',
    vistaPredeterminada: activeTenant.vistaPredeterminada || 'cards',
    sunatHabilitado: false,
    serieBoleta: 'B001',
    serieFactura: 'F001',
    serieNotaCredito: 'NC01',
    tokenSunat: '',
    autoSunatEmail: false,
    whatsappReminder: true,
    tabletConsent: true,
    stockAlert: true,
    dailyDigest: true,
    duracionCita: '45',
  });

  // Si se cambia de Tenant desde el Topbar, actualizar campos
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      logoUrl: activeTenant.logoUrl || '',
      modalidad:
        activeTenant.modalidad ||
        (activeTenant.tipo === 'independiente' ? 'independiente' : 'clinica'),
      nombreComercial: activeTenant.nombreCorto || activeTenant.nombre,
      razonSocial: activeTenant.razonSocial,
      documentoTipo: activeTenant.documentoTipo || (activeTenant.ruc ? 'RUC' : 'DNI'),
      documentoNumero: activeTenant.documentoNumero || activeTenant.ruc || '',
      copTitular: activeTenant.copTitular || '',
      ruc: activeTenant.ruc,
      telefono: activeTenant.telefono,
      whatsapp: activeTenant.whatsapp,
      email: activeTenant.correo,
      direccion: activeTenant.direccion,
      slogan: activeTenant.slogan,
      vistaPredeterminada: activeTenant.vistaPredeterminada || 'cards',
    }));
  }, [activeTenant]);

  const handleToggle = (key: keyof ConfigFormData) => {
    setFormData((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogoChange = (logoUrl: string) => {
    setFormData((prev) => ({
      ...prev,
      logoUrl,
    }));
  };

  const handleSave = () => {
    const nextTipo =
      formData.modalidad === 'independiente'
        ? 'independiente'
        : activeTenant.tipo === 'independiente'
          ? 'subordinado'
          : activeTenant.tipo;

    updateActiveTenant({
      modalidad: formData.modalidad,
      tipo: nextTipo,
      nombre: formData.nombreComercial,
      nombreCorto: formData.nombreComercial,
      razonSocial: formData.razonSocial,
      documentoTipo: formData.documentoTipo,
      documentoNumero: formData.documentoNumero,
      copTitular: formData.copTitular,
      ruc: formData.documentoTipo === 'RUC' ? formData.documentoNumero : '',
      telefono: formData.telefono,
      whatsapp: formData.whatsapp,
      correo: formData.email,
      direccion: formData.direccion,
      slogan: formData.slogan,
      vistaPredeterminada: formData.vistaPredeterminada,
      logoUrl: formData.logoUrl,
    });
    onShowToast?.(
      `Configuración de "${formData.nombreComercial}" guardada (Vista: ${
        formData.vistaPredeterminada === 'tablas' ? 'Tablas' : 'Tarjetas Cards'
      }).`
    );
  };

  const activeEspsCount = especialidades.filter((e) => e.tenantId === activeTenant.id && e.activa).length;

  return (
    <section className="configuracion-module">
      {/* 1. Banner Superior */}
      <ConfiguracionBanner
        activeTenant={activeTenant}
        sunatHabilitado={formData.sunatHabilitado}
        onDiscard={() => onShowToast?.('Parámetros restaurados al valor de fábrica')}
        onSave={handleSave}
      />

      {/* 2. Tabs de Navegación Segmentados */}
      <ConfiguracionNavTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        activeEspsCount={activeEspsCount}
      />

      {/* 3. Contenido de Tabs */}
      {activeTab === 'general' && (
        <TabConfigGeneral
          formData={formData}
          onChange={handleChange}
          onLogoChange={handleLogoChange}
          onSetVistaPredeterminada={(vista) => setFormData((p) => ({ ...p, vistaPredeterminada: vista }))}
          activeTenant={activeTenant}
        />
      )}

      {activeTab === 'sunat' && (
        <TabConfigSunat
          formData={formData}
          onChange={handleChange}
          onToggle={handleToggle}
          onShowToast={onShowToast}
        />
      )}

      {activeTab === 'notif' && (
        <TabConfigNotificaciones
          formData={formData}
          onToggle={handleToggle}
        />
      )}

      {activeTab === 'horarios' && (
        <TabConfigHorarios
          formData={formData}
          onChange={handleChange}
        />
      )}

      {activeTab === 'especialidades' && (
        <div style={{ marginTop: '4px' }}>
          <EspecialidadesModule
            especialidades={especialidades}
            onUpdateEspecialidades={onUpdateEspecialidades || (() => {})}
            onNavigateEquipo={() => onNavigate?.('equipo')}
            onShowToast={onShowToast}
            embedded={true}
          />
        </div>
      )}
    </section>
  );
};
export default ConfiguracionModule;
