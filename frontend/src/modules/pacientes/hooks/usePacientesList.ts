import { useState, useEffect, useMemo } from 'react';
import { Paciente } from '../../../shared/types/dental.types';
import { useTenant } from '../../../shared/context/TenantContext';
import { PacientesFichaTab } from '../types/pacientes.types';

interface UsePacientesListProps {
  pacientes: Paciente[];
  selectedPacienteIdProp?: number;
  initialTabProp?: PacientesFichaTab;
  onDeletePaciente?: (id: number) => void;
}

export const usePacientesList = ({
  pacientes,
  selectedPacienteIdProp,
  initialTabProp,
  onDeletePaciente,
}: UsePacientesListProps) => {
  const { activeTenant } = useTenant();
  const [search, setSearch] = useState('');
  const [estadoFilter, setEstadoFilter] = useState('');
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [tagFilter, setTagFilter] = useState('');
  const [sortBy, setSortBy] = useState<'nombre' | 'reciente' | 'edad' | 'mora'>('reciente');
  const [viewMode, setViewMode] = useState<'list' | 'cards'>(
    activeTenant?.vistaPredeterminada === 'cards' ? 'cards' : 'list'
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  useEffect(() => {
    if (activeTenant?.vistaPredeterminada) {
      setViewMode(activeTenant.vistaPredeterminada === 'cards' ? 'cards' : 'list');
    }
  }, [activeTenant?.vistaPredeterminada]);

  // Modales y navegación a la ficha
  const [fichaTab, setFichaTab] = useState<PacientesFichaTab>(initialTabProp || 'citas');

  const [selectedPaciente, setSelectedPaciente] = useState<Paciente | null>(() => {
    if (selectedPacienteIdProp) {
      return pacientes.find((p) => p.id === selectedPacienteIdProp) || null;
    }
    return null;
  });
  const [editingPaciente, setEditingPaciente] = useState<Paciente | null>(null);
  const [deletingPaciente, setDeletingPaciente] = useState<Paciente | null>(null);

  useEffect(() => {
    if (initialTabProp) {
      setFichaTab(initialTabProp);
    }
  }, [initialTabProp]);

  useEffect(() => {
    if (selectedPacienteIdProp) {
      const found = pacientes.find((p) => p.id === selectedPacienteIdProp);
      if (found) {
        setSelectedPaciente(found);
        if (initialTabProp) {
          setFichaTab(initialTabProp);
        }
      }
    }
  }, [selectedPacienteIdProp, initialTabProp, pacientes]);

  // Estadísticas rápidas
  const countActivos = pacientes.filter((p) => p.est === 'Activo').length;
  const countMorosos = pacientes.filter((p) => p.est === 'Moroso').length;
  const countInactivos = pacientes.filter((p) => p.est === 'Inactivo').length;
  const countFavs = pacientes.filter((p) => p.fav).length;

  // Filtrado
  const filteredPacientes = pacientes.filter((p) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        p.nom.toLowerCase().includes(q) ||
        p.doc.includes(q) ||
        p.mail.toLowerCase().includes(q) ||
        p.tel.includes(q) ||
        p.dir.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (estadoFilter && p.est !== estadoFilter) return false;
    if (onlyFavs && !p.fav) return false;
    if (tagFilter && !p.tags.includes(tagFilter)) return false;
    return true;
  });

  // Ordenamiento
  const sortedPacientes = [...filteredPacientes].sort((a, b) => {
    switch (sortBy) {
      case 'nombre':
        return a.nom.localeCompare(b.nom);
      case 'reciente':
        return b.id - a.id;
      case 'edad':
        return b.edad - a.edad;
      case 'mora':
        if (a.est === 'Moroso' && b.est !== 'Moroso') return -1;
        if (a.est !== 'Moroso' && b.est === 'Moroso') return 1;
        return a.nom.localeCompare(b.nom);
      default:
        return 0;
    }
  });

  const paginatedPacientes = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedPacientes.slice(start, start + pageSize);
  }, [sortedPacientes, currentPage, pageSize]);

  const exportPacientesToCSV = () => {
    const headers = [
      'ID_HC',
      'Nombre',
      'TipoDoc',
      'Documento',
      'Edad',
      'Sexo',
      'Telefono',
      'Email',
      'Direccion',
      'Estado',
      'Etiquetas',
    ];
    const rows = sortedPacientes.map((p) => [
      `HC-${p.id.toString().padStart(5, '0')}`,
      `"${p.nom.replace(/"/g, '""')}"`,
      p.tipo,
      p.doc,
      p.edad,
      p.sex,
      p.tel,
      p.mail,
      `"${p.dir.replace(/"/g, '""')}"`,
      p.est,
      `"${p.tags.join(', ')}"`,
    ]);
    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `Directorio_Pacientes_Dental_FC_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetFilters = () => {
    setSearch('');
    setEstadoFilter('');
    setOnlyFavs(false);
    setTagFilter('');
    setSortBy('reciente');
  };

  const handleConfirmDelete = () => {
    if (deletingPaciente && onDeletePaciente) {
      onDeletePaciente(deletingPaciente.id);
    }
    setDeletingPaciente(null);
  };

  return {
    search,
    setSearch,
    estadoFilter,
    setEstadoFilter,
    onlyFavs,
    setOnlyFavs,
    tagFilter,
    setTagFilter,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    fichaTab,
    setFichaTab,
    selectedPaciente,
    setSelectedPaciente,
    editingPaciente,
    setEditingPaciente,
    deletingPaciente,
    setDeletingPaciente,
    countActivos,
    countMorosos,
    countInactivos,
    countFavs,
    sortedPacientes,
    paginatedPacientes,
    exportPacientesToCSV,
    handleResetFilters,
    handleConfirmDelete,
  };
};

