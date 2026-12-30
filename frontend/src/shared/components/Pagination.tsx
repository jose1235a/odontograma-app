import React from 'react';
import { Icon } from './Icon';
import './Pagination.css';

export interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
  labelSingular?: string;
  labelPlural?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [4, 8, 12],
  labelSingular = 'registro',
  labelPlural = 'registros',
}) => {
  // Asegurar que nunca supere el máximo de 12 registros por página según directiva corporativa
  const effectivePageSize = Math.min(pageSize, 12);
  const totalPages = Math.max(1, Math.ceil(totalItems / effectivePageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  const from = totalItems === 0 ? 0 : (safePage - 1) * effectivePageSize + 1;
  const to = Math.min(safePage * effectivePageSize, totalItems);

  // Opciones limitadas estrictamente a un máximo de 12 por página
  const safeOptions = Array.from(new Set(pageSizeOptions.filter((opt) => opt <= 12).concat(12))).sort(
    (a, b) => a - b
  );

  // Generar números de página inteligentes con elipses
  const getPageNumbers = () => {
    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | string)[] = [];
    pages.push(1);

    if (safePage > 3) {
      pages.push('...');
    }

    const start = Math.max(2, safePage - 1);
    const end = Math.min(totalPages - 1, safePage + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (safePage < totalPages - 2) {
      pages.push('...');
    }

    pages.push(totalPages);
    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className="pagination-bar">
      <div className="pagination-info">
        <span>
          Mostrando <b>{from}</b> – <b>{to}</b> de <b>{totalItems}</b>{' '}
          {totalItems === 1 ? labelSingular : labelPlural}
        </span>

        {onPageSizeChange && (
          <div className="pagination-size-wrap">
            <span className="pagination-size-lbl">Por pág:</span>
            <select
              className="pagination-size-select"
              value={effectivePageSize}
              onChange={(e) => {
                onPageSizeChange(Math.min(12, Number(e.target.value)));
                onPageChange(1);
              }}
            >
              {safeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="pagination-controls">
        <button
          type="button"
          className="pagination-btn pagination-nav"
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          title="Página anterior"
          aria-label="Página anterior"
        >
          <Icon name="chevron-l" size="sm" />
          <span className="pagination-nav-text">Anterior</span>
        </button>

        <div className="pagination-pages">
          {pages.map((p, idx) => {
            if (p === '...') {
              return (
                <span key={`dots-${idx}`} className="pagination-dots">
                  …
                </span>
              );
            }
            const isCurrent = p === safePage;
            return (
              <button
                key={`page-${p}`}
                type="button"
                className={`pagination-btn pagination-page ${isCurrent ? 'active' : ''}`}
                onClick={() => onPageChange(Number(p))}
                aria-current={isCurrent ? 'page' : undefined}
              >
                {p}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="pagination-btn pagination-nav"
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          title="Página siguiente"
          aria-label="Página siguiente"
        >
          <span className="pagination-nav-text">Siguiente</span>
          <Icon name="chevron-r" size="sm" />
        </button>
      </div>
    </div>
  );
};

