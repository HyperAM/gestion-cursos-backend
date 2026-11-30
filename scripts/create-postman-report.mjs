import fs from 'node:fs';

const source = process.argv[2] ?? '/tmp/newman-report.json';
const output = process.argv[3] ?? 'docs/RESULTADOS_POSTMAN.md';
const report = JSON.parse(fs.readFileSync(source, 'utf8'));
const executions = report.run?.executions ?? [];
const summary = report.run?.stats ?? {};
const started = report.run?.timings?.started ?? new Date().toISOString();
const lines = [
  '# Resultados de validación de la API con Postman CLI',
  '',
  'Este documento se genera a partir de la ejecución de la colección Postman del repositorio mediante Newman en GitHub Actions.',
  '',
  `- **Fecha de ejecución (UTC):** ${new Date(started).toISOString()}`,
  `- **Commit:** ${process.env.GITHUB_SHA ?? 'No disponible'}`,
  `- **Ejecución de GitHub Actions:** ${process.env.GITHUB_SERVER_URL ?? 'https://github.com'}/${process.env.GITHUB_REPOSITORY ?? 'HyperAM/gestion-cursos-backend'}/actions/runs/${process.env.GITHUB_RUN_ID ?? ''}`,
  `- **Solicitudes ejecutadas:** ${summary.requests?.total ?? executions.length}`,
  `- **Aserciones aprobadas:** ${summary.assertions?.passed ?? 0}`,
  `- **Aserciones fallidas:** ${summary.assertions?.failed ?? 0}`,
  '',
  '## Detalle de solicitudes',
  ''
];

for (const [index, execution] of executions.entries()) {
  const request = execution.request ?? {};
  const response = execution.response;
  const method = request.method ?? 'N/D';
  const url = request.url?.raw ?? request.url ?? 'N/D';
  const status = response ? `${response.code} ${response.status}` : 'Sin respuesta';
  const assertions = execution.assertions ?? [];
  const failed = assertions.filter(item => item.error);
  const bodyText = response?.stream?.toString?.() ?? '';
  let body = '';
  try {
    body = response?.body ?? '';
    if (typeof body === 'string' && body.length > 0) {
      try { body = JSON.stringify(JSON.parse(body), null, 2); } catch { /* conservar texto */ }
    }
  } catch {
    body = '';
  }

  lines.push(`### ${index + 1}. ${execution.item?.name ?? method + ' ' + url}`, '');
  lines.push(`- **Solicitud:** ${method} ${url}`);
  lines.push(`- **Respuesta HTTP:** ${status}`);
  lines.push(`- **Duración:** ${response?.responseTime ?? 'N/D'} ms`);
  lines.push(`- **Aserciones:** ${assertions.length - failed.length}/${assertions.length} aprobadas`);
  if (failed.length) {
    for (const item of failed) lines.push(`- **Fallo:** ${item.assertion ?? item.error?.message ?? 'Aserción fallida'}`);
  }
  if (body) {
    lines.push('', '**Cuerpo de respuesta:**', '', '```json', String(body).slice(0, 12000), '```');
  } else if (response?.code === 204) {
    lines.push('', 'La operación terminó sin contenido en el cuerpo de respuesta.');
  }
  lines.push('');
}

const requestFailures = summary.requests?.failed ?? 0;
const assertionFailures = summary.assertions?.failed ?? 0;
lines.push('## Resultado general', '');
lines.push(requestFailures === 0 && assertionFailures === 0
  ? 'La colección terminó sin solicitudes ni aserciones fallidas.'
  : 'La ejecución reportó incidencias. Revisar el detalle anterior y el registro de GitHub Actions.');
lines.push('');
fs.mkdirSync(new URL('.', `file://${process.cwd()}/${output}`).pathname, { recursive: true });
fs.writeFileSync(output, lines.join('\n'), 'utf8');
console.log(`Informe generado en ${output}`);
