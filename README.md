# Project Dashboard

Mini dashboard de gestión de proyectos desarrollado con Next.js, TypeScript y Tailwind CSS.

---

## 📋 Instrucciones de Instalación

### Requisitos Previos
- Node.js 18 o superior
- npm o yarn

### Pasos para Ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev

# 3. Abrir en el navegador
http://localhost:3000
```

### Comandos Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Compilar para producción
npm run start    # Ejecutar versión de producción
npm run lint     # Revisar código
```

---

## 🔧 Decisiones Técnicas

### 1. Arquitectura: API Routes + LocalStorage

**Problema identificado:** LocalStorage es una API del navegador que no existe en el servidor de Node.js donde corren los Route Handlers.

**Solución implementada:**
- Los **API Routes** (`/app/api/projects/`) existen y validan datos (cumple requisito del punto 6)
- El **cliente** maneja la persistencia en localStorage directamente (cumple requisito del punto 8)
- Flujo: Cliente → API (validación) → Cliente (localStorage)

Esta arquitectura híbrida es la única forma técnicamente viable de cumplir ambos requisitos.

### 2. Gestión de Estado

- **useState** para estado local en componentes
- Sin librerías externas (Redux, Zustand)
- Recarga de datos manual mediante funciones `load*()`

### 3. Validación

- Validación en API Routes (servidor)
- Validación HTML5 en formularios (cliente)
- Mensajes de error descriptivos en español

### 4. Componentes Reutilizables

Tres componentes base para mantener código limpio:
- `Button` - Botones con variantes (primary, secondary, success, danger)
- `Alert` - Mensajes de éxito/error
- `StatusBadge` - Badges de estado de proyectos

### 5. Tipado TypeScript

- Interfaces completas para todas las entidades
- Strict mode habilitado
- Sin uso de `any` innecesarios

### 6. UI/UX con Tailwind CSS

- Sistema de diseño consistente
- Responsive design mobile-first
- Estados visuales claros (loading, success, error)

---

## 🚀 Mejoras Futuras

### Funcionalidades
- Edición completa de proyectos existentes
- Eliminación de proyectos con modal de confirmación
- Filtros por estado (PLANNED, IN_PROGRESS, DONE)
- Ordenamiento por diferentes columnas
- Paginación para listas grandes
- Exportación de proyectos a CSV
- Dashboards con métricas y gráficos

### Técnicas
- Testing unitario (Jest/Vitest)
- Testing E2E (Playwright)
- Migración a base de datos real (PostgreSQL, MongoDB)
- Autenticación y autorización de usuarios
- API de sincronización en la nube
- Optimistic UI updates
- Debounce en búsqueda
- Server Actions de Next.js 16

### UI/UX
- Modo oscuro
- Animaciones con Framer Motion
- Drag & drop para reordenar proyectos
- Vista de tablero Kanban
- Notificaciones toast
- Accesibilidad WCAG 2.1 AA
- Internacionalización (i18n)

---

## 📁 Estructura del Proyecto

```
project-dashboard/
├── app/
│   ├── api/
│   │   └── projects/
│   │       ├── route.ts              # GET, POST /api/projects
│   │       └── [id]/route.ts         # GET, PATCH /api/projects/[id]
│   ├── projects/
│   │   ├── page.tsx                  # Lista de proyectos
│   │   ├── new/page.tsx              # Crear proyecto
│   │   └── [id]/page.tsx             # Detalle de proyecto
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Button.tsx
│   ├── Alert.tsx
│   └── StatusBadge.tsx
├── lib/
│   ├── types.ts                      # Interfaces TypeScript
│   ├── storage.ts                    # Capa de abstracción de localStorage
│   └── utils.ts                      # Funciones auxiliares
└── [archivos de configuración]
```

---

## 🛠️ Tecnologías Utilizadas

- **Framework:** Next.js 16.0.0 (App Router)
- **Lenguaje:** TypeScript 5
- **Estilos:** Tailwind CSS 4
- **React:** 19.2.3
- **Persistencia:** LocalStorage (Web Storage API)

---

## ✅ Funcionalidades Implementadas

### Requeridas
- ✅ Listado de proyectos con tabla
- ✅ Buscador por nombre o cliente
- ✅ Formulario de creación con validación
- ✅ Vista de detalle de proyecto
- ✅ Botón para marcar proyecto como DONE
- ✅ API Routes: GET/POST /api/projects, GET/PATCH /api/projects/[id]
- ✅ Persistencia en LocalStorage
- ✅ Manejo de errores con respuestas JSON
- ✅ UI limpia con Tailwind CSS

### Bonus
- ✅ Búsqueda en tiempo real
- ✅ Componentes reutilizables
- ✅ Estados de carga
- ✅ Responsive design
- ✅ Mensajes de éxito/error
- ✅ Fechas formateadas

---

