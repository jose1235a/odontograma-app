import React from 'react';
import { Icon } from '../../../shared/components/Icon';
import { Pagination } from '../../../shared/components/Pagination';
import { Paciente } from '../../../shared/types/dental.types';
import { getAvatarClass } from '../types/fichaPaciente.types';

interface PacientesCardsViewProps {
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

export const PacientesCardsView: React.FC<PacientesCardsViewProps> = ({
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
    <div>
      <div className="pcards">
        {sortedPacientes.length > 0 ? (
          paginatedPacientes.map((p) => {
            const avatarColorClass = getAvatarClass(p.id);
            const cleanPhone = p.tel.replace(/\D/g, '');
            const waLink = `https://wa.me/51${cleanPhone}?text=Hola%20${encodeURIComponent(p.nom)},%20te%20saludamos%20de%20la%20cl%C3%ADnica%20Dental%20FC.`;

            return (
              <div className="pcard" key={p.id}>
                <div className="pcard-top">
                  <div
                    className={`agenda-avatar ${avatarColorClass}`}
                    style={{ width: '44px', height: '44px', fontSize: '15px' }}
                  >
                    {p.nom
                      .split(' ')
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      className="nm"
                      style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                    >
                      {p.nom}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      HC-{p.id.toString().padStart(5, '0')} · {p.tipo}: <b>{p.doc}</b> · {p.edad} años
                    </div>
                  </div>
                  <button
                    onClick={() => onToggleFavorite && onToggleFavorite(p.id)}
                    className={`paciente-star-btn ${p.fav ? 'is-fav' : ''}`}
                    title={p.fav ? 'Quitar de favoritos' : 'Marcar favorito'}
                  >
                    <Icon name="star" size="sm" />
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    className="pcard-line phone-wa-link"
                    title="Enviar mensaje de WhatsApp"
                  >
                    <Icon name="phone" size="sm" style={{ color: '#10b981' }} />
                    <span>{p.tel}</span>
                  </a>
                  <a
                    href={`mailto:${p.mail}`}
                    className="pcard-line mail-link"
                  >
                    <Icon name="mail" size="sm" />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.mail}
                    </span>
                  </a>
                  <div className="pcard-line" title={p.dir}>
                    <Icon name="pin" size="sm" />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.dir}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                  {p.tags.map((t, idx) => (
                    <button
                      key={idx}
                      className={`paciente-tag-pill ${tagFilter === t ? 'active-tag' : ''}`}
                      onClick={() => setTagFilter(tagFilter === t ? '' : t)}
                    >
                      #{t}
                    </button>
                  ))}
                </div>

                <div className="pcard-foot">
                  <span
                    className={`paciente-status-chip ${
                      p.est === 'Activo' ? 'activo' : p.est === 'Moroso' ? 'moroso' : 'inactivo'
                    }`}
                  >
                    <span className="dot" />
                    <span>{p.est}</span>
                  </span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {onDeletePaciente && (
                      <button
                        className="btn-table-action danger"
                        onClick={() => onDeletePaciente(p)}
                        title="Archivar Paciente"
                      >
                        <Icon name="trash" size="sm" />
                      </button>
                    )}
                    <button
                      className="btn-table-action"
                      onClick={() => onEditPaciente(p)}
                      title="Editar Datos"
                    >
                      <Icon name="edit" size="sm" />
                    </button>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => onSelectPacienteFicha(p)}
                      title="Abrir Expediente Clínico Completo por Pestañas"
                    >
                      <Icon name="user" size="sm" />
                      <span>Ficha</span>
                    </button>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => onSelectPacienteOdonto(p)}
                      title="Abrir Odontograma del Paciente"
                    >
                      <Icon name="tooth" size="sm" />
                      <span>Odonto</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="pacientes-empty-state" style={{ gridColumn: '1 / -1' }}>
            <div className="pacientes-empty-icon">
              <Icon name="search" size="lg" />
            </div>
            <h4 style={{ margin: 0, fontSize: '15px', color: 'var(--text)' }}>
              No se encontraron pacientes
            </h4>
            <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-muted)' }}>
              No hay resultados coincidentes para los filtros aplicados.
            </p>
            <button className="btn btn-secondary btn-sm" onClick={onResetFilters}>
              Limpiar búsqueda y filtros
            </button>
          </div>
        )}
      </div>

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

