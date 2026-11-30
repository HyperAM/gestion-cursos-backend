using System.ComponentModel.DataAnnotations;

namespace GestionCursos.Api.Models;

public sealed class Curso
{
    public int Id { get; set; }

    [Required(ErrorMessage = "El nombre del curso es obligatorio.")]
    [StringLength(100, MinimumLength = 3, ErrorMessage = "El nombre debe tener entre 3 y 100 caracteres.")]
    public string Nombre { get; set; } = string.Empty;

    [Required(ErrorMessage = "El docente es obligatorio.")]
    [StringLength(100, MinimumLength = 3, ErrorMessage = "El docente debe tener entre 3 y 100 caracteres.")]
    public string Docente { get; set; } = string.Empty;

    public bool Activo { get; set; } = true;
}
