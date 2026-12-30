export interface ExcelImportModuleProps {
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export type EntityType = 'pacientes' | 'tratamientos' | 'insumos' | 'pagos';

export interface ColumnMapping {
  excelCol: string;
  sampleVal: string;
  detectedType: string;
  dbField: string;
  status: 'mapped' | 'optional' | 'ignored';
}

export const DEFAULT_MAPPINGS: Record<EntityType, ColumnMapping[]> = {
  pacientes: [
    { excelCol: 'NOMBRES_APELLIDOS', sampleVal: 'García Pérez, Lucía', detectedType: 'VARCHAR(150)', dbField: 'pacientes.nom', status: 'mapped' },
    { excelCol: 'NUMERO_DOCUMENTO', sampleVal: '71234567', detectedType: 'VARCHAR(20)', dbField: 'pacientes.doc', status: 'mapped' },
    { excelCol: 'EDAD', sampleVal: '34', detectedType: 'INTEGER', dbField: 'pacientes.edad', status: 'mapped' },
    { excelCol: 'TELEFONO_MOVIL', sampleVal: '987654321', detectedType: 'VARCHAR(15)', dbField: 'pacientes.tel', status: 'mapped' },
    { excelCol: 'CORREO_ELECTRONICO', sampleVal: 'lucia.garcia@gmail.com', detectedType: 'VARCHAR(120)', dbField: 'pacientes.mail', status: 'mapped' },
    { excelCol: 'DIRECCION_DOMICILIO', sampleVal: 'Av. Brasil 1240, Dpto 502', detectedType: 'TEXT', dbField: 'pacientes.dir', status: 'mapped' },
    { excelCol: 'ALERGIAS_MEDICAS', sampleVal: 'Alergia a la Penicilina', detectedType: 'TEXT', dbField: 'historias.alergias', status: 'optional' },
    { excelCol: 'OBSERVACIONES_NOTAS', sampleVal: 'Paciente remitido por Dr. Silva', detectedType: 'TEXT', dbField: 'pacientes.obs', status: 'optional' },
  ],
  tratamientos: [
    { excelCol: 'CODIGO_PROCEDIMIENTO', sampleVal: 'TRAT-0042', detectedType: 'VARCHAR(50)', dbField: 'catalogo.id', status: 'mapped' },
    { excelCol: 'NOMBRE_TRATAMIENTO', sampleVal: 'Endodoncia Molar Uniradicular', detectedType: 'VARCHAR(200)', dbField: 'catalogo.nombre', status: 'mapped' },
    { excelCol: 'CATEGORIA_ESPECIALIDAD', sampleVal: 'Endodoncia', detectedType: 'VARCHAR(80)', dbField: 'catalogo.categoria', status: 'mapped' },
    { excelCol: 'DURACION_MINUTOS', sampleVal: '60', detectedType: 'INTEGER', dbField: 'catalogo.duracion', status: 'mapped' },
    { excelCol: 'PRECIO_ARANCEL_PEN', sampleVal: '280.00', detectedType: 'NUMERIC(10,2)', dbField: 'catalogo.precio', status: 'mapped' },
  ],
  insumos: [
    { excelCol: 'COD_SKU', sampleVal: 'RES-3M-A2', detectedType: 'VARCHAR(50)', dbField: 'insumos.sku', status: 'mapped' },
    { excelCol: 'DESCRIPCION_INSUMO', sampleVal: 'Resina Compuesta Filtek Z350', detectedType: 'VARCHAR(150)', dbField: 'insumos.nombre', status: 'mapped' },
    { excelCol: 'CANTIDAD_STOCK', sampleVal: '24', detectedType: 'INTEGER', dbField: 'insumos.stock', status: 'mapped' },
    { excelCol: 'STOCK_MINIMO', sampleVal: '5', detectedType: 'INTEGER', dbField: 'insumos.minimo', status: 'mapped' },
    { excelCol: 'PROVEEDOR_HABITUAL', sampleVal: 'Dental Perú Medical', detectedType: 'VARCHAR(100)', dbField: 'insumos.proveedor', status: 'optional' },
  ],
  pagos: [
    { excelCol: 'NUMERO_RECIBO', sampleVal: 'REC-2026-0089', detectedType: 'VARCHAR(50)', dbField: 'reportes.nro', status: 'mapped' },
    { excelCol: 'DNI_PACIENTE', sampleVal: '71234567', detectedType: 'VARCHAR(20)', dbField: 'reportes.dni', status: 'mapped' },
    { excelCol: 'FECHA_OPERACION', sampleVal: '2026-08-14', detectedType: 'DATE', dbField: 'reportes.f', status: 'mapped' },
    { excelCol: 'MONTO_ABONADO', sampleVal: '150.00', detectedType: 'NUMERIC(10,2)', dbField: 'reportes.m', status: 'mapped' },
    { excelCol: 'METODO_PAGO', sampleVal: 'Yape', detectedType: 'VARCHAR(50)', dbField: 'reportes.met', status: 'mapped' },
  ],
};

export interface HistorialImportacionItem {
  id: string;
  fecha: string;
  archivo: string;
  entidad: string;
  filas: number;
  estado: string;
  usuario: string;
}

export const HISTORIAL_IMPORTACIONES: HistorialImportacionItem[] = [
  { id: 'IMP-104', fecha: '24 Oct 2026, 11:20 hrs', archivo: 'pacientes_historicos_lima.xlsx', entidad: 'Pacientes', filas: 450, estado: 'Completado', usuario: 'Admin Maestro' },
  { id: 'IMP-103', fecha: '19 Oct 2026, 16:45 hrs', archivo: 'catalogo_aranceles_2026.xlsx', entidad: 'Tratamientos', filas: 88, estado: 'Completado', usuario: 'Admin Maestro' },
  { id: 'IMP-102', fecha: '12 Oct 2026, 09:15 hrs', archivo: 'inventario_apertura_central.xlsx', entidad: 'Insumos', filas: 124, estado: 'Completado', usuario: 'Dra. Patricia Lima' },
  { id: 'IMP-101', fecha: '01 Oct 2026, 14:30 hrs', archivo: 'abonos_caja_setiembre.xlsx', entidad: 'Pagos', filas: 310, estado: 'Completado', usuario: 'Admin Maestro' },
];

