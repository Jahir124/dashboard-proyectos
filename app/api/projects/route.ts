import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/lib/storage';
import { validateProject } from '@/lib/utils';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');

    let projects;
    
    if (query) {
      projects = storage.searchProjects(query);
    } else {
      projects = storage.getProjects();
    }

    return NextResponse.json({
      success: true,
      data: projects,
      count: projects.length,
    });
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error al obtener los proyectos' 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const validation = validateProject(body);
    
    if (!validation.valid) {
      return NextResponse.json(
        { 
          success: false, 
          errors: validation.errors 
        },
        { status: 400 }
      );
    }

    const project = storage.createProject(body);

    return NextResponse.json(
      {
        success: true,
        data: project,
        message: 'Proyecto creado exitosamente',
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error al crear el proyecto' 
      },
      { status: 500 }
    );
  }
}