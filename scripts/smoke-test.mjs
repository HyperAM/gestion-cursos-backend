/**
 * Prueba de humo de los cinco endpoints requeridos.
 * Uso: node scripts/smoke-test.mjs [baseUrl]
 * Requiere que la API esté ejecutándose.
 */
import assert from 'node:assert/strict';

const baseUrl = (process.argv[2] ?? process.env.API_BASE_URL ?? 'http://localhost:5000').replace(/\/$/, '');
const request = async (path, options = {}) => fetch(`${baseUrl}${path}`, {
  ...options,
  headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers ?? {}) }
});

try {
  console.log(`Probando API: ${baseUrl}`);
  let response = await request('/api/cursos');
  assert.equal(response.status, 200);
  const initialCourses = await response.json();
  assert.ok(Array.isArray(initialCourses) && initialCourses.length >= 3);
  console.log('OK  GET /api/cursos');

  response = await request('/api/cursos/1');
  assert.equal(response.status, 200);
  const oneCourse = await response.json();
  assert.equal(oneCourse.id, 1);
  console.log('OK  GET /api/cursos/1');

  response = await request('/api/cursos', {
    method: 'POST',
    body: JSON.stringify({ id: 0, nombre: 'Prueba de Integración', docente: 'Ing. Pruebas', activo: true })
  });
  assert.equal(response.status, 201);
  const created = await response.json();
  assert.ok(created.id > 0);
  console.log(`OK  POST /api/cursos (Id ${created.id})`);

  response = await request(`/api/cursos/${created.id}`, {
    method: 'PUT',
    body: JSON.stringify({ id: 0, nombre: 'Prueba Actualizada', docente: 'Ing. Pruebas', activo: false })
  });
  assert.equal(response.status, 204);
  console.log('OK  PUT /api/cursos/{id}');

  response = await request(`/api/cursos/${created.id}`, { method: 'DELETE' });
  assert.equal(response.status, 204);
  response = await request(`/api/cursos/${created.id}`);
  assert.equal(response.status, 404);
  console.log('OK  DELETE /api/cursos/{id} y verificación 404');
  console.log('\nTodas las pruebas finalizaron correctamente.');
} catch (error) {
  console.error('\nFALLO: no se completaron las pruebas. Comprueba que la API esté iniciada.');
  console.error(error);
  process.exitCode = 1;
}
