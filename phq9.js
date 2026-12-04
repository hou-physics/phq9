// PHQ-9 计分与提交。页面和测试共用。

export const ITEMS = [
  '做任何事都觉得沉闷或者根本不想做任何事',
  '情绪低落、抑郁或绝望',
  '难于入睡；半夜会醒，或相反，睡觉时间过多',
  '觉得疲倦或没有活力',
  '胃口极差或饮食过量',
  '不喜欢自己——觉得自己做得不好、对自己失望或有负家人期望',
  '难于集中精神做事，例如看报纸或看电视',
  '其它人反映你行动或说话迟缓；或者相反，你比平常活动更多——坐立不安、停不下来',
  '想到自己最好去死或者自残',
];

export const OPTIONS = ['从来没有', '有几天', '刚超过一半天数', '接近每天'];

export const DIFFICULTY = ['完全没有困难', '有一些困难', '非常困难', '极度困难'];

const BANDS = [
  { max: 4, label: '无或极轻' },
  { max: 9, label: '轻度' },
  { max: 14, label: '中度' },
  { max: 19, label: '中重度' },
  { max: 27, label: '重度' },
];

export function total(answers) {
  return answers.reduce((s, v) => s + (Number.isInteger(v) ? v : 0), 0);
}

export function severity(score) {
  return BANDS.find((b) => score <= b.max);
}

export function isComplete(answers) {
  return answers.length === 9 && answers.every((v) => Number.isInteger(v) && v >= 0 && v <= 3);
}

export function needsCrisisInfo(answers) {
  return Number.isInteger(answers[8]) && answers[8] >= 1;
}

export function buildPayload(answers, difficulty) {
  if (!isComplete(answers)) throw new Error('incomplete');
  return {
    answers: answers.slice(),
    total: total(answers),
    difficulty: DIFFICULTY.includes(difficulty) ? difficulty : null,
  };
}

// Supabase：publishable key 可公开，表上只允许匿名写入、不允许读取。
const SUPABASE_URL = 'https://upzlejzbmagoscfsmhwd.supabase.co';
const SUPABASE_KEY = 'sb_publishable_R0T1X97WGOOXpJhnUHyOSQ_zXu3qFyj';

export async function submit(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/phq9_responses`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}
