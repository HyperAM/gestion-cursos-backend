using GestionCursos.Api.Models;

namespace GestionCursos.Api.Services;

/// <summary>
/// Servicio en memoria para el alcance académico del primer parcial.
/// Los datos se reinician al detener el proceso de la API.
/// </summary>
public sealed class CursoService : ICursoService
{
    private readonly List<Curso> _cursos =
    [
        new Curso { Id = 1, Nombre = "Desarrollo de Aplicaciones Web", Docente = "Ing. Joel Barba", Activo = true },
        new Curso { Id = 2, Nombre = "Arquitectura de Software", Docente = "Mgs. Karina López", Activo = true },
        new Curso { Id = 3, Nombre = "Bases de Datos Avanzadas", Docente = "Ing. Carlos Mendoza", Activo = false }
    ];

    private int _siguienteId = 4;
    private readonly object _sync = new();

    public IReadOnlyCollection<Curso> ObtenerTodos()
    {
        lock (_sync)
        {
            return _cursos.Select(Copiar).ToList().AsReadOnly();
        }
    }

    public Curso? ObtenerPorId(int id)
    {
        lock (_sync)
        {
            var curso = _cursos.FirstOrDefault(item => item.Id == id);
            return curso is null ? null : Copiar(curso);
        }
    }

    public Curso Agregar(Curso curso)
    {
        ArgumentNullException.ThrowIfNull(curso);
        lock (_sync)
        {
            var nuevo = new Curso
            {
                Id = _siguienteId++,
                Nombre = curso.Nombre.Trim(),
                Docente = curso.Docente.Trim(),
                Activo = curso.Activo
            };
            _cursos.Add(nuevo);
            return Copiar(nuevo);
        }
    }

    public bool Actualizar(int id, Curso curso)
    {
        ArgumentNullException.ThrowIfNull(curso);
        lock (_sync)
        {
            var existente = _cursos.FirstOrDefault(item => item.Id == id);
            if (existente is null) return false;

            existente.Nombre = curso.Nombre.Trim();
            existente.Docente = curso.Docente.Trim();
            existente.Activo = curso.Activo;
            return true;
        }
    }

    public bool Eliminar(int id)
    {
        lock (_sync)
        {
            var existente = _cursos.FirstOrDefault(item => item.Id == id);
            return existente is not null && _cursos.Remove(existente);
        }
    }

    private static Curso Copiar(Curso curso) => new()
    {
        Id = curso.Id,
        Nombre = curso.Nombre,
        Docente = curso.Docente,
        Activo = curso.Activo
    };
}
