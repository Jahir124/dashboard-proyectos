import { ProjectStatus } from './types';

export const validateProject = (data: any): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    errors.push('El nombre del proyecto es requerido');
  }

  if (!data.client || typeof data.client !== 'string' || data.client.trim().length === 0) {
    errors.push('El cliente es requerido');
  }

  if (!data.status || !['PLANNED', 'IN_PROGRESS', 'DONE'].includes(data.status)) {
    errors.push('El estado debe ser PLANNED, IN_PROGRESS o DONE');
  }

  if (data.description && typeof data.description !== 'string') {
    errors.push('La descripción debe ser texto');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export const getStatusLabel = (status: ProjectStatus): string => {
  const labels: Record<ProjectStatus, string> = {
    PLANNED: 'Planificado',
    IN_PROGRESS: 'En Progreso',
    DONE: 'Completado',
  };
  return labels[status];
};

export const getStatusColor = (status: ProjectStatus): string => {
  const colors: Record<ProjectStatus, string> = {
    PLANNED: 'bg-blue-100 text-blue-800',
    IN_PROGRESS: 'bg-yellow-100 text-yellow-800',
    DONE: 'bg-green-100 text-green-800',
  };
  return colors[status];
};