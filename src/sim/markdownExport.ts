import type { GuidedPractice } from '../data/guidedPractices';

export function generatePracticeMarkdown(practice: GuidedPractice): string {
  const today = new Date().toISOString().slice(0, 10);

  const topicsRows = practice.topics
    .map((t) => `| ${t.name} | [${t.name}](${t.docPath}) |`)
    .join('\n');

  const materialsRows = practice.materials
    .map((m) => `| ${m.name} | ${m.qty} | ${m.scope} | ${m.notes} |`)
    .join('\n');

  const predictionRows = practice.predictions
    .map((p) => `| ${p.prompt} | ${p.expectedReason} |`)
    .join('\n');

  const stepsSection = practice.steps
    .map(
      (s) =>
        `### ${s.title}\n\n${s.instruction}\n\n- **Qué observar:** ${s.observe}`
    )
    .join('\n\n');

  const diagnosticsRows = practice.diagnostics
    .map((d) => `| ${d.check} | ${d.expected} | ${d.ifNot} |`)
    .join('\n');

  const errorsRows = practice.commonErrors
    .map((e) => `| ${e.symptom} | ${e.cause} | ${e.verify} | ${e.fix} |`)
    .join('\n');

  const evidenceRows = practice.evidences
    .map((ev) => `| ${ev.name} | ${ev.description} | ${ev.instrument} |`)
    .join('\n');

  const questionsBullets = practice.missionQuestions.map((q) => `- ${q}`).join('\n');
  const simVars = practice.simulationVariables.map((v) => `  - ${v}`).join('\n');
  const simObs = practice.simulationObservations.map((o) => `  - ${o}`).join('\n');
  const reflectionList = practice.reflectionQuestions.map((q) => `- ${q}`).join('\n');
  const relatedDocs = practice.topics
    .map((t) => `- [${t.name}](${t.docPath})`)
    .join('\n');

  return `# ${practice.title}

> Ruta: \`${practice.repoPath}\`

---

## Estado

- Estado: En revisión (generada desde el Simulador Electrónica Maker).
- Versión: v0.1.
- Validación: circuito y valores validados en simulación; pendiente de prueba piloto en aula.

---

## Ficha de la práctica

| Aspecto | Descripción |
|---|---|
| Nivel | ${practice.level} |
| Grados | ${practice.grades} |
| Duración estimada | ${practice.duration} |
| Modalidad | ${practice.modality} |
| Temas principales | ${practice.topics.map((t) => t.name).join(', ')} |
| Resultado de aprendizaje | ${practice.learningOutcome} |
| Conocimientos previos | ${practice.prerequisites} |
| Posición en la ruta | ${practice.positionInPath} |
| Práctica de preparación sugerida | ${practice.prepPractice} |
| Práctica de continuidad sugerida | ${practice.nextPractice} |
| Vínculo con el PNFT | ${practice.pnftLink} |

---

## Misión creativa

${practice.mission}

Preguntas para el grupo:
${questionsBullets}

---

## Inspiración

${practice.inspiration}

---

## Temas que se trabajan

| Tema | Documento del bloque |
|---|---|
${topicsRows}

### Conexión con otras prácticas

| Momento | Práctica | Qué retoma o prepara |
|---|---|---|
| Antes | ${practice.prepPractice} | Retoma conceptos y hábitos de seguridad previos. |
| Después | ${practice.nextPractice} | Prepara el siguiente reto de la ruta del nivel. |

---

## Materiales

Selección específica del inventario consolidado ([Componentes y Materiales](../../01.%20Componentes%20y%20Materiales.md)):

| Material | Cantidad | Por estación o por estudiante | Notas |
|---|---|---|---|
${materialsRows}

Sustitutos: ${practice.substitutes}

---

## Seguridad

${practice.safety}

Requisitos previos del docente: ${practice.teacherPrep}

---

## Predicción

| Predicción | Razón esperada |
|---|---|
${predictionRows}

---

## Simulación (si aplica)

- Plataforma: Simulador Interactivo Electrónica Maker (y/o Tinkercad Circuits).
- Objetivo: ${practice.learningOutcome}
- Variables que se pueden cambiar:
${simVars}
- Qué observar y registrar:
${simObs}
- Límites de la simulación: ${practice.simulationLimits}

---

## Construcción guiada

${stepsSection}

### Punto de revisión antes de energizar

- [ ] Esquema revisado por el equipo.
- [ ] Polaridad verificada.
- [ ] Resistencia adecuada instalada.
- [ ] No hay contactos que provoquen un cortocircuito.
- [ ] Fuente y componentes verificados.
- [ ] Docente o persona responsable informada.

---

## Prueba y diagnóstico

| Qué medir o comprobar | Resultado esperado | Si no ocurre |
|---|---|---|
${diagnosticsRows}

### Errores frecuentes y su diagnóstico

| Síntoma | Causa probable | Cómo comprobarlo | Corrección |
|---|---|---|---|
${errorsRows}

---

## Personalización y adaptaciones

- Opción básica: ${practice.adaptations.basic}
- Opción avanzada: ${practice.adaptations.advanced}
- Adaptación inclusiva: ${practice.adaptations.inclusive}
- Alternativa sin máquina digital: ${practice.adaptations.unplugged}

---

## Reflexión

Preguntas para el cierre:
${reflectionList}

---

## Evidencias

| Evidencia | Descripción | Instrumento |
|---|---|---|
${evidenceRows}

---

## Evaluación

- Criterios de éxito: ${practice.evaluationCriteria}
- Instrumentos sugeridos: [Lista de Cotejo](../../../06.%20Evaluaci%C3%B3n/01.Lista%20Cotejo%20Circuitos.md) y [Rúbrica](../../../06.%20Evaluaci%C3%B3n/02.Rubrica%20Electronica.md).
- Qué se evalúa y qué no: Se valora el proceso de predicción, prueba y explicación; no únicamente que el LED encienda.

---

## Recursos de respaldo

### Imágenes

| Recurso | Fuente | Licencia o permiso | Uso |
|---|---|---|---|
| [Pendiente] | | | |

### Videos

| Recurso | Fuente | Idioma | Licencia o permiso | Uso |
|---|---|---|---|---|
| [Pendiente] | | | | |

### Ejemplos y simulaciones

| Recurso | Fuente | Uso |
|---|---|---|
| Simulador Electrónica Maker | Universidad CENFOTEC — Maker Academy | Demostración y validación guiada previa al montaje |

### Fichas técnicas

| Componente | Documento | Verificado |
|---|---|---|
| Componentes del módulo | [Lectura de Componentes](../../../01.%20Fundamentos%20de%20Electr%C3%B3nica/05.%20Lectura%20de%20Componentes.md) | Pendiente de revisión final |

---

## Documentos relacionados

${relatedDocs}
- [Seguridad](../../../03.%20Seguridad.md)

---

## Bitácora de cambios

| Fecha | Versión | Cambio |
|---|---|---|
| ${today} | v0.1 | Borrador inicial generado desde el Simulador Electrónica Maker |
`;
}
