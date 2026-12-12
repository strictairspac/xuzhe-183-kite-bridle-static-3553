import type { Finding, Item, Parameters, PlotLayout, Result } from '../core/types'

function junction(item: Item, parameters: Parameters) {
  const span = Number(item.values.span)
  const tail = Number(parameters.knotLength)
  const left = Number(item.values.leftLeg) - tail
  const right = Number(item.values.rightLeg) - tail
  if (left <= 0 || right <= 0 || Math.abs(left - right) >= span || left + right <= span) {
    return { item, span, left, right, issue: '扣去结耗后，两腿和锚距形成不了有效三角。' }
  }
  const offset = (left * left - right * right) / (2 * span)
  const fromLeft = span / 2 + offset
  const lift = Math.sqrt(Math.max(0, (left - fromLeft) * (left + fromLeft)))
  const reasons = []
  if (lift < Number(parameters.minLift)) reasons.push('垂距低于模板线')
  if (Math.abs(offset) > Number(parameters.maxOffset)) reasons.push('偏移超过中线容许量')
  return { item, span, left, right, offset, lift, issue: reasons.join('，') }
}

function number(value: number) {
  return value.toFixed(1) + ' mm'
}

export function evaluate(items: Item[], parameters: Parameters): Result {
  const rows = items.map(item => junction(item, parameters))
  const failed = rows.filter(row => row.issue).length
  const sample = rows.find(row => row.lift !== undefined)
  let layout: PlotLayout | undefined
  if (sample?.lift !== undefined) {
    const { span, lift, offset } = sample
    const scale = Math.min(215 / Math.max(span, 2 * Math.abs(offset)), 74 / lift)
    const start: [number, number] = [125 - span * scale / 2, 92]
    const end: [number, number] = [125 + span * scale / 2, 92]
    layout = { width: 250, height: 109, paths: [
      { points: [start, [125 + offset * scale, 92 - lift * scale], end], tone: sample.issue ? 'warn' : 'good' },
      { points: [start, end], tone: 'neutral' },
      { points: [[125, 14], [125, 99]], tone: 'neutral' },
    ] }
  }
  const findings: Finding[] = rows.map(row => ({
    id: row.item.id,
    title: row.item.name,
    value: row.lift === undefined ? '三角不成立' : '垂距 ' + number(row.lift),
    detail: '有效左／右腿 ' + number(row.left) + '／' + number(row.right) + '。' +
      (row.offset === undefined ? row.issue : '相对中点 ' + (row.offset < 0 ? '偏左 ' : '偏右 ') + number(Math.abs(row.offset)) + '。' + (row.issue || '结点落在窗口内。')),
    tone: row.issue ? 'warn' : 'good',
  }))
  return {
    headline: !rows.length ? '等待样框数据' : failed ? failed + ' 架需复量双腿或改结' : '双腿结点可按样卡试系',
    summary: '沿两锚点连线读横向偏移，沿垂线读结点离框距离。',
    metrics: [
      { label: '可试系', value: rows.length - failed + ' / ' + rows.length, detail: '几何成立且结点在当前窗口' },
      { label: '三角不成立', value: String(rows.filter(row => row.lift === undefined).length), detail: '先核对裁长与打结预留' },
      { label: '绘图样框', value: sample?.item.name ?? '暂无', detail: '首个可形成三角的样框' },
    ],
    findings,
    plot: { title: '样框垂距对照', unit: 'mm', variant: 'bars', layout, marks: rows.flatMap(row => row.lift === undefined ? [] : [{ label: row.item.name, value: row.lift, limit: Number(parameters.minLift) }]) },
  }
}
