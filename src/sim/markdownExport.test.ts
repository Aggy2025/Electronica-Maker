import test from 'node:test';
import assert from 'node:assert/strict';
import { GUIDED_PRACTICES } from '../data/guidedPractices';
import { generatePracticeMarkdown } from './markdownExport';

test('GUIDED_PRACTICES contains all 16 practices in exact GitHub curriculum order', () => {
  assert.equal(GUIDED_PRACTICES.length, 16);

  const expectedTitles = [
    'La luz del escenario',
    'El camino de la luciérnaga',
    'El museo de las luces',
    'Mi tarjeta luminosa',
    'El botón secreto',
    'El puente de los materiales',
    'Del plano a la maqueta luminosa',
    'La lámpara de las dos versiones',
    'Detectives de la casa encantada',
    'Exploradores de luz y sombra',
    'La caja del botón definido',
    'El guardián térmico',
    'Una señal que permanece',
    'Un circuito, tres representaciones',
    'Del prototipo a mi primera PCB',
    'El desafío de la segunda versión',
  ];

  assert.deepEqual(
    GUIDED_PRACTICES.map((p) => p.title),
    expectedTitles
  );

  GUIDED_PRACTICES.forEach((p, idx) => {
    assert.equal(p.stageNumber, idx + 1, `Expected stageNumber ${idx + 1} for ${p.id}`);
  });
});

test('generatePracticeMarkdown produces valid Maker Academy template structure for every practice', () => {
  for (const practice of GUIDED_PRACTICES) {
    const md = generatePracticeMarkdown(practice);
    assert.ok(md.startsWith(`# ${practice.title}`), `Missing title for ${practice.id}`);
    assert.ok(md.includes(`> Ruta: \`${practice.repoPath}\``), `Missing repoPath for ${practice.id}`);
    assert.ok(md.includes('## Ficha de la práctica'));
    assert.ok(md.includes('## Misión creativa'));
    assert.ok(md.includes('## Simulación (si aplica)'));
    assert.ok(md.includes('### Punto de revisión antes de energizar'));
    assert.ok(md.includes('## Prueba y diagnóstico'));
    assert.ok(md.includes('## Bitácora de cambios'));
  }
});
