# Arquitectura del Proyecto - Transport Service Manager

## Stack Tecnológico

```
┌─────────────────────────────────────────┐
│         Next.js 16 App Router           │
│  (Frontend + Backend en mismo proyecto) │
└─────────────────────────────────────────┘
                    │
        ┌───────────┴───────────┐
        │                       │
    Frontend              Backend (API Routes)
        │                       │
  React Components        Route Handlers
  Tailwind CSS           Prisma Client
        │                       │
        └───────────┬───────────┘
                    │
            ┌───────▼────────┐
            │   PostgreSQL    │
            │  (Local/Supabase)│
            └─────────────────┘
```

## Flujo de Datos

### 1. Lectura de Datos (Ejemplo: Listar Clientes)

```
Usuario → Página (/catalogos/clientes)
         ↓
    useEffect fetch('/api/clientes')
         ↓
    Route Handler (GET /api/clientes/route.ts)
         ↓
    prisma.cliente.findMany()
         ↓
    PostgreSQL
         ↓
    JSON Response
         ↓
    useState actualiza UI
```

### 2. Escritura de Datos (Ejemplo: Registrar Servicio)

```
Usuario → Formulario (/servicios/registrar)
         ↓
    onSubmit → fetch('/api/servicios', {method: 'POST'})
         ↓
    Route Handler (POST /api/servicios/route.ts)
         ↓
    prisma.$executeRaw (CALL registrar_servicio(...))
         ↓
    PostgreSQL ejecuta procedimiento
         ↓
    Trigger calcula valor_total automáticamente
         ↓
    Response 201 Created
         ↓
    redirect('/servicios/listado')
```

### 3. Reportes (Ejemplo: Top Clientes)

```
Usuario → Página (/reportes/top-clientes)
         ↓
    fetch('/api/reportes/clientes-servicios?limit=10')
         ↓
    Route Handler
         ↓
    prisma.$queryRaw (SELECT * FROM vista_clientes_servicios)
         ↓
    PostgreSQL devuelve datos de la vista
         ↓
    JSON Response
         ↓
    Renderiza tabla con datos
```

## Estructura de Carpetas Detallada

```
transport_service_manager/
│
├── app/                              # Raíz de la aplicación Next.js
│   │
│   ├── api/                          # Backend (Route Handlers)
│   │   ├── clientes/
│   │   │   ├── route.ts             # GET (listar), POST (crear)
│   │   │   └── [id]/
│   │   │       └── route.ts         # GET, PUT, DELETE (uno)
│   │   ├── conductores/             # Igual estructura que clientes
│   │   ├── vehiculos/               # Igual estructura que clientes
│   │   ├── categorias-servicio/     # + llama a procedimiento en PUT
│   │   ├── medios-pago/
│   │   ├── generos/                 # Solo GET (combo)
│   │   ├── marcas/                  # Solo GET (combo)
│   │   ├── tipos-servicio/          # Solo GET (combo)
│   │   ├── servicios/
│   │   │   └── route.ts             # GET (con filtros), POST (procedimiento)
│   │   └── reportes/
│   │       ├── valores-servicios/
│   │       ├── servicios-por-mes/
│   │       ├── clientes-servicios/
│   │       └── valores-por-pago/
│   │
│   ├── catalogos/                    # Páginas de administración
│   │   ├── clientes/
│   │   │   └── page.tsx             # CRUD completo de clientes
│   │   ├── conductores/             # (pendiente, similar a clientes)
│   │   ├── vehiculos/               # (pendiente, similar a clientes)
│   │   ├── categorias/              # (pendiente)
│   │   └── medios-pago/             # (pendiente)
│   │
│   ├── servicios/
│   │   ├── registrar/
│   │   │   └── page.tsx             # Formulario de registro
│   │   └── listado/
│   │       └── page.tsx             # Tabla con filtros
│   │
│   ├── reportes/
│   │   └── top-clientes/
│   │       └── page.tsx             # Ejemplo de reporte
│   │
│   ├── components/
│   │   └── Navbar.tsx               # Navegación principal
│   │
│   ├── lib/
│   │   └── prisma.ts                # Cliente singleton de Prisma
│   │
│   ├── layout.tsx                   # Layout raíz con Navbar
│   ├── page.tsx                     # Página de inicio (dashboard)
│   └── globals.css                  # Estilos globales (Tailwind)
│
├── prisma/
│   └── schema.prisma                # Schema de base de datos
│
├── .env                             # Variables de entorno (no en git)
├── .env.example                     # Plantilla de variables
├── prisma.config.ts                 # Configuración de Prisma
├── package.json
├── tsconfig.json
├── INSTRUCCIONES.md                 # Guía de uso
├── ARQUITECTURA.md                  # Este archivo
└── database-procedures-example.sql  # SQL de referencia
```

## Convenciones de Código

### Nombres

| Tipo | Convención | Ejemplo |
|------|-----------|---------|
| Variables | camelCase (inglés) | `clienteData`, `totalServicios` |
| Funciones | camelCase (inglés) | `loadClientes()`, `handleSubmit()` |
| Componentes | PascalCase (inglés) | `ClientesPage`, `Navbar` |
| Archivos componentes | PascalCase | `Navbar.tsx` |
| Archivos route | kebab-case | `categorias-servicio/` |
| Comentarios | Español | `// aca valido los datos` |

### Estilo de Comentarios

```typescript
// BIEN: directo, claro, sin formalismo excesivo
// aca traigo todos los clientes con su genero incluido
const clientes = await prisma.cliente.findMany({
  include: { genero: true }
})

// EVITAR: demasiado formal o técnico
// Realiza una consulta a la base de datos mediante el ORM...

// EVITAR: demasiado informal
// jaja esto trae los clientes re loco
```

## Patrones de Diseño

### 1. Server vs Client Components

```typescript
// Server Component (por defecto en App Router)
// - Puede hacer fetch directo a DB
// - NO puede usar hooks como useState, useEffect
export default async function ServerPage() {
  const data = await prisma.cliente.findMany()
  return <div>{data.length} clientes</div>
}

// Client Component (con 'use client')
// - Puede usar hooks
// - Hace fetch a las API routes
'use client'
export default function ClientPage() {
  const [data, setData] = useState([])
  useEffect(() => {
    fetch('/api/clientes').then(r => r.json()).then(setData)
  }, [])
  return <div>{data.length} clientes</div>
}
```

### 2. Route Handlers Pattern

```typescript
// app/api/[recurso]/route.ts
export async function GET() {
  // Listar todos
  const items = await prisma.[recurso].findMany()
  return NextResponse.json(items)
}

export async function POST(request: NextRequest) {
  // Crear nuevo
  const body = await request.json()
  const item = await prisma.[recurso].create({ data: body })
  return NextResponse.json(item, { status: 201 })
}

// app/api/[recurso]/[id]/route.ts
export async function GET(req, { params }) {
  // Obtener uno
  const { id } = await params
  const item = await prisma.[recurso].findUnique({ where: { id } })
  return NextResponse.json(item)
}

export async function PUT(req, { params }) {
  // Actualizar
  const { id } = await params
  const body = await req.json()
  const item = await prisma.[recurso].update({ where: { id }, data: body })
  return NextResponse.json(item)
}

export async function DELETE(req, { params }) {
  // Eliminar
  const { id } = await params
  await prisma.[recurso].delete({ where: { id } })
  return NextResponse.json({ message: 'Eliminado' })
}
```

### 3. CRUD Page Pattern

Cada página de CRUD sigue este patrón:

```typescript
'use client'
export default function CRUDPage() {
  // Estado
  const [items, setItems] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({ /* campos */ })

  // Carga inicial
  useEffect(() => { loadData() }, [])

  // Funciones
  const loadData = async () => { /* fetch */ }
  const handleSubmit = async (e) => { /* POST o PUT */ }
  const handleDelete = async (id) => { /* DELETE */ }
  const handleEdit = (item) => { /* setFormData, setShowModal */ }

  // Render
  return (
    <>
      <div>Tabla con botones Editar/Eliminar</div>
      {showModal && <div>Modal con formulario</div>}
    </>
  )
}
```

## Interacción con Base de Datos

### Operaciones Comunes con Prisma

```typescript
// Buscar todos con relaciones
const clientes = await prisma.cliente.findMany({
  include: { genero: true },
  orderBy: { id_cliente: 'desc' }
})

// Buscar uno
const cliente = await prisma.cliente.findUnique({
  where: { id_cliente: 1 }
})

// Crear
const nuevo = await prisma.cliente.create({
  data: { nombre: 'Juan', apellido: 'Pérez', id_genero: 1 }
})

// Actualizar
const actualizado = await prisma.cliente.update({
  where: { id_cliente: 1 },
  data: { telefono: '123456' }
})

// Eliminar
await prisma.cliente.delete({
  where: { id_cliente: 1 }
})

// Query raw (para vistas)
const datos = await prisma.$queryRaw`
  SELECT * FROM vista_clientes_servicios
`

// Ejecutar procedimiento
await prisma.$executeRaw`
  CALL registrar_servicio(${origen}, ${destino}, ...)
`
```

## Seguridad y Validación

### Backend (Route Handlers)

```typescript
// Validar campos requeridos
if (!nombre || !apellido) {
  return NextResponse.json(
    { error: 'Faltan campos requeridos' },
    { status: 400 }
  )
}

// Try-catch para errores
try {
  const data = await prisma.cliente.create({ data: body })
  return NextResponse.json(data, { status: 201 })
} catch (error) {
  console.error('Error:', error)
  return NextResponse.json(
    { error: 'Error al crear el cliente' },
    { status: 500 }
  )
}
```

### Frontend (Formularios)

```tsx
// Usar atributos HTML de validación
<input
  type="text"
  required
  minLength={3}
  value={formData.nombre}
  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
/>

// Validar antes de enviar
const handleSubmit = async (e) => {
  e.preventDefault()

  if (!formData.nombre.trim()) {
    alert('El nombre es requerido')
    return
  }

  // Continuar con el fetch...
}
```

## Próximas Mejoras Sugeridas

1. **Componentes reutilizables**: Crear `Table`, `Modal`, `Form` genéricos
2. **Manejo de errores**: Toast notifications en lugar de `alert()`
3. **Loading states**: Spinners y skeletons
4. **Paginación**: Para tablas grandes
5. **Autenticación**: NextAuth.js
6. **Validación avanzada**: Zod + React Hook Form
7. **Tests**: Jest + React Testing Library
8. **Documentación API**: Swagger/OpenAPI

## Contacto y Soporte

Este proyecto es un MVP. Para expandirlo, revisa:
- [Documentación de Next.js](https://nextjs.org/docs)
- [Documentación de Prisma](https://www.prisma.io/docs)
- [Documentación de Tailwind CSS](https://tailwindcss.com/docs)
