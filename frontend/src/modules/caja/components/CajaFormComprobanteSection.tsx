import React from 'react';

interface CajaFormComprobanteSectionProps {
  tipoComprobante: 'boleta' | 'factura' | 'recibo';
  setTipoComprobante: (tipo: 'boleta' | 'factura' | 'recibo') => void;
  currentSerieCorrelativo: string;
  rucFactura: string;
  setRucFactura: (val: string) => void;
  razonSocialFactura: string;
  setRazonSocialFactura: (val: string) => void;
  direccionFiscalFactura: string;
  setDireccionFiscalFactura: (val: string) => void;
}

export const CajaFormComprobanteSection: React.FC<CajaFormComprobanteSectionProps> = ({
  tipoComprobante,
  setTipoComprobante,
  currentSerieCorrelativo,
  rucFactura,
  setRucFactura,
  razonSocialFactura,
  setRazonSocialFactura,
  direccionFiscalFactura,
  setDireccionFiscalFactura,
}) => {
  return (
    <>
      {/* Tipo de Comprobante Tributario */}
      <div className="form-group">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label className="form-label" style={{ marginBottom: 0 }}>
            Tipo de Comprobante *
          </label>
          <span className="caja-tx-comp-badge">{currentSerieCorrelativo}</span>
        </div>
        <div className="caja-comp-selector" style={{ marginTop: '6px' }}>
          <button
            type="button"
            className={`caja-comp-btn ${tipoComprobante === 'boleta' ? 'active' : ''}`}
            onClick={() => setTipoComprobante('boleta')}
          >
            <span>Boleta</span>
            <span className="caja-comp-tag">B001</span>
          </button>
          <button
            type="button"
            className={`caja-comp-btn ${tipoComprobante === 'factura' ? 'active' : ''}`}
            onClick={() => setTipoComprobante('factura')}
          >
            <span>Factura</span>
            <span className="caja-comp-tag">F001</span>
          </button>
          <button
            type="button"
            className={`caja-comp-btn ${tipoComprobante === 'recibo' ? 'active' : ''}`}
            onClick={() => setTipoComprobante('recibo')}
          >
            <span>Recibo</span>
            <span className="caja-comp-tag">REC</span>
          </button>
        </div>
      </div>

      {/* Campos condicionales si es Factura Electrónica */}
      {tipoComprobante === 'factura' && (
        <div className="caja-factura-box">
          <div className="form-group">
            <label className="form-label" htmlFor="pay-ruc-input">
              RUC Empresa (11 dígitos) *
            </label>
            <input
              id="pay-ruc-input"
              type="text"
              maxLength={11}
              className="input"
              placeholder="Ej. 20601928374"
              value={rucFactura}
              onChange={(e) => setRucFactura(e.target.value.replace(/\D/g, ''))}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="pay-razon-input">
              Razón Social de la Empresa *
            </label>
            <input
              id="pay-razon-input"
              type="text"
              className="input"
              placeholder="Ej. Servicios Odontológicos S.A.C."
              value={razonSocialFactura}
              onChange={(e) => setRazonSocialFactura(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="pay-dir-fiscal-input">
              Dirección Fiscal (SUNAT) *
            </label>
            <input
              id="pay-dir-fiscal-input"
              type="text"
              className="input"
              placeholder="Ej. Av. Canaval y Moreyra 480, San Isidro, Lima"
              value={direccionFiscalFactura}
              onChange={(e) => setDireccionFiscalFactura(e.target.value)}
              required
            />
          </div>
        </div>
      )}
    </>
  );
};

