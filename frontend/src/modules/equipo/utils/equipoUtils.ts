export const getDoctorInitials = (nombre: string): string => {
  return nombre
    .replace(/^(Dr\.|Dra\.)\s*/, '')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');
};

export interface SpecialtyStyle {
  gradient: string;
  accent: string;
  pillClass: string;
}

export const getSpecialtyColor = (esp: string): SpecialtyStyle => {
  switch (esp) {
    case 'Rehabilitación Oral':
      return {
        gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
        accent: 'var(--primary)',
        pillClass: 'esp-blue',
      };
    case 'Odontología General':
      return {
        gradient: 'linear-gradient(135deg, #0d9488, #0f766e)',
        accent: '#0d9488',
        pillClass: 'esp-teal',
      };
    case 'Endodoncia':
      return {
        gradient: 'linear-gradient(135deg, #4f46e5, #4338ca)',
        accent: '#4f46e5',
        pillClass: 'esp-indigo',
      };
    case 'Ortodoncia':
      return {
        gradient: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
        accent: '#7c3aed',
        pillClass: 'esp-purple',
      };
    case 'Implantología':
      return {
        gradient: 'linear-gradient(135deg, #d97706, #b45309)',
        accent: '#d97706',
        pillClass: 'esp-amber',
      };
    case 'Odontopediatría':
      return {
        gradient: 'linear-gradient(135deg, #db2777, #be185d)',
        accent: '#db2777',
        pillClass: 'esp-rose',
      };
    case 'Cirugía Maxilofacial':
      return {
        gradient: 'linear-gradient(135deg, #0284c7, #0369a1)',
        accent: '#0284c7',
        pillClass: 'esp-cyan',
      };
    case 'Periodoncia':
      return {
        gradient: 'linear-gradient(135deg, #059669, #047857)',
        accent: '#059669',
        pillClass: 'esp-emerald',
      };
    default:
      return {
        gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
        accent: 'var(--primary)',
        pillClass: 'esp-blue',
      };
  }
};

export interface StatusBadgeInfo {
  badgeClass: string;
  dotClass: string;
  label: string;
}

export const getStatusBadge = (estado: string = 'Disponible'): StatusBadgeInfo => {
  switch (estado) {
    case 'Disponible':
      return {
        badgeClass: 'badge-status ok',
        dotClass: 'sdot-pulse ok',
        label: 'Disponible',
      };
    case 'En Consulta':
      return {
        badgeClass: 'badge-status info',
        dotClass: 'sdot-pulse info',
        label: 'En Consulta',
      };
    case 'En Cirugía':
      return {
        badgeClass: 'badge-status purple',
        dotClass: 'sdot-pulse purple',
        label: 'En Cirugía',
      };
    case 'En Pausa':
      return {
        badgeClass: 'badge-status warn',
        dotClass: 'sdot-pulse warn',
        label: 'En Pausa',
      };
    default:
      return {
        badgeClass: 'badge-status ok',
        dotClass: 'sdot-pulse ok',
        label: 'Disponible',
      };
  }
};

