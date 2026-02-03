import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/lib/storage';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const project = storage.getProjectById(id);

    if (!project) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Proyecto no encontrado' 
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: project,
    });
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error al obtener el proyecto' 
      },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const body = await request.json();

    const project = storage.updateProject(id, body);

    if (!project) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Proyecto no encontrado' 
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: project,
      message: 'Proyecto actualizado exitosamente',
    });
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error al actualizar el proyecto' 
      },
      { status: 500 }
    );
  }
}