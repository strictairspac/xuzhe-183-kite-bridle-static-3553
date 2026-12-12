import type { Field, Scenario } from '../core/types'

export const controls: Field[] = [
  { key: 'knotLength', label: '每腿打结耗量', type: 'number', min: 0, max: 300, unit: 'mm' },
  { key: 'minLift', label: '结点最小垂距', type: 'number', min: 0, max: 2000, unit: 'mm' },
  { key: 'maxOffset', label: '结点最大偏移', type: 'number', min: 0, max: 1000, unit: 'mm' },
]

export const scenarios: Scenario[] = [
  { name: '单结留头', description: '每腿扣 12 mm，先验证课堂默认结点窗口。', values: { knotLength: 12, minLift: 62, maxOffset: 15 } },
  { name: '双结留头', description: '耗线提高到 29 mm，复查低于模板线的样架。', values: { knotLength: 29, minLift: 62, maxOffset: 15 } },
  { name: '窄中线模板', description: '只允许结点向一侧偏 4 mm。', values: { knotLength: 12, minLift: 58, maxOffset: 4 } },
]
