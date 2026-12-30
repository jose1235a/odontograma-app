import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { Paciente } from '../../../shared/types/dental.types';
import { getAvatarClass } from '../types/fichaPaciente.types';

interface PacientesTableViewProps {
  sortedPacientes: Paciente[];
  paginatedPacientes: Paciente[];
  tagFilter: string;
  setTagFilter: (t: string) => void;
  onToggleFavorite?: (id: number) => void;
  onSelectPacienteFicha: (p: Paciente) => void;
  onSelectPacienteOdonto: (p: Paciente) => void;
  onEditPaciente: (p: Paciente) => void;
  onDeletePaciente?: (p: Paciente) => void;
  onResetFilters: () => void;
  currentPage: number;
  pageSize: number;
  setCurrentPage: (page: number) => void;
  setPageSize: (size: number) => void;
}

export const PacientesTableView: React.FC<PacientesTableViewProps> = ({
  sortedPacientes,
  paginatedPacientes,
  tagFilter,
  setTagFilter,
  onToggleFavorite,
  onSelectPacienteFicha,
  onSelectPacienteOdonto,
  onEditPaciente,
  onDeletePaciente,
  onResetFilters,
  currentPage,
  pageSize,
  setCurrentPage,
  setPageSize,
}) => {
  return (
    <div className="pacientes-table-card">
      {sortedPacientes.length > 0 ? (
        <div className="pacientes-table-wrap">
          <table className="pacientes-table">
            <thead>
              <tr>
                <th style={{ width: '40px', textAlign: 'center' }}>Fav</th>
                <th>Paciente / Historia</th>
                <th>Documento</th>
                <th>Edad / Sexo</th>
                <th>Contacto Directo</th>
                <th>Dirección</th>
                <th>Etiquetas</th>
                <th>Estado</th>
                <th style={{ textAlign: 'center', width: '142px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {paginatedPacientes.map((p) => {
                const avatarColorClass = getAvatarClass(p.id);
                const cleanPhone = p.tel.replace(/\D/g, '');
                const waLink = `https://wa.me/51${cleanPhone}?text=Hola%20${encodeURIComponent(p.nom)},%20te%20saludamos%20de%20la%20cl%C3%ADnica%20Dental%20FC.`;

                return (
                  <tr key={p.id}>
                    {/* Favorito */}
                    <td style={{ textAlign: 'center' }}>
                      <button
                        onClick={() => onToggleFavorite && onToggleFavorite(p.id)}
                        className={`paciente-star-btn ${p.fav ? 'is-fav' : ''}`}
                        title={p.fav ? 'Quitar de favoritos' : 'Marcar como favorito'}
                      >
                        <Icon name="star" size="sm" />
                      </button>
                    </td>

                    {/* Paciente / Historia */}
                    <td>
                      <div
                        className="paciente-user-cell"
                        onClick={() => onSelectPacienteFicha(p)}
                        title="Ver ficha clínica completa"
                      >
                        <div className={`agenda-avatar ${avatarColorClass}`}>
                          {p.nom
                            .split(' ')
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join('')}
                        </div>
                        <div>
                          <div className="paciente-name">{p.nom}</div>
                          <span className="paciente-hc">
                            HC-{p.id.toString().padStart(5, '0')}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Documento */}
                    <td>
                      <span className="badge" style={{ marginRight: '6px' }}>{p.tipo}</span>
                      <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>{p.doc}</span>
                    </td>

                    {/* Edad y Sexo */}
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'flex-start' }}>
                        <span className={`sex-badge ${p.sex === 'F' ? 'f' : 'm'}`}>
                          <Icon name={p.sex === 'F' ? 'venus' : 'mars'} size="sm" />
                          <span>{p.sex === 'F' ? 'Mujer' : 'Varón'}</span>
                        </span>
                        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-soft)', whiteSpace: 'nowrap' }}>
                          {p.edad} años
                        </span>
                      </div>
                    </td>

                    {/* Contacto WhatsApp & Correo */}
                    <td>
                      <div className="paciente-contact-col">
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noreferrer"
                          className="phone-wa-link"
                          title="Chatear por WhatsApp"
                        >
                          <Icon name="phone" size="sm" style={{ color: '#10b981' }} />
                          <span>{p.tel}</span>
                        </a>
                        <a
                          href={`mailto:${p.mail}`}
                          className="mail-link"
                          title="Enviar correo electrónico"
                        >
                          {p.mail}
                        </a>
                      </div>
                    </td>

                    {/* Dirección */}
                    <td
                      style={{
                        fontSize: '12px',
                        maxWidth: '160px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        color: 'var(--text-muted)',
                      }}
                      title={p.dir}
                    >
                      {p.dir}
                    </td>

                    {/* Etiquetas */}
                    <td>
                      <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {p.tags.map((t, idx) => (
                          <button
                            key={idx}
                            className={`paciente-tag-pill ${tagFilter === t ? 'active-tag' : ''}`}
                            onClick={() => setTagFilter(tagFilter === t ? '' : t)}
                            title={`Filtrar por etiqueta #${t}`}
                          >
                            #{t}
                          </button>
                        ))}
                      </div>
                    </td>

                    {/* Estado */}
                    <td>
                      <span
                        className={`paciente-status-chip ${
                          p.est === 'Activo' ? 'activo' : p.est === 'Moroso' ? 'moroso' : 'inactivo'
                        }`}
                      >
                        <span className="dot" />
                        <span>{p.est}</span>
                      </span>
                    </td>

                    {/* Acciones */}
                    <td style={{ textAlign: 'center' }}>
                      <div className="paciente-actions-1-2-1">
                        {/* 1 Arriba: Ficha Médica Completa */}
                        <button
                          className="btn-action-tile perfil btn-action-full"
                          onClick={() => onSelectPacienteFicha(p)}
                          title="Abrir Expediente Clínico Completo por Pestañas"
                        >
                          <Icon name="user" size="sm" />
                          <span>Ficha</span>
                        </button>

                        {/* 2 En Medio: Odonto y Editar */}
                        <button
                          className="btn-action-tile odonto"
                          onClick={() => onSelectPacienteOdonto(p)}
                          title="Abrir Odontograma Dental del Paciente"
                        >
                          <Icon name="tooth" size="sm" />
                          <span>Odonto</span>
                        </button>

                        <button
                          className="btn-action-tile edit"
                          onClick={() => onEditPaciente(p)}
                          title="Editar Datos del Paciente"
                        >
                          <Icon name="edit" size="sm" />
                          <span>Editar</span>
                        </button>

                        {/* 1 Abajo: Archivar */}
                        {onDeletePaciente ? (
                          <button
                            className="btn-action-tile delete btn-action-full"
                            onClick={() => onDeletePaciente(p)}
                            title="Archivar Paciente"
                          >
                            <Icon name="trash" size="sm" />
                            <span>Archivar</span>
                          </button>
                        ) : (
                          <div />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="pacientes-empty-state">
          <div className="pacientes-empty-icon">
            <Icon name="search" size="lg" />
          </div>
          <h4 style={{ margin: 0, fontSize: '15px', color: 'var(--text)' }}>
            No se encontraron pacientes
          </h4>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-muted)' }}>
            No hay resultados coincidentes para los criterios de búsqueda actuales.
          </p>
          <button className="btn btn-secondary btn-sm" onClick={onResetFilters}>
            Limpiar búsqueda y filtros
          </button>
        </div>
      )}

      {/* Paginación Reutilizable de Pacientes */}
      {sortedPacientes.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalItems={sortedPacientes.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
          pageSizeOptions={[6, 12]}
          labelSingular="paciente"
          labelPlural="pacientes"
        />
      )}
    </div>
  );
};

