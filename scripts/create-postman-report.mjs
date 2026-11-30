import fs from 'node:fs';

const source = process.argv[2] ?? '/tmp/newman-report.json';
const output = process.argv[3] ?? 'docs/RESULTADOS_POSTMAN.md';
const report = JSON.parse(fs.readFileSync(source, 'utf8'));
const executions = report.run?.executions ?? [];
const summary = report.run?.stats ?? {};
const allAssertions = executions.flatMap(execution => execution.assertions ?? []);
const assertionsPassed = allAssertions.filter(item => !item.error).length;
const assertionsFailed = allAssertions.length - assertionsPassed;
const started = report.run?.timings?.started ?? new Date().toISOString();

function formatUrl(value) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return 'N/D';
  if (typeof value.raw === 'string') return value.raw;
  const protocol = value.protocol ?? 'http';
  const host = Array.isArray(value.host) ? value.host.join('.') : (value.host ?? '');
  const port = value.port ? `:${value.port}` : '';
  const path = Array.isArray(value.path) ? value.path.join('/') : (value.path ?? '');
  const query = Array.isArray(value.query) && value.query.length
    ? '?' + value.query.map(item => `${encodeURIComponent(item.key)}=${encodeURIComponent(item.value ?? '')}`).join('&')
    : '';
  return host ? `${protocol}://${host}${port}/${path}${query}` : 'N/D';
}

function responseBody(response) {
  const stream = response?.stream;
  if (stream?.type === 'Buffer' && Array.isArray(stream.data)) {
    return Buffer.from(stream.data).toString('utf8');
  }
  if (typeof stream === 'string') return stream;
  if (typeof response?.body === 'string') return response.body;
  return '';
}
const lines = [
  '# Resultados de validación de la API con Postman CLI',
  '',
  'Este documento se genera a partir de la ejecución de la colección Postman del repositorio mediante Newman en GitHub Actions.',
  '',
  `- **Fecha de ejecución (UTC):** ${new Date(started).toISOString()}`,
  `- **Commit:** ${process.env.GITHUB_SHA ?? 'No disponible'}`,
  `- **Ejecución de GitHub Actions:** ${process.env.GITHUB_SERVER_URL ?? 'https://github.com'}/${process.env.GITHUB_REPOSITORY ?? 'HyperAM/gestion-cursos-backend'}/actions/runs/${process.env.GITHUB_RUN_ID ?? ''}`,
  `- **Solicitudes ejecutadas:** ${summary.requests?.total ?? executions.length}`,
  `- **Aserciones aprobadas:** ${assertionsPassed}`,
  `- **Aserciones fallidas:** ${assertionsFailed}`,
  '',
  '## Detalle de solicitudes',
  ''
];

for (const [index, execution] of executions.entries()) {
  const request = execution.request ?? {};
  const response = execution.response;
  const method = request.method ?? 'N/D';
  const url = formatUrl(request.url);
  const status = response ? `${response.code} ${response.status}` : 'Sin respuesta';
  const assertions = execution.assertions ?? [];
  const failed = assertions.filter(item => item.error);
  let body = responseBody(response);
  if (typeof body === 'string' && body.length > 0) {
    try { body = JSON.stringify(JSON.parse(body), null, 2); } catch { /* conservar texto */ }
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
const assertionFailures = assertionsFailed;
lines.push('## Resultado general', '');
lines.push(requestFailures === 0 && assertionFailures === 0
  ? 'La colección terminó sin solicitudes ni aserciones fallidas.'
  : 'La ejecución reportó incidencias. Revisar el detalle anterior y el registro de GitHub Actions.');
lines.push('');
fs.mkdirSync(new URL('.', `file://${process.cwd()}/${output}`).pathname, { recursive: true });
fs.writeFileSync(output, lines.join('\n'), 'utf8');
console.log(`Informe generado en ${output}`);
