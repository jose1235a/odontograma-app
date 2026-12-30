import React, { useState, useRef, useEffect } from 'react';
import { Icon } from './Icon';
import './Select2.css';

export interface Select2Option {
  value: string;
  label: string;
  sublabel?: string;
  badge?: string;
}

export interface Select2Props {
  options: (Select2Option | string)[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const Select2: React.FC<Select2Props> = ({
  options,
  value,
  onChange,
  placeholder = '-- Seleccionar opción --',
  searchPlaceholder = 'Buscar...',
  disabled = false,
  className = '',
  style,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Normalizar opciones a objetos Select2Option
  const normalizedOptions: Select2Option[] = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  // Filtrado reactivo en tiempo real
  const filteredOptions = normalizedOptions.filter((opt) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    const labelMatch = opt.label.toLowerCase().includes(q);
    const subMatch = opt.sublabel ? opt.sublabel.toLowerCase().includes(q) : false;
    const valueMatch = opt.value.toLowerCase().includes(q);
    return labelMatch || subMatch || valueMatch;
  });

  // Cerrar al hacer clic fuera del componente
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Enfocar input de búsqueda al abrir
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
    if (!isOpen) {
      setSearchTerm('');
    }
  }, [isOpen]);

  // Manejador de teclado
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
  };

  return (
    <div
      className={`select2-container ${className}`}
      ref={containerRef}
      style={style}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        className={`select2-trigger ${isOpen ? 'open' : ''}`}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        disabled={disabled}
      >
        <div className="select2-value-wrap">
          {selectedOption ? (
            <span className="select2-value-text">
              {selectedOption.label}
              {selectedOption.sublabel && (
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: '6px' }}>
                  ({selectedOption.sublabel})
                </span>
              )}
            </span>
          ) : (
            <span className="select2-placeholder">{placeholder}</span>
          )}
        </div>
        <Icon name="chevron" size="sm" className="select2-chevron" />
      </button>

      {isOpen && (
        <div className="select2-dropdown">
          <div className="select2-search-box">
            <Icon name="search" size="sm" className="select2-search-icon" />
            <input
              ref={searchInputRef}
              type="text"
              className="select2-search-input"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="select2-options-list">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => (
                <div
                  key={opt.value}
                  className={`select2-option ${opt.value === value ? 'selected' : ''}`}
                  onClick={() => handleSelect(opt.value)}
                >
                  <div className="select2-option-left">
                    <span className="select2-option-label">{opt.label}</span>
                    {opt.sublabel && (
                      <span className="select2-option-sublabel">{opt.sublabel}</span>
                    )}
                  </div>
                  {opt.value === value && <Icon name="check" size="sm" />}
                </div>
              ))
            ) : (
              <div className="select2-empty-msg">
                No se encontraron coincidencias para "{searchTerm}"
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

