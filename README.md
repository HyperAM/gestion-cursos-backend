# API de Gestión de Cursos

Backend del proyecto integrador del primer parcial de Desarrollo de Aplicaciones Web Avanzado. Está desarrollado con ASP.NET Core Web API sobre .NET 8 y utiliza una colección en memoria, de acuerdo con el alcance solicitado para esta fase.

## Información académica

- **Universidad:** Universidad de Guayaquil
- **Carrera:** Ingeniería en Software
- **Nivel:** Séptimo semestre
- **Curso:** SOF-S-NO-7-4
- **Docente:** Ing. Joel Barba
- **Integrantes:** Ariel Alejandro Mera Cedeño y Ángel Geovanny Cedeño Medina

## Estructura

```text
GestionCursos.Api/
├── Controllers/
│   └── CursosController.cs
├── Models/
│   └── Curso.cs
├── Services/
│   ├── ICursoService.cs
│   └── CursoService.cs
├── Properties/
│   └── launchSettings.json
├── Program.cs
├── appsettings.json
└── GestionCursos.Api.csproj
```

## Requisitos

- .NET 8 SDK

## Ejecución local

Desde la carpeta raíz del repositorio:

```bash
cd GestionCursos.Api
dotnet restore
dotnet run
```

La configuración de lanzamiento utiliza `http://localhost:5000`. En entorno de desarrollo, Swagger está disponible en `http://localhost:5000/swagger`.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/cursos` | Obtiene todos los cursos |
| GET | `/api/cursos/{id}` | Obtiene un curso por identificador |
| POST | `/api/cursos` | Registra un curso |
| PUT | `/api/cursos/{id}` | Actualiza un curso |
| DELETE | `/api/cursos/{id}` | Elimina un curso |

## Modelo Curso

La entidad contiene las propiedades `Id`, `Nombre`, `Docente` y `Activo`. Las validaciones de nombre y docente establecen una longitud de 3 a 100 caracteres.

## Datos y alcance

El servicio inicia con tres cursos y mantiene los cambios en memoria durante la ejecución del proceso. Los registros se reinician al detener la API. En esta fase no se utiliza SQL Server, Entity Framework Core, autenticación ni conexión HTTP desde Angular.

## Repositorio relacionado

Frontend Angular: https://github.com/HyperAM/gestion-cursos-frontend


## Validación con Postman

La colección Postman está en `postman/GestionCursos.postman_collection.json`. El flujo de GitHub Actions **Postman API Integration** inicia temporalmente la API, ejecuta la colección con Newman y publica el registro derivado de esa ejecución en [docs/RESULTADOS_POSTMAN.md](docs/RESULTADOS_POSTMAN.md).

La ejecución también conserva un artefacto con el reporte JSON de Newman y el registro de inicio de la API en la sección Actions del repositorio.
