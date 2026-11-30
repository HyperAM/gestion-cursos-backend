# Resultados de validación de la API con Postman CLI

Este documento se genera a partir de la ejecución de la colección Postman del repositorio mediante Newman en GitHub Actions.

- **Fecha de ejecución (UTC):** 2026-11-30T02:19:44.088Z
- **Commit:** 4ff9d2cc5bb9e3eb254536188a0fd3bc26fab5d7
- **Ejecución de GitHub Actions:** https://github.com/HyperAM/gestion-cursos-backend/actions/runs/46340123126
- **Solicitudes ejecutadas:** 5
- **Aserciones aprobadas:** 9
- **Aserciones fallidas:** 0

## Detalle de solicitudes

### 1. 01 - GET - Listar cursos

- **Solicitud:** GET http://127.0.0.1:5000/api/cursos
- **Respuesta HTTP:** 200 OK
- **Duración:** 72 ms
- **Aserciones:** 3/3 aprobadas

**Cuerpo de respuesta:**

```json
[
  {
    "id": 1,
    "nombre": "Desarrollo de Aplicaciones Web",
    "docente": "Ing. Joel Barba",
    "activo": true
  },
  {
    "id": 2,
    "nombre": "Arquitectura de Software",
    "docente": "Mgs. Karina López",
    "activo": true
  },
  {
    "id": 3,
    "nombre": "Bases de Datos Avanzadas",
    "docente": "Ing. Carlos Mendoza",
    "activo": false
  }
]
```

### 2. 02 - GET - Consultar curso por id

- **Solicitud:** GET http://127.0.0.1:5000/api/cursos/1
- **Respuesta HTTP:** 200 OK
- **Duración:** 13 ms
- **Aserciones:** 2/2 aprobadas

**Cuerpo de respuesta:**

```json
{
  "id": 1,
  "nombre": "Desarrollo de Aplicaciones Web",
  "docente": "Ing. Joel Barba",
  "activo": true
}
```

### 3. 03 - POST - Crear curso

- **Solicitud:** POST http://127.0.0.1:5000/api/cursos
- **Respuesta HTTP:** 201 Created
- **Duración:** 26 ms
- **Aserciones:** 2/2 aprobadas

**Cuerpo de respuesta:**

```json
{
  "id": 4,
  "nombre": "Programación Web II",
  "docente": "Ing. Andrea Pérez",
  "activo": true
}
```

### 4. 04 - PUT - Actualizar curso

- **Solicitud:** PUT http://127.0.0.1:5000/api/cursos/4
- **Respuesta HTTP:** 204 No Content
- **Duración:** 4 ms
- **Aserciones:** 1/1 aprobadas

La operación terminó sin contenido en el cuerpo de respuesta.

### 5. 05 - DELETE - Eliminar curso

- **Solicitud:** DELETE http://127.0.0.1:5000/api/cursos/4
- **Respuesta HTTP:** 204 No Content
- **Duración:** 3 ms
- **Aserciones:** 1/1 aprobadas

La operación terminó sin contenido en el cuerpo de respuesta.

## Resultado general

La colección terminó sin solicitudes ni aserciones fallidas.
