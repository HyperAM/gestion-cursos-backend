using GestionCursos.Api.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "API de Gestión de Cursos",
        Version = "v1",
        Description = "API REST para consultar y administrar cursos académicos."
    });
});

// Una única instancia mantiene los cursos en memoria durante la vida del proceso.
builder.Services.AddSingleton<ICursoService, CursoService>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendAngular", policy =>
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("FrontendAngular");
app.MapControllers();
app.Run();
