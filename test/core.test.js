/**
 * 题库与判分逻辑测试：node test/core.test.js
 */
const assert = require('assert');
const path = require('path');

const DATA = require(path.join(__dirname, '..', 'assets', 'questions.js'));
const Core = require(path.join(__dirname, '..', 'assets', 'quiz-core.js'));

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log('  ✓ ' + name);
}

console.log('题库');

test('共 508 题：选择 300 + 判断 208', () => {
  assert.strictEqual(DATA.items.length, 508);
  const counts = {};
  DATA.items.forEach((i) => { counts[i.src] = (counts[i.src] || 0) + 1; });
  assert.deepStrictEqual(counts, { sel: 300, jud: 208 });
});

test('每题都有题干、选项和合法答案', () => {
  DATA.items.forEach((q) => {
    assert.ok(q.stem && q.stem.length > 4, q.id + ' 题干');
    assert.ok(q.options.length >= 2, q.id + ' 选项数');
    assert.strictEqual(q.answer.length, 1, q.id + ' 答案数');
    q.answer.forEach((k) => assert.ok(k >= 0 && k < q.options.length, q.id + ' 答案越界'));
  });
});

test('判断题选项固定为 正确 / 错误', () => {
  DATA.items.filter((q) => q.type === 'judge').forEach((q) => {
    assert.deepStrictEqual(q.options, ['正确', '错误'], q.id);
  });
});

test('题目 id 唯一', () => {
  const set = new Set();
  DATA.items.forEach((q) => {
    assert.ok(!set.has(q.id), '重复 id: ' + q.id);
    set.add(q.id);
  });
});

console.log('组卷');

test('各来源题量正确', () => {
  assert.strictEqual(Core.buildList(DATA, 'all').length, 508);
  assert.strictEqual(Core.buildList(DATA, 'sel').length, 300);
  assert.strictEqual(Core.buildList(DATA, 'jud').length, 208);
});

test('满分 508（每题 1 分）', () => {
  assert.strictEqual(Core.totalScore(Core.buildList(DATA, 'all')), 508);
});

console.log('判分');

test('答对 1 分、答错 0 分', () => {
  const q = Core.buildList(DATA, 'sel')[0];
  assert.deepStrictEqual(Core.grade(q, q.answer.slice()), { got: 1, right: true });
  assert.deepStrictEqual(Core.grade(q, [q.answer[0] === 0 ? 1 : 0]), { got: 0, right: false });
  const j = Core.buildList(DATA, 'jud')[0];
  assert.strictEqual(Core.grade(j, j.answer).got, 1);
});

console.log('统计与工具');

test('全对得满分、正确率 100%', () => {
  const list = Core.buildList(DATA, 'all');
  const answers = list.map((q) => {
    const g = Core.grade(q, q.answer.slice());
    return { picked: q.answer.slice(), done: true, got: g.got, right: g.right };
  });
  const t = Core.totals(list, answers);
  assert.strictEqual(t.score, 508);
  assert.strictEqual(t.accuracy, 100);
  assert.strictEqual(t.right, 508);
});

test('答案文本与时间格式', () => {
  assert.strictEqual(Core.lettersOf([0, 2]), 'AC');
  assert.strictEqual(Core.formatTime(65), '01:05');
  assert.strictEqual(Core.gradeLabel(95), '优秀');
});

console.log('\n全部通过：' + passed + ' 项');
