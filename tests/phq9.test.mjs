import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ITEMS, total, severity, isComplete, needsCrisisInfo, buildPayload } from '../phq9.js';

test('9 道题', () => {
  assert.equal(ITEMS.length, 9);
});

test('总分是各题之和，未答的题不计', () => {
  assert.equal(total([0, 1, 2, 3, 0, 1, 2, 3, 3]), 15);
  assert.equal(total([1, null, 2, null, null, null, null, null, null]), 3);
});

test('严重程度分界：4/5, 9/10, 14/15, 19/20', () => {
  assert.equal(severity(0).label, '无或极轻');
  assert.equal(severity(4).label, '无或极轻');
  assert.equal(severity(5).label, '轻度');
  assert.equal(severity(9).label, '轻度');
  assert.equal(severity(10).label, '中度');
  assert.equal(severity(14).label, '中度');
  assert.equal(severity(15).label, '中重度');
  assert.equal(severity(19).label, '中重度');
  assert.equal(severity(20).label, '重度');
  assert.equal(severity(27).label, '重度');
});

test('9 题都答完才算完成', () => {
  assert.equal(isComplete([0, 0, 0, 0, 0, 0, 0, 0, null]), false);
  assert.equal(isComplete([0, 0, 0, 0, 0, 0, 0, 0, 0]), true);
  assert.equal(isComplete([0, 0, 0]), false);
});

test('第 9 题 >= 1 时显示求助信息，与总分无关', () => {
  assert.equal(needsCrisisInfo([0, 0, 0, 0, 0, 0, 0, 0, 0]), false);
  assert.equal(needsCrisisInfo([0, 0, 0, 0, 0, 0, 0, 0, 1]), true);
  assert.equal(needsCrisisInfo([3, 3, 3, 3, 3, 3, 3, 3, 0]), false);
});

test('提交内容只包含答案、总分、困难程度', () => {
  const p = buildPayload([1, 1, 1, 1, 1, 1, 1, 1, 1], '有一些困难');
  assert.deepEqual(p, { answers: [1, 1, 1, 1, 1, 1, 1, 1, 1], total: 9, difficulty: '有一些困难' });
  assert.equal(buildPayload([0, 0, 0, 0, 0, 0, 0, 0, 0], null).difficulty, null);
});

test('未答完不能生成提交内容', () => {
  assert.throws(() => buildPayload([0, 0, 0, 0, 0, 0, 0, 0, null], null));
});
