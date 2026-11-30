using GestionCursos.Api.Models;
using GestionCursos.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace GestionCursos.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public sealed class CursosController(ICursoService cursoService) : ControllerBase
{
    private readonly ICursoService _cursoService = cursoService;

    /// <summary>Obtiene todos los cursos registrados.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<Curso>), StatusCodes.Status200OK)]
    public ActionResult<IEnumerable<Curso>> ObtenerTodos()
        => Ok(_cursoService.ObtenerTodos());

    /// <summary>Obtiene un curso usando su identificador.</summary>
    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(Curso), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public ActionResult<Curso> ObtenerPorId(int id)
    {
        var curso = _cursoService.ObtenerPorId(id);
        return curso is null ? NotFound(new { mensaje = $"No existe un curso con id {id}." }) : Ok(curso);
    }

    /// <summary>Registra un nuevo curso.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(Curso), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public ActionResult<Curso> Crear([FromBody] Curso curso)
    {
        var creado = _cursoService.Agregar(curso);
        return CreatedAtAction(nameof(ObtenerPorId), new { id = creado.Id }, creado);
    }

    /// <summary>Actualiza los datos de un curso existente.</summary>
    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public IActionResult Actualizar(int id, [FromBody] Curso curso)
    {
        if (id != curso.Id && curso.Id != 0)
            return BadRequest(new { mensaje = "El id de la ruta no coincide con el id del cuerpo." });

        return _cursoService.Actualizar(id, curso)
            ? NoContent()
            : NotFound(new { mensaje = $"No existe un curso con id {id}." });
    }

    /// <summary>Elimina un curso por su identificador.</summary>
    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public IActionResult Eliminar(int id)
        => _cursoService.Eliminar(id)
            ? NoContent()
            : NotFound(new { mensaje = $"No existe un curso con id {id}." });
}
