# Transport Service Manager - MVP

Sistema de gestión de servicios de transporte construido con Next.js, TypeScript y PostgreSQL.

## Descripción

Aplicación web completa para gestionar servicios de transporte, con funcionalidades de:
- Administración de catálogos maestros (clientes, conductores, vehículos, categorías, medios de pago)
- Registro y listado de servicios
- Reportes estadísticos basados en vistas de base de datos
- Cálculo automático de valores mediante procedimientos almacenados y triggers

## Tecnologías

- **Frontend + Backend**: Next.js 16 con App Router
- **Lenguaje**: TypeScript
- **ORM**: Prisma
- **Base de datos**: PostgreSQL (local o Supabase)
- **Estilos**: Tailwind CSS

## Estructura del Proyecto

```
transport_service_manager/
├── app/
│   ├── api/                    # Route handlers (backend)
│   │   ├── clientes/
│   │   ├── conductores/
│   │   ├── vehiculos/
│   │   ├── categorias-servicio/
│   │   ├── medios-pago/
│   │   ├── servicios/
│   │   ├── reportes/
│   │   └── generos/
│   ├── catalogos/              # Páginas de CRUD
│   │   ├── clientes/
│   │   ├── conductores/
│   │   └── vehiculos/
│   ├── servicios/              # Módulo de servicios
│   │   ├── registrar/
│   │   └── listado/
│   ├── reportes/               # Módulo de reportes
│   │   └── top-clientes/
│   ├── components/             # Componentes reutilizables
│   ├── lib/                    # Utilidades (cliente Prisma)
│   └── layout.tsx              # Layout principal
├── prisma/
│   └── schema.prisma           # Schema de base de datos
└── .env                        # Variables de entorno
```

## Configuración

### 1. Variables de Entorno

Edita el archivo `.env` con las credenciales de tu base de datos:

```bash
# Para PostgreSQL local
DATABASE_URL="postgresql://usuario:password@localhost:5432/nombre_bd"

# Para Supabase (cuando migres)
# DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres"
```

### 2. Instalación

```bash
# Instalar dependencias
npm install

# Generar cliente de Prisma
npx prisma generate
```

### 3. Base de Datos

La aplicación asume que ya tienes una base de datos PostgreSQL con:

- **Tablas**: genero, cliente, conductor, marca, tipo_servicio, vehiculo, categoria_servicio, medio_pago, servicio
- **Vistas**: vista_valores_servicios, vista_servicios_por_mes, vista_clientes_servicios, vista_valores_por_pago
- **Procedimientos**: registrar_servicio, actualizar_tarifa_categoria
- **Trigger**: trg_calcular_valores_servicio

Si no tienes los procedimientos y vistas, deberás crearlos manualmente según tu esquema.

### 4. Ejecutar en Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Funcionalidades Implementadas

### 1. Módulo de Catálogos

Cada catálogo tiene un CRUD completo:

- **Clientes**: `/catalogos/clientes`
  - Crear, editar, eliminar
  - Incluye género

- **Conductores**: Similar a clientes
- **Vehículos**: Incluye marca y tipo de servicio
- **Categorías de Servicio**: Al modificar la tarifa, llama a `actualizar_tarifa_categoria`
- **Medios de Pago**: CRUD simple

### 2. Módulo de Servicios

- **Registrar Servicio**: `/servicios/registrar`
  - Formulario completo con todos los campos necesarios
  - Llama al procedimiento almacenado `registrar_servicio`
  - El trigger calcula automáticamente el `valor_total`

- **Listado de Servicios**: `/servicios/listado`
  - Tabla completa con todos los datos
  - Filtros por: fecha, tipo de servicio, medio de pago, cliente
  - Muestra valor base, tarifa adicional y valor total

### 3. Módulo de Reportes

- **Top Clientes**: `/reportes/top-clientes`
  - Consulta la vista `vista_clientes_servicios`
  - Permite filtrar por top N
  - Muestra clientes ordenados por cantidad de servicios

Los demás reportes tienen endpoints implementados en:
- `/api/reportes/valores-servicios`
- `/api/reportes/servicios-por-mes`
- `/api/reportes/valores-por-pago`

## Endpoints API (Route Handlers)

### Clientes
- `GET /api/clientes` - Listar todos
- `POST /api/clientes` - Crear
- `GET /api/clientes/[id]` - Obtener uno
- `PUT /api/clientes/[id]` - Actualizar
- `DELETE /api/clientes/[id]` - Eliminar

### Conductores, Vehículos, Categorías, Medios de Pago
Similar estructura a Clientes

### Servicios
- `GET /api/servicios` - Listar con filtros opcionales
- `POST /api/servicios` - Registrar (llama a procedimiento almacenado)

### Reportes
- `GET /api/reportes/valores-servicios`
- `GET /api/reportes/servicios-por-mes`
- `GET /api/reportes/clientes-servicios?limit=N`
- `GET /api/reportes/valores-por-pago`

### Combos/Auxiliares
- `GET /api/generos`
- `GET /api/marcas`
- `GET /api/tipos-servicio`

## Características Técnicas

### Backend

- **Route Handlers de Next.js**: Todo el backend está dentro de `app/api/`
- **Prisma Client**: Gestión de base de datos con tipos seguros
- **Procedimientos Almacenados**: Llamadas con `$executeRaw`
- **Vistas**: Consultas con `$queryRaw`

### Frontend

- **React Server Components y Client Components**: Uso apropiado según necesidad
- **Tailwind CSS**: Estilos utility-first
- **Formularios controlados**: Estado con `useState`
- **Fetch API**: Comunicación con el backend

### Convenciones de Código

- **Nombres de variables/funciones**: Inglés, camelCase
- **Nombres de componentes**: PascalCase
- **Comentarios**: Español, estilo directo y claro
- **Ejemplo**: `// aca valido que el cliente tenga los campos requeridos`

## Próximos Pasos (Expansión del MVP)

Para completar todas las páginas:

1. **Crear páginas de catálogos faltantes**:
   - `/catalogos/conductores/page.tsx` (similar a clientes)
   - `/catalogos/vehiculos/page.tsx`
   - `/catalogos/categorias/page.tsx`
   - `/catalogos/medios-pago/page.tsx`

2. **Crear páginas de reportes faltantes**:
   - `/reportes/valores-servicios/page.tsx`
   - `/reportes/servicios-mes/page.tsx`
   - `/reportes/valores-pago/page.tsx`

Todas estas páginas pueden seguir la misma estructura que los ejemplos ya creados:
- Clientes (para CRUDs)
- Top Clientes (para reportes)

## Migración a Supabase

Cuando estés listo para migrar a Supabase:

1. Crea un proyecto en Supabase
2. Copia la connection string de Supabase
3. Actualiza el `.env`:
   ```
   DATABASE_URL="postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres"
   ```
4. Ejecuta tus migraciones o scripts SQL en Supabase
5. No hay cambios de código necesarios

## Notas Importantes

- Los valores totales de servicios NO se calculan en el código
- Se usa el procedimiento `registrar_servicio` y el trigger `trg_calcular_valores_servicio`
- Al actualizar la tarifa de una categoría, se llama a `actualizar_tarifa_categoria` que recalcula los servicios existentes
- Todos los endpoints validan los datos básicos antes de insertarlos

## Soporte

Este es un MVP funcional. Para agregar más funcionalidades:
- Dashboard con estadísticas en tiempo real
- Edición de servicios
- Búsqueda avanzada
- Exportación a Excel/PDF
- Autenticación de usuarios
