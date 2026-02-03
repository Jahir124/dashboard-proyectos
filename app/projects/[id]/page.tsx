'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Project } from '@/lib/types';
import { storage } from '@/lib/storage';
import Button from '@/components/Button';
import StatusBadge from '@/components/StatusBadge';
import Alert from '@/components/Alert';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    loadProject();
  }, []);

  const loadProject = () => {
    try {
      const id = params.id as string;
      const foundProject = storage.getProjectById(id);

      if (foundProject) {
        setProject(foundProject);
      } else {
        setMessage({ type: 'error', text: 'Proyecto no encontrado' });
      }
    } catch (error) {
      console.error('Error loading project:', error);
      setMessage({ type: 'error', text: 'Error al cargar el proyecto' });
    } finally {
      setLoading(false);
    }
  };

  const markAsDone = () => {
    if (!project) return;

    setUpdating(true);
    try {
      const updatedProject = storage.updateProject(project.id, { status: 'DONE' });

      if (updatedProject) {
        setProject(updatedProject);
        setMessage({ type: 'success', text: 'Proyecto marcado como completado' });
      } else {
        setMessage({ type: 'error', text: 'Error al actualizar el proyecto' });
      }
    } catch (error) {
      console.error('Error updating project:', error);
      setMessage({ type: 'error', text: 'Error al actualizar el proyecto' });
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Cargando proyecto...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <p className="text-red-600 text-lg mb-4">Proyecto no encontrado</p>
          <Link href="/projects">
            <Button variant="primary">Volver a proyectos</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Link href="/projects" className="text-blue-600 hover:text-blue-800 font-medium">
          ← Volver a proyectos
        </Link>
      </div>

      {message && (
        <div className="mb-6">
          <Alert 
            type={message.type} 
            message={message.text} 
            onClose={() => setMessage(null)} 
          />
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
          <h1 className="text-3xl font-bold text-white mb-2">{project.name}</h1>
          <p className="text-blue-100">Cliente: {project.client}</p>
        </div>

        <div className="p-8 space-y-6">
          <div className="flex items-center justify-between pb-6 border-b">
            <div>
              <h2 className="text-sm font-medium text-gray-500 mb-1">Estado actual</h2>
              <StatusBadge status={project.status} />
            </div>
            {project.status !== 'DONE' && (
              <Button 
                variant="success" 
                onClick={markAsDone}
                disabled={updating}
              >
                {updating ? 'Actualizando...' : 'Marcar como Completado'}
              </Button>
            )}
          </div>

          {project.description && (
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Descripción</h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {project.description}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-6 pt-6 border-t">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Fecha de creación</h3>
              <p className="text-gray-900">{formatDate(project.createdAt)}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Última actualización</h3>
              <p className="text-gray-900">{formatDate(project.updatedAt)}</p>
            </div>
          </div>

          <div className="pt-6 border-t">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Información del Proyecto</h3>
              <dl className="space-y-2">
                <div className="flex justify-between">
                  <dt className="text-sm text-gray-600">ID:</dt>
                  <dd className="text-sm font-mono text-gray-900">{project.id}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm text-gray-600">Cliente:</dt>
                  <dd className="text-sm text-gray-900">{project.client}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}