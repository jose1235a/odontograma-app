import { useState, useMemo } from 'react';
import { TratamientoCatalogo } from '../../../shared/types/dental.types';
import { getInsumosParaTratamiento } from '../../../shared/data/insumosTratamientosMap';
import {
  TratamientoSortOption,
  TratamientoViewMode,
} from '../types/tratamientos.types';

interface UseTratamientosProps {
  initialTratamientos?: TratamientoCatalogo[];
  externalTratamientos?: TratamientoCatalogo[];
  onUpdateTratamientos?: React.Dispatch<React.SetStateAction<TratamientoCatalogo[]>>;
  onShowToast?: (msg: string, type?: 'ok' | 'warn' | 'err') => void;
}

export const useTratamientos = ({
  initialTratamientos = [],
  externalTratamientos,
  onUpdateTratamientos,
  onShowToast,
}: UseTratamientosProps) => {
  const [internalTratamientos, setInternalTratamientos] = useState<TratamientoCatalogo[]>(initialTratamientos);
  const tratamientos = externalTratamientos || internalTratamientos;
  const setTratamientos = onUpdateTratamientos || setInternalTratamientos;

  const [search, setSearch] = useState('');
  const [categoriaFilter, setCategoriaFilter] = useState('todas');
  const [sortBy, setSortBy] = useState<TratamientoSortOption>('default');
  const [viewMode, setViewMode] = useState<TratamientoViewMode>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TratamientoCatalogo | null>(null);

  // Formulario de tratamiento
  const [formData, setFormData] = useState<TratamientoCatalogo>({
    id: '',
    codigo_arancel: '',
    n: '',
    desc: '',
    c: 'Restauradora',
    d: 45,
    p: 150,
    color_hex: '#3B82F6',
    estado: true,
    sesiones_sugeridas: 1,
  });

  const categorias = useMemo(() => {
    return Array.from(new Set(tratamientos.map((t) => t.c)));
  }, [tratamientos]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    tratamientos.forEach((t) => {
      counts[t.c] = (counts[t.c] || 0) + 1;
    });
    return counts;
  }, [tratamientos]);

  const totalProcedimientos = tratamientos.length;
  const precioPromedio = useMemo(() => {
    if (totalProcedimientos === 0) return 0;
    return Math.round(tratamientos.reduce((acc, curr) => acc + curr.p, 0) / totalProcedimientos);
  }, [tratamientos, totalProcedimientos]);

  const duracionPromedio = useMemo(() => {
    if (totalProcedimientos === 0) return 0;
    return Math.round(tratamientos.reduce((acc, curr) => acc + curr.d, 0) / totalProcedimientos);
  }, [tratamientos, totalProcedimientos]);

  const filteredTratamientos = useMemo(() => {
    let list = tratamientos.filter((t) => {
      const q = search.toLowerCase();
      const matchesSearch =
        t.n.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        (t.codigo_arancel && t.codigo_arancel.toLowerCase().includes(q)) ||
        (t.desc && t.desc.toLowerCase().includes(q)) ||
        t.c.toLowerCase().includes(q);
      const matchesCat = categoriaFilter === 'todas' || t.c === categoriaFilter;
      return matchesSearch && matchesCat;
    });

    switch (sortBy) {
      case 'precio-desc':
        list = [...list].sort((a, b) => b.p - a.p);
        break;
      case 'precio-asc':
        list = [...list].sort((a, b) => a.p - b.p);
        break;
      case 'tiempo-desc':
        list = [...list].sort((a, b) => b.d - a.d);
        break;
      case 'tiempo-asc':
        list = [...list].sort((a, b) => a.d - b.d);
        break;
      case 'nombre-asc':
        list = [...list].sort((a, b) => a.n.localeCompare(b.n));
        break;
      default:
        break;
    }

    return list;
  }, [tratamientos, search, categoriaFilter, sortBy]);

  const paginatedTratamientos = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTratamientos.slice(start, start + pageSize);
  }, [filteredTratamientos, currentPage, pageSize]);

  const handleToggleEstado = (id: string) => {
    setTratamientos((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextState = t.estado === false;
        onShowToast?.(
          `Procedimiento "${t.n}" ${nextState ? 'habilitado' : 'pausado'} en el tarifario clínico.`
        );
        return { ...t, estado: nextState };
      })
    );
  };

  const handleOpenCreateModal = () => {
    const nextNum = tratamientos.length + 1;
    const nextCode = `T-${String(nextNum).padStart(3, '0')}`;
    const nextArancel = `TAR-REST-${String(nextNum).padStart(3, '0')}`;
    setFormData({
      id: nextCode,
      codigo_arancel: nextArancel,
      n: '',
      desc: '',
      c: 'Restauradora',
      d: 45,
      p: 150,
      color_hex: '#3B82F6',
      estado: true,
      sesiones_sugeridas: 1,
      insumos_requeridos: [],
    });
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: TratamientoCatalogo) => {
    setEditingItem(item);
    setFormData({
      id: item.id,
      codigo_arancel: item.codigo_arancel || `TAR-${item.id}`,
      n: item.n,
      desc: item.desc || '',
      c: item.c,
      d: item.d,
      p: item.p,
      color_hex: item.color_hex || '#3B82F6',
      estado: item.estado !== false,
      sesiones_sugeridas: item.sesiones_sugeridas || 1,
      insumos_requeridos: item.insumos_requeridos !== undefined
        ? [...item.insumos_requeridos]
        : [...getInsumosParaTratamiento(item.id, item.n)],
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.n.trim()) {
      onShowToast?.('Por favor ingresa el nombre del tratamiento');
      return;
    }

    if (editingItem) {
      setTratamientos((prev) =>
        prev.map((t) => (t.id === editingItem.id ? { ...formData } : t))
      );
      onShowToast?.(`Tratamiento ${formData.id} actualizado con éxito`);
    } else {
      setTratamientos((prev) => [formData, ...prev]);
      onShowToast?.(`Tratamiento "${formData.n}" registrado en el catálogo`);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm(`¿Estás seguro de dar de baja el tratamiento ${id} del catálogo clínico?`)) {
      setTratamientos((prev) => prev.filter((t) => t.id !== id));
      onShowToast?.(`Tratamiento ${id} eliminado del catálogo`);
    }
  };

  return {
    tratamientos,
    search,
    setSearch,
    categoriaFilter,
    setCategoriaFilter,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    isModalOpen,
    setIsModalOpen,
    editingItem,
    formData,
    setFormData,
    categorias,
    categoryCounts,
    totalProcedimientos,
    precioPromedio,
    duracionPromedio,
    filteredTratamientos,
    paginatedTratamientos,
    handleToggleEstado,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleSubmit,
    handleDelete,
  };
};

