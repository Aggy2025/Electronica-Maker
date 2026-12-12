import test from 'node:test';
import assert from 'node:assert/strict';
import {
  areProtoboardHolesConnected,
  calculateLdrCircuit,
  calculateLedCircuit,
  calculateOhmsLaw,
  calculatePullCircuit,
  calculateTmp36Circuit,
  evaluateMaterialBridge,
  evaluatePcbDesign,
  getProtoboardConnectedGroup,
  getResistorColorBands,
  measureMultimeter,
} from './electronics';

test('calculateOhmsLaw computes current, power, and flow duration accurately', () => {
  const res = calculateOhmsLaw(9, 300);
  assert.equal(res.currentAmps, 0.03);
  assert.equal(res.currentMa, 30);
  assert.equal(Number(res.powerWatts.toFixed(3)), 0.27);
  assert.equal(res.loadLevel, 'nominal');
  assert.ok(res.flowDurationSec > 0);
});

test('calculateLedCircuit blocks reverse polarity and detects overload burnout', () => {
  const reverse = calculateLedCircuit({
    supplyVoltage: 5,
    resistance: 330,
    ledColor: 'red',
    polarity: 'reverse',
    isBurnedOut: false,
  });
  assert.equal(reverse.currentMa, 0);
  assert.equal(reverse.status, 'reverse');

  const overload = calculateLedCircuit({
    supplyVoltage: 9,
    resistance: 47,
    ledColor: 'red',
    polarity: 'forward',
    isBurnedOut: false,
  });
  assert.equal(overload.status, 'overload');
  assert.ok(overload.currentMa > 35);

  const safe = calculateLedCircuit({
    supplyVoltage: 5,
    resistance: 330,
    ledColor: 'red',
    polarity: 'forward',
    isBurnedOut: false,
  });
  assert.equal(safe.status, 'nominal');
  assert.ok(Math.abs(safe.currentMa - 9.09) < 0.1);
});

test('getResistorColorBands maps 330 ohms to Orange-Orange-Brown-Gold', () => {
  const bands = getResistorColorBands(330);
  assert.equal(bands[0].name, 'Naranja');
  assert.equal(bands[1].name, 'Naranja');
  assert.equal(bands[2].name, 'Marrón');
  assert.equal(bands[3].name, 'Dorado (±5%)');
});

test('calculatePullCircuit distinguishes floating, pull-down, and pull-up states', () => {
  const floating = calculatePullCircuit('pushbutton', false, 5);
  assert.equal(floating.nodeState, 'FLOATING');
  assert.equal(floating.nodeVoltage, null);

  const pullDownIdle = calculatePullCircuit('pull-down', false, 5);
  assert.equal(pullDownIdle.nodeState, 'LOW');
  assert.equal(pullDownIdle.nodeVoltage, 0);

  const pullUpIdle = calculatePullCircuit('pull-up', false, 5);
  assert.equal(pullUpIdle.nodeState, 'HIGH');
  assert.equal(pullUpIdle.ledOn, true);

  const pullUpPressed = calculatePullCircuit('pull-up', true, 5);
  assert.equal(pullUpPressed.nodeState, 'LOW');
  assert.equal(pullUpPressed.ledOn, false);
});

test('sensors: LDR lowers resistance with light and TMP36 outputs 0.75V at 25C', () => {
  const dark = calculateLdrCircuit(5, 5, 10000);
  const bright = calculateLdrCircuit(90, 5, 10000);
  assert.ok(dark.ldrOhms > bright.ldrOhms);
  assert.ok(bright.outputVoltage > dark.outputVoltage);

  const tmp25 = calculateTmp36Circuit(25, 5);
  assert.equal(tmp25.outputMillivolts, 750);
  assert.equal(Number(tmp25.outputVoltage.toFixed(2)), 0.75);
});

test('protoboard connectivity groups 5 vertical holes per column half and separates central gap', () => {
  const group = getProtoboardConnectedGroup({ zone: 'TOP', row: 'E', col: 12 });
  assert.deepEqual(group, ['A12', 'B12', 'C12', 'D12', 'E12']);
  assert.equal(
    areProtoboardHolesConnected(
      { zone: 'TOP', row: 'A', col: 12 },
      { zone: 'TOP', row: 'E', col: 12 }
    ),
    true
  );
  assert.equal(
    areProtoboardHolesConnected(
      { zone: 'TOP', row: 'E', col: 12 },
      { zone: 'BOTTOM', row: 'F', col: 12 }
    ),
    false
  );
});

test('multimeter diagnoses broken-wire and short-circuit continuity correctly', () => {
  const broken = measureMultimeter('broken-wire', 'continuity', 'N2', 'GND');
  assert.equal(broken.continuityBeep, false);
  assert.equal(broken.display, 'OL');

  const healthy = measureMultimeter('healthy', 'continuity', 'N2', 'GND');
  assert.equal(healthy.continuityBeep, true);

  const short = measureMultimeter('short-circuit', 'continuity', 'N1', 'GND');
  assert.equal(short.continuityBeep, true);
  assert.equal(short.status, 'fault');
});

test('evaluateMaterialBridge separates conductors, graphite semiconductor, and insulators', () => {
  const copper = evaluateMaterialBridge('copper', 5);
  assert.equal(copper.ledOn, true);
  assert.ok(copper.currentMa > 12);

  const graphite = evaluateMaterialBridge('graphite', 5);
  assert.equal(graphite.ledOn, true);
  assert.ok(graphite.currentMa < copper.currentMa);

  const plastic = evaluateMaterialBridge('plastic', 5);
  assert.equal(plastic.ledOn, false);
  assert.equal(plastic.currentMa, 0);
});

test('evaluatePcbDesign detects v1 DRC errors and validates v2 Gerber completeness', () => {
  const v1 = evaluatePcbDesign({
    revision: 'v1-flawed',
    activeLayers: ['copper', 'mask', 'silkscreen', 'drill'],
    solderJoint: 'bridge',
  });
  assert.equal(v1.drcPassed, false);
  assert.equal(v1.gerberReady, false);
  assert.equal(v1.solderStatus, 'fault');

  const v2 = evaluatePcbDesign({
    revision: 'v2-fixed',
    activeLayers: ['copper', 'mask', 'silkscreen', 'drill'],
    solderJoint: 'good',
  });
  assert.equal(v2.drcPassed, true);
  assert.equal(v2.gerberReady, true);
  assert.equal(v2.solderStatus, 'nominal');
});
