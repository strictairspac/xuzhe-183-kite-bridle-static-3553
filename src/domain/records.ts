import type { Field, Item } from '../core/types'

export const fields: Field[] = [
  { key: 'span', label: '左右锚点间距', type: 'number', min: 10, max: 1800, unit: 'mm' },
  { key: 'leftLeg', label: '左腿裁长', type: 'number', min: 10, max: 2500, unit: 'mm' },
  { key: 'rightLeg', label: '右腿裁长', type: 'number', min: 10, max: 2500, unit: 'mm' },
]

const frames = [
  ['swallow', '瓦燕蓝样', '燕样', 210, 158, 156, '结点按框面蓝十字读取。'],
  ['swallow-wide', '瓦燕宽样', '燕样', 240, 168, 165, '同一挂点的双结更耗线。'],
  ['diamond', '菱纸甲样', '菱样', 200, 155, 147, '右腿预标距离较短。'],
  ['diamond-small', '菱纸短框', '菱样', 180, 134, 132, '短框记录用于课堂首组。'],
  ['fish', '小鱼灯骨', '鱼样', 190, 142, 143, '骨架略向右偏。'],
  ['fish-wide', '宽尾鱼骨', '鱼样', 250, 178, 174, '尾部裁线由同一卷取得。'],
] as const

export const seedRecords: Item[] = frames.map(([id, name, group, span, leftLeg, rightLeg, note]) => ({
  id, name, group, note, values: { span, leftLeg, rightLeg },
}))
