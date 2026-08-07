/* 业务问数与知识共建 · 祈飞后台原型交互 */
'use strict';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function icon(name, cls = 'qj-icon') {
  const paths = {
    chat: '<path d="M3 4h14v10H10l-4 3v-3H3z"/>',
    history: '<path d="M3.5 4.5v5h5M3.8 9.5a6.5 6.5 0 1 1 2-4.6"/><path d="M10 6v4l2.5 1.5"/>',
    book: '<path d="M4 3.5h8a2 2 0 0 1 2 2v11H6a2 2 0 0 1-2-2z"/><path d="M14 5.5h2v11h-4"/><path d="M6.5 8h4M6.5 11h4"/>',
    inbox: '<path d="M2.5 5.5h15v9h-9l-4 3v-3h-2z"/><path d="M6.5 10h7"/>',
    user: '<circle cx="10" cy="7" r="2.5"/><path d="M4.5 16c.5-3 2.5-4.5 5.5-4.5s5 1.5 5.5 4.5"/>',
    chart: '<path d="M3 16V8M8 16V4M13 16v-6M18 16H2"/>',
    close: '<path d="m5 5 10 10M15 5 5 15"/>',
    search: '<circle cx="8.5" cy="8.5" r="4.5"/><path d="m12 12 4 4"/>',
    check: '<path d="m4.5 10 3.5 3.5 7-7"/>',
    copy: '<rect x="7" y="7" width="9" height="9" rx="1.5"/><path d="M4.5 12V4.5H12"/>',
    edit: '<path d="m13 4 3 3-8.5 8.5L4 14l.5-3.5z"/>',
    export: '<path d="M10 3v8M7 8l3 3 3-3"/><path d="M4 13v3h12v-3"/>',
    trash: '<path d="M4 6h12M8.5 6V4h3v2M6.5 6l.5 10h6l.5-10"/>',
    alert: '<circle cx="10" cy="10" r="7"/><path d="M10 6v5M10 14.2v.1"/>',
    info: '<circle cx="10" cy="10" r="7"/><path d="M10 8v5M10 6.5v.1"/>',
    arrow: '<path d="M6 2v8M3.5 6.5 6 9l2.5-2.5"/>',
    plus: '<path d="M10 4v12M4 10h12"/>',
    doc: '<path d="M5 3.5h6l4 4v9H5z"/><path d="M11 3.5v4h4"/><path d="M7.5 11h5M7.5 13.5h5"/>',
    question: '<circle cx="10" cy="10" r="7"/><path d="M7.5 8.5a2.5 2.5 0 0 1 4.8 1c0 1.5-2 1.8-2 3M10 15.5v.1"/>'
  };
  return `<svg class="${cls}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${paths[name] || ''}</svg>`;
}

const now = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

/* ---------------- 数据 ---------------- */
const data = {
  history: [
    { id: 'q1', text: '上周 GMV 下降的原因是什么？', scope: '品牌A · 3 家店铺', domain: '商品', time: '2026-08-05 10:24', answerState: '已升级专家', feedback: null },
    { id: 'q2', text: '近 7 天销量前 10 的款式有哪些？', scope: '品牌A · 3 家店铺', domain: '商品', time: '2026-08-05 09:10', answerState: '已回答', feedback: { status: '处理中', text: '这个数好像不对' } },
    { id: 'q3', text: '实付金额的口径是什么？', scope: '品牌A · 3 家店铺', domain: '商品', time: '2026-08-04 16:42', answerState: '已回答', feedback: { status: '已沉淀', text: '应该不含平台优惠' } },
    { id: 'q4', text: '某直播场次的转化率为什么下降？', scope: '品牌A · 主推店铺A1', domain: '直播', time: '2026-08-04 14:05', answerState: '部分回答', feedback: null },
    { id: 'q5', text: '竞品同类目近 30 天销售情况', scope: '品牌A · 3 家店铺', domain: '竞品', time: '2026-08-03 11:20', answerState: '数据缺口', feedback: null },
    { id: 'q6', text: '下周是否继续主推这款商品？', scope: '品牌A · 主推店铺A1', domain: '商品', time: '2026-08-02 17:33', answerState: '已升级专家', feedback: { status: '已收到', text: '之前的数据口径和我们线下不一样' } },
    { id: 'q7', text: '广告消耗与投产比趋势', scope: '品牌B · 2 家店铺', domain: '投放', time: '2026-08-02 10:11', answerState: '已回答', feedback: null },
    { id: 'q8', text: '这款商品的退款率是多少？', scope: '品牌A · 主推店铺A1', domain: '商品', time: '2026-08-01 15:26', answerState: '已回答', feedback: { status: '已更新', text: '退款要区分发货前后' } },
    { id: 'q9', text: '新品能不能按近 30 天均值判断？', scope: '品牌A · 3 家店铺', domain: '商品', time: '2026-07-31 09:08', answerState: '已回答', feedback: null }
  ],
  feedback: [
    { id: 'f1', questionId: 'q2', question: '近 7 天销量前 10 的款式有哪些？', text: '这个数好像不对', asker: '李运营', category: '口径错误', state: '已收到', domain: '商品', time: '2026-08-05 09:12', handling: 'human', humanReason: '自动重查后未发现分页、时间或对象异常，但用户未说明差异值，需人工确认是否继续追问。', aiBasis: '已按原查询条件重查；数据更新正常、分页完整，无法从反馈原文定位具体差异。',
      originalAnswer: { conclusion: '近 7 天销量前 10 的款式已按支付件数返回，第一名款式销量 1,280 件。', conditions: ['品牌A · 3 家店铺', '近 7 天', '商品维度'], keyData: '前 3 名：款式甲 1,280 件 / 款式乙 1,146 件 / 款式丙 1,032 件', scope: '销量 = 支付件数（未剔除发货后退款）', dataStatus: '数据更新至 08-04，分页完整' } },
    { id: 'f2', questionId: 'q8', question: '这款商品的退款率是多少？', text: '退款要区分发货前后', asker: '王商品', category: '规则缺失', state: '已更新', domain: '商品', time: '2026-08-01 15:30', handling: 'ai', aiAction: '已修正回答并生成待审核候选知识', aiBasis: '反馈明确指出原回答未区分发货前与发货后退款，与原回答摘要可直接比对。', aiTime: '2026-08-01 15:31', audited: true,
      originalAnswer: { conclusion: '该商品近 30 天退款率为 6.8%。', conditions: ['品牌A · 主推店铺A1', '近 30 天', '商品维度'], keyData: '退款率 6.8%（未拆分发货前 / 发货后）', scope: '退款率 = 退款订单数 / 支付订单数，未区分发货前后', dataStatus: '退款为预估口径，成熟度不足' } },
    { id: 'f3', questionId: 'q6', question: '下周是否继续主推这款商品？', text: '之前的数据口径和我们线下不一样', asker: '陈直播', category: '口径错误', state: '已收到', domain: '商品', time: '2026-08-02 17:40', handling: 'human', humanReason: '反馈引入了当前系统中不存在的线下口径，无法仅根据对话自证。', aiBasis: '已核对当前 GMV、实付和退款口径；线下口径的分子、分母与范围未提供。',
      originalAnswer: { conclusion: '已返回销量、转化率与退款率数据；是否继续主推需专家判断（已升级专家）。', conditions: ['品牌A · 主推店铺A1', '近 14 天', '商品维度'], keyData: '销量 -12% / 转化率 3.2% / 退款率 4.1%', scope: 'GMV 按不含平台优惠统计；实付 = GMV - 退款；未与线下口径核对', dataStatus: '数据更新至 08-04，退款为预估' } },
    { id: 'f4', questionId: 'q3', question: '实付金额的口径是什么？', text: '应该不含平台优惠', asker: '李运营', category: '口径错误', state: '已沉淀', domain: '商品', time: '2026-08-04 16:50', handling: 'ai', aiAction: '已按正式知识修正回答，关联既有口径知识', aiBasis: '原回答未确认是否含平台优惠，正式知识已规定查询前必须确认。', aiTime: '2026-08-04 16:51', audited: false,
      originalAnswer: { conclusion: '实付金额 = 支付 GMV - 退款（未明确是否含平台优惠）。', conditions: ['品牌A · 3 家店铺', '近 30 天', '实付口径'], keyData: '示例：支付 GMV 12,600 元 - 退款 400 元 = 实付 12,200 元', scope: '实付 = 所选 GMV 口径 - 同口径退款；本次未确认是否含平台优惠', dataStatus: '数据更新至 08-04' } },
    { id: 'f5', questionId: 'q5', question: '竞品同类目近 30 天销售情况', text: '这个数据一直查不到', asker: '张数据', category: '数据错误', state: '已更新', domain: '竞品', time: '2026-08-03 11:25', handling: 'ai', aiAction: '已合并至数据缺口“竞品同款销售数据缺失”', aiBasis: '原回答的数据状态已明确为空结果，且数据源未覆盖，无需业务判断。', aiTime: '2026-08-03 11:26', audited: false,
      originalAnswer: { conclusion: '无法返回：竞品同款销售数据当前数据源未覆盖，已记录为数据缺口。', conditions: ['品牌A · 3 家店铺', '近 30 天', '竞品维度'], keyData: '无返回数据（空结果）', scope: '竞品销量口径待定义', dataStatus: '空结果，接口返回无数据' } }
  ],
  candidates: [
    { id: 'c1', content: '实付金额 = 所选 GMV 口径（含或不含平台优惠）减去同口径退款金额；不使用财务口径实付。', source: '用户纠错', quote: '应该不含平台优惠', domain: '商品', scope: '通用知识', type: '指标口径', state: '待审核', proposer: '李运营', time: '2026-08-04 16:50', conditions: ['查询实付金额前确认 GMV 是否含平台优惠'], exceptions: [] },
    { id: 'c2', content: '退款率分析需区分发货前退款与发货后退款，不能混用。', source: '用户纠错', quote: '退款要区分发货前后', domain: '商品', scope: '岗位知识', type: '分析规则', state: '需补充', proposer: '王商品', time: '2026-08-01 15:30', conditions: ['分析退款率、退货原因时'], exceptions: [] },
    { id: 'c3', content: '新品生命周期判断不能直接按近 30 天均值，需结合上市天数和品类节奏。', source: '专家回答', quote: '新品不能按近 30 天均值判断', domain: '商品', scope: '岗位知识', type: '例外规则', state: '待审核', proposer: '专家·张老师', time: '2026-08-04 10:20', conditions: ['商品上市不足 30 天'], exceptions: ['有明确品类对标数据时按对标规则'] }
  ],
  published: [
    { id: 'p1', content: 'GMV 口径需每次确认是否包含平台优惠：包含用支付 GMV，不包含用总支付 GMV。', scope: '通用知识', domain: '商品', type: '指标口径', version: 'v3', effective: '2026-07-20', state: '已发布', reused: 38, reviewer: '赵审核', source: '用户纠错', quote: 'GMV 和总 GMV 只存在包不包含平台优惠的区别，需要每次确认', history: ['v3 2026-07-20 更新：明确按问题确认', 'v2 2026-06-15 更新：补充例外', 'v1 2026-05-20 发布'] },
    { id: 'p2', content: '商品款号取商品档案的货号字段；款色编码拆分规则需业务确认。', scope: '岗位知识', domain: '商品', type: '范围规则', version: 'v2', effective: '2026-07-25', state: '已发布', reused: 21, reviewer: '赵审核', source: '用户纠错', quote: '款号直接取货号字段', history: ['v2 2026-07-25 更新：明确款色拆分待确认', 'v1 2026-07-10 发布'] },
    { id: 'p3', content: '财务口径实付金额不用于业务问数，实际已支付金额按所选 GMV 口径减同口径退款计算。', scope: '通用知识', domain: '商品', type: '指标口径', version: 'v1', effective: '2026-06-30', state: '已发布', reused: 15, reviewer: '赵审核', source: '专家回答', quote: '实际已支付 = 所选 GMV 口径 - 同口径退款', history: ['v1 2026-06-30 发布'] },
    { id: 'p4', content: '旧口径：业务实付 = 支付 GMV - 退款（未区分平台优惠）。', scope: '通用知识', domain: '商品', type: '指标口径', version: 'v1', effective: '2026-05-10', state: '已废弃', reused: 9, reviewer: '赵审核', source: '历史规则', quote: '历史规则', history: ['v1 2026-05-10 发布', '2026-06-30 废弃，由新实付口径替代'] }
  ],
  orders: [
    { id: 'e1', question: '下周是否继续主推这款商品？', normalized: '判断是否继续主推某款商品', project: '品牌A · 3 家店铺', domain: '商品', occurrences: 3, priority: '高', state: '待回答',
      context: { conclusion: '本周销量下降 12%、转化率持平，暂无替代品规则；是否继续主推需要业务判断。', conditions: ['品牌A · 3 家店铺', '近 14 天', '商品维度'], metrics: '销量 -12% / 转化率 3.2% / 退款率 4.1%（预估）', scope: 'GMV 按不含平台优惠统计；退款为预估口径', dataStatus: '数据更新至 08-04，分页完整' },
      queries: '已查询近 14 天销量、转化率、退款率、曝光；未发现数据缺口', knowledge: ['GMV 口径', '实付金额公式'], asker: '陈直播',
      sources: [{ asker: '陈直播', time: '2026-08-02 17:33' }, { asker: '李运营', time: '2026-08-04 10:05' }, { asker: '王商品', time: '2026-08-05 09:40' }],
      answer: '', evidence: '' },
    { id: 'e2', question: '直播排班是否影响整体转化？', normalized: '直播时段与转化率关系', project: '品牌A · 主推店铺A1', domain: '直播', occurrences: 2, priority: '中', state: '已回答待提炼',
      context: { conclusion: '近 7 天不同时段转化差异明显，但各时段主播、资源位不同，无法直接归因排班。', conditions: ['品牌A · 主推店铺A1', '近 7 天', '直播场次维度'], metrics: '整体转化 3.1% / 晚场 3.6% / 午场 2.8%', scope: '转化率 = 支付人数 / 访客数', dataStatus: '分钟级数据覆盖 90% 场次，缺口已记录' },
      queries: '已查询分钟级转化、场次排班与资源位', knowledge: [], asker: '王商品',
      sources: [{ asker: '王商品', time: '2026-08-03 14:20' }, { asker: '陈直播', time: '2026-08-04 11:05' }],
      answer: '不同时段转化差异主要来自场次流量结构，不能单独归因排班；建议对比同一主播不同时段。', evidence: '基于近 7 天分钟级转化与场次记录' },
    { id: 'e3', question: '该品类清仓节奏怎么定？', normalized: '品类清仓节奏建议', project: '品牌B · 2 家店铺', domain: '投放', occurrences: 1, priority: '中', state: '待分配',
      context: { conclusion: '库存偏高、退货率上升，需要结合现金流与库存成本判断清仓节奏。', conditions: ['品牌B · 2 家店铺', '近 30 天', '品类维度'], metrics: '库存 12,400 件 / 退货率 6.8% / 周动销率 4%', scope: '退货率为发货后退货率', dataStatus: '库存数据更新至 08-04' },
      queries: '已查询库存、退货、动销数据', knowledge: [], asker: '李运营',
      sources: [{ asker: '李运营', time: '2026-08-05 10:12' }],
      answer: '', evidence: '' }
  ],
  metrics: [
    { id: 'm1', name: '支付 GMV', unit: '元', formula: '支付成功订单金额合计', scope: '含平台优惠', source: '经营数据', state: '已确认' },
    { id: 'm2', name: '总支付 GMV', unit: '元', formula: '支付成功订单金额合计', scope: '不含平台优惠', source: '经营数据', state: '已确认' },
    { id: 'm3', name: '实付金额', unit: '元', formula: '所选 GMV 口径 - 同口径退款金额', scope: '业务口径', source: '经营数据', state: '已确认' },
    { id: 'm4', name: '财务口径实付', unit: '元', formula: '财务支付金额', scope: '财务口径', source: '财务系统', state: '禁用' },
    { id: 'm5', name: '商品转化率', unit: '%', formula: '支付人数 / 访客数', scope: '待确认分子分母', source: '经营数据', state: '待确认' }
  ],
  gaps: [
    { id: 'g1', desc: '竞品同款销售数据缺失', domain: '竞品', questions: 3, state: '待排期', time: '2026-08-03' },
    { id: 'g2', desc: '商品转化率正式订单人数口径未确认', domain: '商品', questions: 2, state: '已排期', time: '2026-07-28' },
    { id: 'g3', desc: '分钟级直播流量接口未覆盖全部场次', domain: '直播', questions: 1, state: '待排期', time: '2026-07-30' }
  ],
  knowledge: [
    { id: 'k1', content: 'GMV 口径需每次确认是否包含平台优惠：包含用支付 GMV，不包含用总支付 GMV。', scope: '通用知识', domain: '商品', type: '指标口径', version: 'v3', reused: 38, reviewer: '赵审核', effective: '2026-07-20', source: '用户纠错', quote: 'GMV 和总 GMV 只存在包不包含平台优惠的区别，需要每次确认', conditions: ['查询 GMV、实付、退款相关指标前确认是否含平台优惠'], exceptions: [], history: ['v3 2026-07-20 更新：明确按问题确认', 'v2 2026-06-15 更新：补充例外', 'v1 2026-05-20 发布'] },
    { id: 'k2', content: '商品款号取商品档案的货号字段；款色编码拆分规则需业务确认。', scope: '岗位知识', domain: '商品', type: '范围规则', version: 'v2', reused: 21, reviewer: '赵审核', effective: '2026-07-25', source: '用户纠错', quote: '款号直接取货号字段', conditions: ['涉及款号、款色分析'], exceptions: ['款色拆分规则待业务确认'], history: ['v2 2026-07-25 更新', 'v1 2026-07-10 发布'] },
    { id: 'k3', content: '财务口径实付金额不用于业务问数，实际已支付金额按所选 GMV 口径减同口径退款计算。', scope: '通用知识', domain: '商品', type: '指标口径', version: 'v1', reused: 15, reviewer: '赵审核', effective: '2026-06-30', source: '专家回答', quote: '实际已支付 = 所选 GMV 口径 - 同口径退款', conditions: ['计算实付金额时'], exceptions: [], history: ['v1 2026-06-30 发布'] },
    { id: 'k4', content: '退款率分析需区分发货前退款与发货后退款，不能混用。', scope: '岗位知识', domain: '商品', type: '分析规则', version: 'v1', reused: 12, reviewer: '赵审核', effective: '2026-07-12', source: '用户纠错', quote: '退款要区分发货前后', conditions: ['分析退款率、退货原因'], exceptions: [], history: ['v1 2026-07-12 发布'] },
    { id: 'k5', content: '新品生命周期判断不能直接按近 30 天均值，需结合上市天数和品类节奏。', scope: '岗位知识', domain: '商品', type: '例外规则', version: 'v1', reused: 9, reviewer: '赵审核', effective: '2026-08-01', source: '专家回答', quote: '新品不能按近 30 天均值判断', conditions: ['商品上市不足 30 天'], exceptions: ['有品类对标数据时按对标规则'], history: ['v1 2026-08-01 发布'] },
    { id: 'k6', content: '投放消耗与效率对比必须同对象、同时间、同粒度，不能混用整店或全周期数据。', scope: '岗位知识', domain: '投放', type: '分析规则', version: 'v1', reused: 7, reviewer: '赵审核', effective: '2026-07-18', source: '专家回答', quote: '素材与消耗要同对象同粒度对比', conditions: ['对比素材、投放效率'], exceptions: [], history: ['v1 2026-07-18 发布'] },
    { id: 'k7', content: '直播场次分析使用场次维度口径，分钟级趋势不作为归因唯一依据。', scope: '岗位知识', domain: '直播', type: '分析规则', version: 'v1', reused: 5, reviewer: '赵审核', effective: '2026-07-22', source: '专家回答', quote: '分钟趋势要看资源位和主播', conditions: ['直播归因分析'], exceptions: [], history: ['v1 2026-07-22 发布'] },
    { id: 'k8', content: '旧口径：业务实付 = 支付 GMV - 退款（未区分平台优惠）。', scope: '通用知识', domain: '商品', type: '指标口径', version: 'v1', reused: 4, reviewer: '赵审核', effective: '2026-05-10', source: '历史规则', quote: '历史规则', conditions: [], exceptions: [], history: ['v1 2026-05-10 发布', '2026-06-30 废弃'] }
  ]
};

/* ---------------- 全局状态 ---------------- */
const state = {
  role: 'business',
  page: 'ask',
  demo: 'success',
  currentBrand: '品牌A',
  selectedShops: ['主推店铺A1', '店铺A2'],
  historyPage: 1,
  historyPerPage: 5,
  histSort: { key: 'time', dir: 'desc' },
  hiddenCols: new Set(),
  currentDrawer: null,
  currentModal: null,
  confirmCb: null,
  currentFeedbackId: null,
  currentCandidateId: null,
  currentOrderId: null,
  currentMetricId: null,
  currentGapId: null,
  currentHistoryId: null
};

const SHOP_GROUPS = {
  '品牌A': ['主推店铺A1', '店铺A2', '店铺A3'],
  '品牌B': ['店铺B1', '店铺B2']
};

const ROLE_LABEL = { business: '业务用户', analyst: '数据分析师', expert: '领域专家（兼知识审核）', admin: '管理员 / 产品' };
const ROLE_PAGES = {
  business: ['ask', 'history', 'knowledge', 'capabilities'],
  analyst: ['ask', 'history', 'knowledge', 'capabilities', 'feedback'],
  expert: ['ask', 'history', 'knowledge', 'capabilities', 'expert', 'review'],
  admin: ['ask', 'history', 'knowledge', 'feedback', 'expert', 'review', 'dashboard']
};
const PAGE_TITLE = { ask: '问数', history: '问答历史', knowledge: '知识库', capabilities: '数字员工', feedback: '反馈池', review: '候选知识审核', expert: '专家工单', dashboard: '使用与迭代看板' };

const ANSWER_TAG = { '已回答': ['success', '已回答'], '部分回答': ['warning', '部分回答'], '待澄清': ['neutral', '待澄清'], '已升级专家': ['brand', '已升级专家'], '数据缺口': ['danger', '数据缺口'], '超出范围': ['neutral', '超出范围'] };
const FEEDBACK_TAG = { '已收到': ['neutral', '已收到'], '处理中': ['info', '处理中'], '已更新': ['warning', '已更新'], '已沉淀': ['success', '已沉淀'], '无法复现': ['neutral', '无法复现'] };
const CATEGORY_TAG = { '数据错误': 'danger', '口径错误': 'warning', '规则缺失': 'warning', '表达不清': 'neutral', '无法复现': 'neutral' };
const ORDER_TAG = { '待分配': 'neutral', '待回答': 'warning', '已回答待提炼': 'info', '知识待确认': 'brand', '已完成': 'success', '已驳回': 'danger' };
const SCOPE_TAG = { '通用知识': 'neutral', '岗位知识': 'brand', '店铺知识': 'info' };
const METRIC_TAG = { '已确认': 'success', '待确认': 'warning', '禁用': 'danger' };
const GAP_TAG = { '待排期': 'warning', '已排期': 'info', '已解决': 'success' };

function tag(label, kind = 'neutral', cls = 'qj-tag qj-tag--sm') {
  return `<span class="${cls} qj-tag--${kind}">${label}</span>`;
}

/* ---------------- 浮层 ---------------- */
function openDrawer(id) {
  const el = $('#' + id);
  el.hidden = false;
  state.currentDrawer = el;
  document.body.style.overflow = 'hidden';
  const closeBtn = el.querySelector('[data-close-drawer="' + id + '"]');
  if (closeBtn) closeBtn.focus();
}
function closeDrawer(id) {
  const el = $('#' + id);
  el.hidden = true;
  if (state.currentDrawer === el) state.currentDrawer = null;
  document.body.style.overflow = '';
}
function openModal(id) {
  const el = $('#' + id);
  el.hidden = false;
  state.currentModal = el;
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  const el = $('#' + id);
  el.hidden = true;
  if (state.currentModal === el) state.currentModal = null;
  document.body.style.overflow = '';
}
function confirmDialog(opts, cb) {
  $('#mdConfirmTitle').textContent = opts.title || '确认操作';
  $('#mdConfirmDesc').textContent = opts.desc || '';
  $('#mdConfirmOk').textContent = opts.okText || '确认';
  state.confirmCb = cb;
  openModal('mdConfirm');
}
function toast(msg, type = 'success') {
  const iconName = type === 'danger' ? 'alert' : type === 'warning' ? 'alert' : 'check';
  const t = document.createElement('div');
  t.className = 'qj-toast';
  t.innerHTML = `<span class="qj-toast__icon ${type === 'danger' ? 'toast-icon--danger' : type === 'warning' ? 'toast-icon--warning' : ''}">${icon(iconName)}</span>
    <div class="qj-toast__content">${msg}</div>
    <button class="qj-toast__close" aria-label="关闭">${icon('close')}</button>`;
  $('#toastRegion').appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

/* ---------------- 角色与页面 ---------------- */
function setRole(role) {
  state.role = role;
  $('#roleLabel').textContent = ROLE_LABEL[role];
  $$('.qj-menu__item').forEach((item) => {
    const roles = (item.dataset.roles || '').split(' ').filter(Boolean);
    item.hidden = !roles.includes(role);
  });
  if (!ROLE_PAGES[role].includes(state.page)) setPage('ask');
}
function setPage(page) {
  state.page = page;
  $$('.qj-page').forEach((sec) => { sec.hidden = sec.id !== 'page-' + page; });
  $$('.qj-menu__item').forEach((item) => item.classList.toggle('is-active', item.dataset.page === page));
  $('#pageTitle').textContent = PAGE_TITLE[page];
  if (page === 'ask') $('#askInput').focus();
}
function applyDemo() {
  $$('[data-state-zone]').forEach((zone) => {
    let target = state.demo;
    if (target === 'no-result' && !zone.querySelector('.zone-no-result')) target = 'success';
    ['loading', 'empty', 'error', 'no-result', 'success'].forEach((name) => {
      const el = zone.querySelector('.zone-' + name);
      if (el) el.hidden = name !== target;
    });
  });
}

/* ---------------- 问数 ---------------- */
function answerCardHtml(opts) {
  const stateKind = opts.stateKind || 'success';
  const stateTag = opts.stateTag || '已回答';
  const chips = (opts.conditions || []).map((c) => `<span class="qj-tag qj-tag--neutral qj-tag--sm">${c}</span>`).join('');
  const knowledge = (opts.knowledge || [{ id: 'k1', label: 'GMV 口径（通用知识 v3）' }])
    .map((k) => `<button class="qj-button qj-button--text qj-button--sm" data-knowledge-open="${k.id}">${k.label}</button>`).join('');
  const feedback = opts.feedback
    ? `<div class="answer-section"><div class="answer-section-title">反馈状态</div><div class="answer-meta"><span class="qj-status status--info"><span class="qj-status__dot"></span>${opts.feedback}</span></div></div>`
    : `<div class="answer-section" data-card-feedback hidden><div class="answer-section-title">反馈状态</div><div class="answer-meta"><span class="qj-status status--info"><span class="qj-status__dot"></span>已收到，处理中</span></div></div>`;
  return `<div class="chat-item chat-item--assistant">
    <article class="qj-card chat-answer">
      <div class="qj-card__header">
        <span class="qj-card__title">回答</span>
        <div class="qj-card__meta"><span class="qj-tag qj-tag--${stateKind} qj-tag--sm">${stateTag}</span><span class="qj-tag qj-tag--neutral qj-tag--sm">演示数据</span></div>
      </div>
      <div class="qj-card__body">
        <p class="answer-conclusion">${opts.conclusion}</p>
        <div class="answer-section">
          <div class="answer-section-title">关键数据</div>
          <p>${opts.metrics || '示例数据：指标甲 12,600 件，较上一周期 -4%；指标乙 3.2%，较上一周期持平。'}</p>
        </div>
        <div class="answer-section">
          <div class="answer-section-title">查询条件</div>
          <div class="answer-meta">${chips}</div>
        </div>
        <div class="answer-section">
          <div class="answer-section-title">指标口径</div>
          <p>${opts.scopeNote || '本次按【不含平台优惠】确认口径；具体口径见知识依据。'}</p>
        </div>
        <div class="answer-section">
          <div class="answer-section-title">知识依据</div>
          <div class="answer-meta">${knowledge}</div>
        </div>
        <div class="answer-section">
          <div class="answer-section-title">数据状态</div>
          <div class="answer-meta">
            <span class="qj-status status--warning"><span class="qj-status__dot"></span>${opts.dataStatus || '数据更新至 2026-08-04'}</span>
            <span class="qj-tag qj-tag--neutral qj-tag--sm">演示数据</span>
          </div>
        </div>
        ${feedback}
      </div>
      <div class="qj-card__footer">
        <button class="qj-button qj-button--text qj-button--sm" data-copy>复制答案</button>
        <button class="qj-button qj-button--text qj-button--sm" data-followup>追问</button>
        <button class="qj-button qj-button--secondary qj-button--sm" data-feedback-btn>有问题？</button>
        <span class="qj-tag qj-tag--neutral">基于经营数据与已发布知识生成</span>
      </div>
    </article>
  </div>`;
}
function askQuestion(text) {
  const chat = $('#chatList');
  chat.insertAdjacentHTML('beforeend', `<div class="chat-item chat-item--user"><div class="chat-bubble-user">${text.replace(/</g, '&lt;')}</div></div>`);
  const loading = document.createElement('div');
  loading.className = 'chat-item chat-item--assistant';
  loading.innerHTML = `<article class="qj-card chat-answer"><div class="qj-card__body">
    <div class="qj-skeleton qj-skeleton__line skeleton-line--short"></div>
    <div class="qj-skeleton qj-skeleton__block"></div>
    <div class="qj-skeleton qj-skeleton__line"></div></div></article>`;
  chat.appendChild(loading);
  chat.scrollIntoView({ block: 'end' });
  setTimeout(() => {
    const range = $('#ctxTime').value;
    const brandLabel = state.currentBrand === '全部品牌' ? '全部品牌' : state.currentBrand;
    const shopLabel = brandLabel + ' · ' + state.selectedShops.length + ' 家店铺';
    const shopNames = state.selectedShops.join('、');
    loading.outerHTML = answerCardHtml({
      conclusion: `已按【${shopLabel} / ${range}】完成跨店铺汇总查询并给出结论（演示数据）。`,
      conditions: [shopLabel, shopNames, range].filter(Boolean),
      scopeNote: `本次按【${$('#ctxGmv').value}】确认口径；具体指标口径见知识依据。`
    });
    chat.scrollIntoView({ block: 'end' });
  }, 900);
}
function showAnswerInAsk(id) {
  const r = data.history.find((x) => x.id === id);
  if (!r) return;
  setPage('ask');
  const chat = $('#chatList');
  const fbText = r.feedback ? (r.feedback.status === '处理中' ? '已收到，处理中' : r.feedback.status) : null;
  chat.innerHTML = `<div class="chat-item chat-item--user"><div class="chat-bubble-user">${r.text}</div></div>` + answerCardHtml({
    conclusion: '已按查询条件返回结论与关键数据（演示数据）。',
    conditions: [r.scope, '近 7 天', r.domain + '维度'],
    scopeNote: '本次按【不含平台优惠】确认口径；具体口径见知识依据。',
    feedback: fbText,
    stateKind: r.answerState === '数据缺口' ? 'danger' : r.answerState === '部分回答' || r.answerState === '已升级专家' ? 'warning' : 'success',
    stateTag: r.answerState
  });
  chat.scrollIntoView({ block: 'end' });
}
function renderShopList() {
  $('#shopList').innerHTML = Object.entries(SHOP_GROUPS).map(([brand, shops]) => `
    <div style="padding:6px 8px;font-weight:600;color:var(--qj-color-text-muted);font-size:12px">${brand}</div>
    ${shops.map((s) => `<label class="qj-checkbox" style="display:flex;padding:6px 8px 6px 20px;border-radius:var(--qj-radius-1);cursor:pointer">
      <input type="checkbox" value="${s}" ${state.selectedShops.includes(s) ? 'checked' : ''}>${s}</label>`).join('')}
  `).join('');
}
function updateShopTags() {
  $('#shopTags').innerHTML = state.selectedShops.map((s) =>
    `<span class="qj-tag qj-tag--neutral qj-tag--sm">${s} <button class="qj-tag__remove" data-shop-remove="${s}" aria-label="移除${s}">×</button></span>`).join('');
  $('#shopSelectBtn').textContent = `选择店铺（已选 ${state.selectedShops.length} 家）`;
}

/* ---------------- 问答历史 ---------------- */
const histCols = [
  { key: 'question', label: '问题' },
  { key: 'domain', label: '业务域' },
  { key: 'scope', label: '店铺 / 品牌' },
  { key: 'time', label: '提问时间' },
  { key: 'answerState', label: '回答状态' },
  { key: 'feedback', label: '反馈状态' },
  { key: 'actions', label: '操作' }
];
function filteredHistory() {
  const kw = $('#hfKeyword').value.trim();
  const st = $('#hfState').value;
  const sc = $('#hfScope').value;
  const dm = $('#hfDomain').value;
  let rows = data.history.filter((r) => {
    if (kw && !r.text.includes(kw)) return false;
    if (st !== '全部状态' && r.answerState !== st) return false;
    if (sc !== '全部范围' && r.scope !== sc) return false;
    if (dm !== '全部业务域' && r.domain !== dm) return false;
    return true;
  });
  const { key, dir } = state.histSort;
  rows = [...rows].sort((a, b) => {
    const va = key === 'time' ? a.time : String(a[key] || '');
    const vb = key === 'time' ? b.time : String(b[key] || '');
    return dir === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
  });
  return rows;
}
function renderHistory() {
  const rows = filteredHistory();
  $('#hfCount').textContent = rows.length;
  $('#histTotal').textContent = rows.length;
  const pages = Math.max(1, Math.ceil(rows.length / state.historyPerPage));
  if (state.historyPage > pages) state.historyPage = pages;
  const start = (state.historyPage - 1) * state.historyPerPage;
  const pageRows = rows.slice(start, start + state.historyPerPage);
  $('#historyTbody').innerHTML = pageRows.map((r) => {
    const fbTag = r.feedback ? tag(r.feedback.status, FEEDBACK_TAG[r.feedback.status][0]) : '<span style="color:var(--qj-color-text-placeholder)">—</span>';
    return `<tr>
      <td data-col="question"><span class="cell-strong cell-ellipsis">${r.text}</span></td>
      <td data-col="domain">${tag(r.domain, 'neutral')}</td>
      <td data-col="scope">${r.scope}</td>
      <td data-col="time">${r.time}</td>
      <td data-col="answerState">${tag(r.answerState, ANSWER_TAG[r.answerState][0])}</td>
      <td data-col="feedback">${fbTag}</td>
      <td data-col="actions" class="qj-table__actions"><button class="qj-button qj-button--text qj-button--sm" data-history-open="${r.id}">查看详情</button></td>
    </tr>`;
  }).join('');
  $('#histSummary').textContent = `共 ${rows.length} 条，每页 ${state.historyPerPage} 条`;
  $('#histPages').innerHTML = Array.from({ length: pages }, (_, i) => i + 1)
    .map((p) => `<button class="qj-pagination__item ${p === state.historyPage ? 'is-active' : ''}" data-page-num="${p}">${p}</button>`).join('');
  applyCols();
}
function applyCols() {
  const table = $('#historyTable');
  histCols.forEach((c) => {
    const hidden = state.hiddenCols.has(c.key);
    table.querySelectorAll(`[data-col="${c.key}"]`).forEach((el) => { el.hidden = hidden; });
  });
  table.querySelectorAll('.qj-table__sort').forEach((btn) => {
    const key = btn.dataset.sort;
    if (!key) return;
    btn.classList.toggle('is-asc', state.histSort.key === key && state.histSort.dir === 'asc');
    btn.classList.toggle('is-desc', state.histSort.key === key && state.histSort.dir === 'desc');
  });
}
function openHistoryDetail(id) {
  const r = data.history.find((x) => x.id === id);
  if (!r) return;
  state.currentHistoryId = id;
  const fbBlock = r.feedback
    ? `<div class="qj-alert alert--info"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M10 8v5M10 6.5v.1"/></svg>
        <div class="qj-alert__content"><div class="qj-alert__title">反馈处理状态：${r.feedback.status}</div>
        <div class="qj-alert__description">反馈内容：${r.feedback.text || '未填写说明'}</div></div></div>
        <div class="qj-description">
          <div class="qj-description__item"><span class="qj-description__label">处理进展</span><span class="qj-description__value">${r.feedback.status === '处理中' ? '已完成反馈分流，等待后续处理或知识审核' : r.feedback.status === '已收到' ? '系统正在核验；如证据不足将转人工例外' : r.feedback.status === '已沉淀' ? '已提炼为知识并发布' : r.feedback.status === '已更新' ? '已根据反馈更新答案或记录缺口' : '无法复现，已关闭'}</span></div>
        </div>`
    : `<div class="qj-alert alert--info"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 6v5M10 14.2v.1"/></svg>
        <div class="qj-alert__content"><div class="qj-alert__title">该问题没有反馈</div>
        <div class="qj-alert__description">没有提交过反馈的问题不显示反馈处理状态；如果你发现答案有问题，可以在问数页提交。</div></div></div>`;
  $('#drHistoryBody').innerHTML = `
    <div class="qj-description">
      <div class="qj-description__item"><span class="qj-description__label">问题</span><span class="qj-description__value">${r.text}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">店铺 / 品牌</span><span class="qj-description__value">${r.scope}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">提问时间</span><span class="qj-description__value">${r.time}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">回答状态</span><span class="qj-description__value">${tag(r.answerState, ANSWER_TAG[r.answerState][0])}</span></div>
    </div>
    <div class="qj-alert alert--info"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M10 8v5M10 6.5v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">回答摘要</div>
      <div class="qj-alert__description">已按查询条件返回结论与关键数据；具体口径和知识依据可回到问数页查看答案卡片。</div></div></div>
    ${fbBlock}`;
  openDrawer('drHistoryDetail');
}

/* ---------------- 知识库 ---------------- */
function renderKnowledge() {
  const kw = $('#kfKeyword').value.trim();
  const sc = $('#kfScope').value;
  const dm = $('#kfDomain').value;
  const ty = $('#kfType').value;
  let rows = data.knowledge.filter((k) => {
    if (kw && !k.content.includes(kw) && !k.type.includes(kw)) return false;
    if (sc !== '全部范围' && k.scope !== sc) return false;
    if (dm !== '全部业务域' && k.domain !== dm) return false;
    if (ty !== '全部类型' && k.type !== ty) return false;
    return true;
  });
  if (state.role === 'business') rows = rows.filter((k) => k.scope !== '店铺知识');
  $('#kfCount').textContent = rows.length;
  $('#knowledgeList').innerHTML = rows.map((k) => `
    <li class="qj-list__item knowledge-item" data-knowledge-open="${k.id}">
      <span class="qj-list__media">${icon('book')}</span>
      <div class="qj-list__content">
        <div class="list-title">${k.content}</div>
        <div class="qj-list__meta">
          ${tag(k.scope, SCOPE_TAG[k.scope])}
          ${tag(k.type, 'neutral')}
          ${tag(k.domain, 'neutral')}
          <span>版本 ${k.version}</span><span>生效 ${k.effective}</span><span>复用 ${k.reused} 次</span><span>审核人：${k.reviewer}</span>
        </div>
      </div>
      <div class="qj-list__actions"><button class="qj-button qj-button--text qj-button--sm">查看详情</button></div>
    </li>`).join('');
}
function openKnowledgeDetail(id) {
  const k = data.knowledge.find((x) => x.id === id) || data.published.find((x) => x.id === id);
  if (!k) return;
  if (k.scope === '店铺知识' && state.role === 'business') {
    $('#drKnowledgeBody').innerHTML = `<div class="qj-state state--compact">
      <div class="qj-state__visual">${icon('info')}</div>
      <div class="qj-state__title">暂无权限查看</div>
      <div class="qj-state__description">该条为店铺知识，仅相关店铺成员可见。如你需要使用，请联系店铺负责人开通权限。</div>
    </div>`;
    openDrawer('drKnowledge');
    return;
  }
  const conflict = k.id === 'p1' || k.id === 'k1' ? `<div class="qj-alert alert--warning"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 6v5M10 14.2v.1"/></svg>
    <div class="qj-alert__content"><div class="qj-alert__title">存在同主题历史知识</div>
    <div class="qj-alert__description">旧实付口径（v1）已废弃，回答时使用范围更具体的本条知识；冲突记录已保留待复核。</div></div></div>` : '';
  $('#drKnowledgeBody').innerHTML = `
    <div class="qj-description">
      <div class="qj-description__item"><span class="qj-description__label">知识范围</span><span class="qj-description__value">${tag(k.scope, SCOPE_TAG[k.scope])}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">知识类型</span><span class="qj-description__value">${k.type}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">业务域</span><span class="qj-description__value">${k.domain}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">版本</span><span class="qj-description__value">${k.version}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">生效时间</span><span class="qj-description__value">${k.effective}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">审核人</span><span class="qj-description__value">${k.reviewer}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">复用次数</span><span class="qj-description__value">${k.reused} 次</span></div>
    </div>
    <div class="qj-field"><span class="qj-field__label">知识内容</span><p>${k.content}</p></div>
    ${conflict}
    <div class="qj-field"><span class="qj-field__label">来源原文</span><blockquote class="source-quote">${k.quote}</blockquote></div>
    <div class="qj-field"><span class="qj-field__label">适用范围与条件</span><p>${k.conditions.length ? k.conditions.join('；') : '无条件限制'}</p></div>
    <div class="qj-field"><span class="qj-field__label">例外</span><p>${k.exceptions.length ? k.exceptions.join('；') : '无'}</p></div>
    <div class="qj-field"><span class="qj-field__label">版本历史</span>
      <ul class="qj-timeline">${(k.history || []).map((h) => `<li class="qj-timeline__item"><div class="timeline-title">${h}</div></li>`).join('')}</ul>
    </div>`;
  openDrawer('drKnowledge');
}

/* ---------------- 反馈池 ---------------- */
function renderFeedback() {
  const st = $('#fbState').value;
  const ct = $('#fbCategory').value;
  const dm = $('#fbDomain').value;
  const rows = data.feedback.filter((f) => {
    if (f.handling !== 'human') return false;
    if (st !== '全部状态' && f.state !== st) return false;
    if (ct !== '全部分类' && f.category !== ct) return false;
    if (dm !== '全部业务域' && f.domain !== dm) return false;
    return true;
  });
  $('#fbPendingCount').textContent = data.feedback.filter((f) => f.handling === 'human').length;
  $('#fbPendingTabCount').textContent = data.feedback.filter((f) => f.handling === 'human').length;
  $('#fbTbody').innerHTML = rows.map((f) => `
    <tr>
      <td><span class="cell-strong cell-ellipsis">${f.text}</span><div><span class="qj-tag qj-tag--xs qj-tag--neutral">${f.domain}</span></div></td>
      <td class="cell-ellipsis">${f.question}</td>
      <td>${f.asker}</td>
      <td>${tag(f.category, CATEGORY_TAG[f.category] || 'neutral')}</td>
      <td class="cell-ellipsis">${f.humanReason || '需要人工判断'}</td>
      <td>${tag(f.state, FEEDBACK_TAG[f.state][0])}</td>
      <td class="qj-table__actions"><button class="qj-button qj-button--text qj-button--sm" data-fb-open="${f.id}">处理例外</button></td>
    </tr>`).join('');
}
function renderAiFeedback() {
  const rows = data.feedback.filter((f) => f.handling === 'ai');
  $('#fbAiCount').textContent = rows.length;
  $('#fbAiTbody').innerHTML = rows.map((f) => `
    <tr>
      <td><span class="cell-strong cell-ellipsis">${f.text}</span><div><span class="qj-tag qj-tag--xs qj-tag--neutral">${f.domain}</span></div></td>
      <td>${tag(f.category, CATEGORY_TAG[f.category] || 'neutral')}</td>
      <td class="cell-ellipsis">${f.aiAction || '已自动分流'}</td>
      <td>${tag(f.state, FEEDBACK_TAG[f.state][0])}</td>
      <td>${f.audited ? tag('已抽查', 'success') : tag('未抽查', 'neutral')}</td>
      <td class="qj-table__actions">
        <button class="qj-button qj-button--text qj-button--sm" data-fb-view="${f.id}">抽查</button>
        <button class="qj-button qj-button--text qj-button--sm" data-fb-recheck="${f.id}">转人工</button>
      </td>
    </tr>`).join('');
}
function feedbackTimelineHtml(f) {
  const steps = [{ title: '已收到', meta: f.time }];
  if (f.state === '处理中' || f.state === '已更新' || f.state === '已沉淀') steps.push({ title: '处理中', meta: f.handling === 'ai' ? `AI 核验并自动分流·${f.aiTime || f.time}` : '人工例外处理中' });
  if (f.state === '已更新') steps.push({ title: '已更新', meta: '已按反馈更新答案或记录数据缺口' });
  if (f.state === '已沉淀') steps.push({ title: '已沉淀', meta: '已提炼为知识并经审核发布' });
  if (f.state === '无法复现') steps.push({ title: '无法复现', meta: '已关闭并保留记录，再次出现会重新进入处理' });
  return steps.map((s) => `<li class="qj-timeline__item"><div class="timeline-title">${s.title}</div><div class="timeline-meta">${s.meta}</div></li>`).join('');
}
function answerSummaryHtml(a) {
  if (!a) return '<p>该问题已返回结论与关键数据，可回到问数页查看完整答案卡片。</p>';
  return `<div class="answer-summary">
    <div class="qj-description">
      <div class="qj-description__item"><span class="qj-description__label">回答结论</span><span class="qj-description__value">${a.conclusion}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">查询条件</span><span class="qj-description__value">${(a.conditions || []).map((c) => tag(c, 'neutral')).join('')}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">关键数据</span><span class="qj-description__value">${a.keyData}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">指标口径</span><span class="qj-description__value">${a.scope}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">数据状态</span><span class="qj-description__value">${a.dataStatus}</span></div>
    </div>
  </div>`;
}
function openFeedbackView(id) {
  const f = data.feedback.find((x) => x.id === id);
  if (!f) return;
  state.currentFeedbackId = id;
  $('#drFvBody').innerHTML = `
    <div class="qj-description">
      <div class="qj-description__item"><span class="qj-description__label">关联问题</span><span class="qj-description__value">${f.question}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">提问人</span><span class="qj-description__value">${f.asker}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">${f.handling === 'ai' ? 'AI 分类' : '确认分类'}</span><span class="qj-description__value">${tag(f.category, CATEGORY_TAG[f.category] || 'neutral')}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">当前状态</span><span class="qj-description__value">${tag(f.state, FEEDBACK_TAG[f.state][0])}</span></div>
    </div>
    <div class="qj-field"><span class="qj-field__label">用户反馈原文</span><blockquote class="source-quote">${f.text}</blockquote></div>
    ${f.handling === 'ai' ? `<div class="qj-alert alert--info"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M10 8v5M10 6.5v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">AI 处理依据</div><div class="qj-alert__description">${f.aiBasis || '已根据对话上下文与系统记录完成核验。'}</div></div></div>
      <div class="qj-field"><span class="qj-field__label">AI 执行动作</span><p>${f.aiAction || '已自动分流'}</p></div>` : ''}
    <div class="qj-field"><span class="qj-field__label">原始回答摘要</span>${answerSummaryHtml(f.originalAnswer)}</div>
    <div class="qj-field"><span class="qj-field__label">处理进展</span><ul class="qj-timeline">${feedbackTimelineHtml(f)}</ul></div>
    <div class="qj-alert alert--info"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M10 8v5M10 6.5v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">关联回答</div>
      <div class="qj-alert__description">可通过下方按钮回到问数页查看该问题的完整答案卡片（结论、数据、口径与依据）。</div></div></div>`;
  openDrawer('drFeedbackView');
  if (f.handling === 'ai' && !f.audited) {
    f.audited = true;
    renderAiFeedback();
  }
}
function openFeedbackHandle(id) {
  const f = data.feedback.find((x) => x.id === id);
  if (!f) return;
  state.currentFeedbackId = id;
  const radios = ['数据错误', '口径错误', '规则缺失', '表达不清', '无法复现'].map((c) =>
    `<label class="qj-radio"><input type="radio" name="fhCategory" value="${c}" ${f.category === c ? 'checked' : ''}>${c}</label>`).join('');
  $('#drFhBody').innerHTML = `
    <div class="qj-description">
      <div class="qj-description__item"><span class="qj-description__label">关联问题</span><span class="qj-description__value">${f.question}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">提问人</span><span class="qj-description__value">${f.asker}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">AI 建议分类</span><span class="qj-description__value">${tag(f.category, CATEGORY_TAG[f.category] || 'neutral')}</span></div>
    </div>
    <div class="qj-field"><span class="qj-field__label">用户反馈原文</span><blockquote class="source-quote">${f.text}</blockquote></div>
    <div class="qj-alert alert--warning"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 6v5M10 14.2v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">转人工原因</div><div class="qj-alert__description">${f.humanReason || '证据不足或存在冲突，需人工判断。'}</div></div></div>
    <div class="qj-field"><span class="qj-field__label">原始回答摘要</span>
      ${answerSummaryHtml(f.originalAnswer)}
      <span class="qj-field__help">请对照反馈原文核对结论、数据值和口径；差异落在数据、口径还是规则，决定分类和处理路径。</span></div>
    <div class="qj-field"><span class="qj-field__label">确认分类</span>
      <div style="display:flex;flex-wrap:wrap;gap:12px">${radios}</div></div>
    <div class="qj-field"><span class="qj-field__label">处理说明</span><textarea class="qj-textarea" id="fhNote" placeholder="记录核对结论或处理说明"></textarea></div>
    <div id="fhAction"></div>`;
  $$('input[name="fhCategory"]', $('#drFhBody')).forEach((r) => r.addEventListener('change', renderFhAction));
  renderFhAction();
  openDrawer('drFeedbackHandle');
}
function renderFhAction() {
  const sel = $('input[name="fhCategory"]:checked', $('#drFhBody'));
  const box = $('#fhAction');
  if (!sel) { box.innerHTML = ''; return; }
  const v = sel.value;
  if (v === '数据错误') {
    box.innerHTML = `<div class="qj-alert alert--warning"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 6v5M10 14.2v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">将记录为数据缺口</div>
      <div class="qj-alert__description">数据问题不会升级专家，会进入数据能力缺口清单，由产品排期处理。</div></div></div>`;
  } else if (v === '口径错误' || v === '规则缺失') {
    box.innerHTML = `
      <div class="qj-alert alert--info"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M10 8v5M10 6.5v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">将生成候选知识</div>
      <div class="qj-alert__description">候选知识保持待审核，需审核人确认后才能发布。</div></div></div>
      <div class="qj-field"><span class="qj-field__label">候选内容</span><textarea class="qj-textarea" id="fhCandidate">${''}</textarea><span class="qj-field__help">可先按反馈原文提炼，审核人会再次核对。</span></div>
      <div class="qj-field"><span class="qj-field__label">建议范围</span>
        <div class="select-wrap"><select class="qj-select" id="fhScope"><option>通用知识</option><option selected>岗位知识</option><option>店铺知识</option></select></div></div>`;
    const f = data.feedback.find((x) => x.id === state.currentFeedbackId);
    $('#fhCandidate').value = f ? `${f.text}（${v === '口径错误' ? '指标口径' : '分析规则'}，待审核）` : '';
  } else if (v === '表达不清') {
    box.innerHTML = `<div class="qj-field"><span class="qj-field__label">回复提问人</span><textarea class="qj-textarea" id="fhReply" placeholder="说明需要补充的信息，例如具体店铺、时间范围或品牌"></textarea></div>`;
  } else {
    box.innerHTML = `<div class="qj-alert alert--danger"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M10 6v5M10 14.2v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">确认无法复现</div>
      <div class="qj-alert__description">该反馈将关闭并保留记录；如后续再次出现会重新进入处理。</div></div></div>`;
  }
}
function submitFeedbackHandle() {
  const f = data.feedback.find((x) => x.id === state.currentFeedbackId);
  if (!f) return;
  const v = ($('input[name="fhCategory"]:checked', $('#drFhBody')) || {}).value;
  if (!v) { toast('请先确认分类', 'warning'); return; }
  const note = $('#fhNote').value.trim();
  if (v === '数据错误') {
    f.state = '已更新';
    f.handling = 'closed';
    data.gaps.unshift({ id: 'g' + Date.now(), desc: note || '数据源排查：' + f.text, domain: f.domain, questions: 1, state: '待排期', time: now().slice(0, 10) });
    closeDrawer('drFeedbackHandle');
    toast('已记录数据缺口，将进入迭代排期');
  } else if (v === '口径错误' || v === '规则缺失') {
    const content = ($('#fhCandidate') || {}).value || f.text;
    data.candidates.unshift({ id: 'c' + Date.now(), content, source: '用户纠错', quote: f.text, domain: f.domain, scope: ($('#fhScope') || {}).value || '岗位知识', type: v === '口径错误' ? '指标口径' : '分析规则', state: '待审核', proposer: f.asker, time: now(), conditions: [], exceptions: [] });
    f.state = '处理中';
    f.handling = 'closed';
    closeDrawer('drFeedbackHandle');
    toast('已生成待审核候选知识');
  } else if (v === '表达不清') {
    f.state = '已更新';
    f.handling = 'closed';
    closeDrawer('drFeedbackHandle');
    toast('已回复提问人');
  } else {
    confirmDialog({ title: '关闭反馈', desc: '确认无法复现后，该反馈将关闭并保留记录；如后续再次出现会重新进入处理。', okText: '确认关闭' }, (ok) => {
      if (ok) {
        f.state = '无法复现';
        f.handling = 'closed';
        closeDrawer('drFeedbackHandle');
        toast('反馈已关闭并保留记录', 'warning');
      }
    });
    return;
  }
  renderFeedback();
  renderAiFeedback();
  renderGaps();
  renderCandidates();
  if (f.questionId) {
    const q = data.history.find((x) => x.id === f.questionId);
    if (q) { q.feedback = { status: f.state, text: f.text }; renderHistory(); }
  }
}

/* ---------------- 口径字典 ---------------- */
function renderMetrics() {
  const kw = $('#mtKeyword').value.trim();
  const st = $('#mtState').value;
  const rows = data.metrics.filter((m) => {
    if (kw && !m.name.includes(kw)) return false;
    if (st !== '全部状态' && m.state !== st) return false;
    return true;
  });
  $('#mtTbody').innerHTML = rows.map((m) => `
    <tr>
      <td class="cell-strong">${m.name}</td>
      <td>${m.unit}</td>
      <td>${m.formula}</td>
      <td class="cell-ellipsis">${m.scope}</td>
      <td>${m.source}</td>
      <td>${tag(m.state, METRIC_TAG[m.state])}</td>
      <td class="qj-table__actions"><button class="qj-button qj-button--text qj-button--sm" data-metric-edit="${m.id}">编辑</button></td>
    </tr>`).join('');
}
function openMetricEdit(id) {
  const m = data.metrics.find((x) => x.id === id);
  if (!m) return;
  state.currentMetricId = id;
  $('#drMetricBody').innerHTML = `
    <div class="qj-alert alert--info"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M10 8v5M10 6.5v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">口径字典是试点输入</div>
      <div class="qj-alert__description">指标口径需要数据分析师确认；确认后的口径用于问数回答，不等于正式知识。</div></div></div>
    <div class="qj-form">
      <div class="qj-field"><label class="qj-field__label" for="mtName">指标名称</label><input class="qj-input" id="mtName" value="${m.name}"></div>
      <div class="qj-form__row">
        <div class="qj-field"><label class="qj-field__label" for="mtUnit">单位</label><input class="qj-input" id="mtUnit" value="${m.unit}"></div>
        <div class="qj-field"><label class="qj-field__label" for="mtSource">数据源</label><input class="qj-input" id="mtSource" value="${m.source}"></div>
      </div>
      <div class="qj-field"><label class="qj-field__label" for="mtFormula">分子 / 分母</label><input class="qj-input" id="mtFormula" value="${m.formula}"></div>
      <div class="qj-field"><label class="qj-field__label" for="mtScope">口径说明</label><textarea class="qj-textarea" id="mtScope">${m.scope}</textarea></div>
      <div class="qj-field"><label class="qj-field__label" for="mtState">状态</label>
        <div class="select-wrap"><select class="qj-select" id="mtStateEdit">
          ${['已确认', '待确认', '禁用'].map((s) => `<option ${m.state === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select></div></div>
    </div>`;
  openDrawer('drMetric');
}

/* ---------------- 候选审核 ---------------- */
function renderCandidates() {
  const rows = data.candidates.filter((c) => c.state === '待审核' || c.state === '需补充');
  $('#cdPendingCount').textContent = rows.filter((c) => c.state === '待审核').length;
  $('#cdTbody').innerHTML = rows.map((c) => `
    <tr>
      <td class="cell-strong cell-ellipsis">${c.content}</td>
      <td>${c.source}</td>
      <td>${tag(c.scope, SCOPE_TAG[c.scope])}</td>
      <td>${c.domain}</td>
      <td>${tag(c.state, c.state === '需补充' ? 'warning' : 'neutral')}</td>
      <td>${c.proposer}</td>
      <td class="qj-table__actions"><button class="qj-button qj-button--text qj-button--sm" data-cd-open="${c.id}">${c.state === '待审核' ? '审核' : '查看'}</button></td>
    </tr>`).join('');
}
function openCandidate(id) {
  const c = data.candidates.find((x) => x.id === id);
  if (!c) return;
  state.currentCandidateId = id;
  const related = data.published.filter((p) => p.domain === c.domain && p.state === '已发布');
  const conflict = related.length
    ? `<div class="qj-alert alert--warning"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 6v5M10 14.2v.1"/></svg>
        <div class="qj-alert__content"><div class="qj-alert__title">存在同业务域已发布知识</div>
        <div class="qj-alert__description">${related.map((p) => `${p.content}（${p.scope} ${p.version}）`).join('；')}。请核对差异，冲突不得静默合并。</div></div></div>`
    : '';
  $('#drCdBody').innerHTML = `
    <div class="qj-description">
      <div class="qj-description__item"><span class="qj-description__label">来源</span><span class="qj-description__value">${c.source} · ${c.proposer}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">建议范围</span><span class="qj-description__value">${tag(c.scope, SCOPE_TAG[c.scope])}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">业务域</span><span class="qj-description__value">${c.domain}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">知识类型</span><span class="qj-description__value">${c.type}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">提交时间</span><span class="qj-description__value">${c.time}</span></div>
    </div>
    <div class="qj-field"><span class="qj-field__label">候选内容</span><p>${c.content}</p></div>
    <div class="qj-field"><label class="qj-field__label" for="cdScope">发布范围（审核时可修改）</label>
      <div class="select-wrap"><select class="qj-select" id="cdScope">
        ${['通用知识', '岗位知识', '店铺知识'].map((s) => `<option ${c.scope === s ? 'selected' : ''}>${s}</option>`).join('')}
      </select></div>
      <span class="qj-field__help">默认取候选建议范围，审核时可按适用对象调整后再发布。</span>
    </div>
    <div class="qj-field"><span class="qj-field__label">来源原文</span><blockquote class="source-quote">${c.quote}</blockquote></div>
    ${conflict}
    <div class="qj-field"><span class="qj-field__label">适用条件</span><p>${c.conditions.length ? c.conditions.join('；') : '无'}</p></div>
    <div class="qj-field"><span class="qj-field__label">例外</span><p>${c.exceptions.length ? c.exceptions.join('；') : '无'}</p></div>
    <div class="qj-field"><span class="qj-field__label">审核结论</span>
      <div style="display:flex;flex-wrap:wrap;gap:12px">
        <label class="qj-radio"><input type="radio" name="cdDecision" value="通过" checked>通过并发布</label>
        <label class="qj-radio"><input type="radio" name="cdDecision" value="驳回">驳回</label>
        <label class="qj-radio"><input type="radio" name="cdDecision" value="需补充">需补充</label>
      </div></div>
    <div class="qj-field"><label class="qj-field__label" for="cdNote">复核意见</label><textarea class="qj-textarea" id="cdNote" placeholder="填写复核意见（驳回或需补充时必填）"></textarea></div>`;
  openDrawer('drCandidate');
}
function renderPublished() {
  $('#pbTotal').textContent = data.published.length;
  $('#pbTbody').innerHTML = data.published.map((p) => `
    <tr>
      <td class="cell-strong cell-ellipsis">${p.content}</td>
      <td>${tag(p.scope, SCOPE_TAG[p.scope])}</td>
      <td>${p.version}</td>
      <td>${p.effective}</td>
      <td>${tag(p.state, p.state === '已发布' ? 'success' : 'neutral')}</td>
      <td>${p.reused} 次</td>
      <td class="qj-table__actions">
        <button class="qj-button qj-button--text qj-button--sm" data-pb-view="${p.id}">查看</button>
        ${p.state === '已发布'
          ? `<button class="qj-button qj-button--text qj-button--sm" data-pb-deprecate="${p.id}">废弃</button>`
          : `<button class="qj-button qj-button--text qj-button--sm" data-pb-restore="${p.id}">恢复</button>`}
      </td>
    </tr>`).join('');
}
function openPublishedDetail(id) {
  const p = data.published.find((x) => x.id === id);
  if (!p) return;
  const deprecate = p.state === '已废弃'
    ? `<div class="qj-alert alert--warning"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 6v5M10 14.2v.1"/></svg>
        <div class="qj-alert__content"><div class="qj-alert__title">该知识已废弃</div>
        <div class="qj-alert__description">废弃后不再用于回答，历史版本与复用记录保留。</div></div></div>`
    : '';
  $('#drPublishedBody').innerHTML = `
    <div class="qj-description">
      <div class="qj-description__item"><span class="qj-description__label">知识范围</span><span class="qj-description__value">${tag(p.scope, SCOPE_TAG[p.scope])}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">知识类型</span><span class="qj-description__value">${p.type}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">业务域</span><span class="qj-description__value">${p.domain}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">版本</span><span class="qj-description__value">${p.version}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">生效时间</span><span class="qj-description__value">${p.effective}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">状态</span><span class="qj-description__value">${tag(p.state, p.state === '已发布' ? 'success' : 'neutral')}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">复用次数</span><span class="qj-description__value">${p.reused} 次</span></div>
      <div class="qj-description__item"><span class="qj-description__label">审核人</span><span class="qj-description__value">${p.reviewer}</span></div>
    </div>
    <div class="qj-field"><span class="qj-field__label">知识内容</span><p>${p.content}</p></div>
    <div class="qj-field"><span class="qj-field__label">来源原文</span><blockquote class="source-quote">${p.quote}</blockquote></div>
    ${deprecate}
    <div class="qj-field"><span class="qj-field__label">审核与发布记录</span>
      <ul class="qj-timeline">
        <li class="qj-timeline__item"><div class="timeline-title">来源：${p.source} · 提交候选</div><div class="timeline-meta">${p.effective} 前</div></li>
        <li class="qj-timeline__item"><div class="timeline-title">审核通过并发布</div><div class="timeline-meta">审核人：${p.reviewer} · ${p.effective}</div></li>
        ${(p.history || []).slice(1).map((h) => `<li class="qj-timeline__item"><div class="timeline-title">${h}</div></li>`).join('')}
      </ul>
    </div>`;
  openDrawer('drPublished');
}
function submitCandidateReview() {
  const c = data.candidates.find((x) => x.id === state.currentCandidateId);
  if (!c) return;
  const decision = ($('input[name="cdDecision"]:checked', $('#drCdBody')) || {}).value || '通过';
  const note = $('#cdNote').value.trim();
  if (decision === '通过') {
    const scope = ($('#cdScope') || {}).value || c.scope;
    confirmDialog({ title: '发布知识', desc: `发布后将在【${scope}】范围可见，并用于后续回答；历史版本保留可追溯。确认发布？`, okText: '确认发布' }, (ok) => {
      if (!ok) return;
      c.scope = scope;
      data.published.unshift({ id: 'p' + Date.now(), content: c.content, scope, domain: c.domain, type: c.type, version: 'v1', effective: now().slice(0, 10), state: '已发布', reused: 0, reviewer: '赵审核', source: c.source, quote: c.quote, history: [`v1 ${now().slice(0, 10)} 发布`] });
      c.state = '已发布';
      closeDrawer('drCandidate');
      toast('知识已发布');
      renderCandidates();
      renderPublished();
      const f = data.feedback.find((x) => x.text === c.quote);
      if (f && f.state === '处理中') { f.state = '已沉淀'; renderFeedback(); }
      const h = data.history.find((x) => x.id === f && f.questionId);
      if (h && h.feedback) { h.feedback.status = '已沉淀'; renderHistory(); }
    });
  } else if (decision === '驳回') {
    if (!note) { toast('驳回请填写复核意见', 'warning'); return; }
    confirmDialog({ title: '驳回候选', desc: '驳回后该候选将关闭并保留记录，提问人仍可在问答历史中看到驳回说明。确认驳回？', okText: '确认驳回' }, (ok) => {
      if (!ok) return;
      c.state = '已驳回';
      closeDrawer('drCandidate');
      toast('候选已驳回', 'warning');
      renderCandidates();
    });
  } else {
    if (!note) { toast('需补充请填写意见', 'warning'); return; }
    c.state = '需补充';
    closeDrawer('drCandidate');
    toast('已标记为需补充', 'warning');
    renderCandidates();
  }
}

/* ---------------- 专家工单 ---------------- */
function renderOrders() {
  const st = $('#exState').value;
  const pr = $('#exPriority').value;
  const sc = $('#exScope').value;
  const rows = data.orders.filter((o) => {
    if (st !== '全部状态' && o.state !== st) return false;
    if (pr !== '全部优先级' && o.priority !== pr) return false;
    if (sc !== '全部范围' && o.project !== sc) return false;
    return true;
  });
  $('#exOpenCount').textContent = data.orders.filter((o) => o.state === '待回答' || o.state === '已回答待提炼').length;
  $('#exTbody').innerHTML = rows.map((o) => {
    const action = o.state === '待回答'
      ? `<button class="qj-button qj-button--text qj-button--sm" data-order-open="${o.id}">去回答</button>`
      : o.state === '已回答待提炼'
        ? `<button class="qj-button qj-button--text qj-button--sm" data-refine-open="${o.id}">提炼候选</button>`
        : `<button class="qj-button qj-button--text qj-button--sm" data-order-open="${o.id}">查看</button>`;
    return `<tr>
      <td class="cell-strong cell-ellipsis">${o.normalized}</td>
      <td>${o.project}</td>
      <td>${o.occurrences} 次</td>
      <td>${tag(o.priority, o.priority === '高' ? 'danger' : o.priority === '中' ? 'warning' : 'neutral')}</td>
      <td>${tag(o.state, ORDER_TAG[o.state])}</td>
      <td class="qj-table__actions">${action}</td>
    </tr>`;
  }).join('');
}
function orderFlowHtml(o) {
  const flow = ['待分配', '待回答', '已回答待提炼', '知识待确认', '已完成'];
  const idx = flow.indexOf(o.state);
  const items = flow.map((s, i) => {
    const cls = i === idx ? 'flow-step flow-step--current' : i < idx ? 'flow-step flow-step--done' : 'flow-step';
    return `<span class="${cls}">${s}</span>`;
  }).join('<span class="flow-arrow">→</span>');
  const rejected = o.state === '已驳回' ? '<span class="flow-arrow">→</span><span class="flow-step flow-step--current">已驳回</span>' : '';
  return `<div class="order-flow">${items}${rejected}</div>`;
}
function openOrder(id) {
  const o = data.orders.find((x) => x.id === id);
  if (!o) return;
  state.currentOrderId = id;
  const ctx = o.context || {};
  $('#drOrderBody').innerHTML = `
    <div class="qj-field"><span class="qj-field__label">工单状态</span>${orderFlowHtml(o)}</div>
    <div class="qj-description">
      <div class="qj-description__item"><span class="qj-description__label">原始问题</span><span class="qj-description__value">${o.question}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">标准化问题</span><span class="qj-description__value">${o.normalized}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">来源店铺 / 品牌</span><span class="qj-description__value">${o.project}（${o.domain}）</span></div>
      <div class="qj-description__item"><span class="qj-description__label">出现次数</span><span class="qj-description__value">${o.occurrences} 次 · 优先级 ${o.priority}</span></div>
    </div>
    <div class="qj-alert alert--warning"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 6v5M10 14.2v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">相似问题提醒</div>
      <div class="qj-alert__description">回答前请确认没有已发布知识可以覆盖；相似未关闭问题只累计次数，不重复创建。来源明细见下方。</div></div></div>
    <div class="qj-field"><span class="qj-field__label">原问答上下文（供判断）</span>
      <div class="qj-description">
        <div class="qj-description__item"><span class="qj-description__label">回答结论</span><span class="qj-description__value">${ctx.conclusion || '—'}</span></div>
        <div class="qj-description__item"><span class="qj-description__label">查询条件</span><span class="qj-description__value">${(ctx.conditions || []).map((c) => tag(c, 'neutral')).join('')}</span></div>
        <div class="qj-description__item"><span class="qj-description__label">关键数据</span><span class="qj-description__value">${ctx.metrics || '—'}</span></div>
        <div class="qj-description__item"><span class="qj-description__label">指标口径</span><span class="qj-description__value">${ctx.scope || '—'}</span></div>
        <div class="qj-description__item"><span class="qj-description__label">数据状态</span><span class="qj-description__value">${ctx.dataStatus || '—'}</span></div>
      </div></div>
    <div class="qj-field"><span class="qj-field__label">已执行查询</span><p>${o.queries}</p></div>
    <div class="qj-field"><span class="qj-field__label">已检索知识</span>
      <div class="answer-meta">${o.knowledge.length ? o.knowledge.map((k) => tag(k, 'neutral')).join('') : tag('未检索到可用知识', 'neutral')}</div></div>
    <div class="qj-field"><span class="qj-field__label">相似问题来源明细</span>
      <ul class="qj-list">
        ${(o.sources || []).map((s) => `<li class="qj-list__item"><span class="qj-list__media">${icon('user')}</span><div class="qj-list__content"><span class="list-title">${s.asker}</span><span class="list-desc">${o.question}</span></div><span class="qj-list__meta">${s.time}</span></li>`).join('')}
      </ul></div>
    <div class="qj-field"><label class="qj-field__label" for="orderAnswer">回答</label>
      <textarea class="qj-textarea" id="orderAnswer" placeholder="给出可复用的业务判断，说明适用条件和例外">${o.answer || ''}</textarea></div>
    <div class="qj-field"><label class="qj-field__label" for="orderEvidence">依据说明</label>
      <textarea class="qj-textarea" id="orderEvidence" placeholder="说明依据：数据结果、业务经验或参考规则">${o.evidence || ''}</textarea></div>`;
  openDrawer('drOrder');
}
function submitOrder() {
  const o = data.orders.find((x) => x.id === state.currentOrderId);
  if (!o) return;
  const answer = $('#orderAnswer').value.trim();
  const evidence = $('#orderEvidence').value.trim();
  if (!answer) { toast('请填写回答', 'warning'); return; }
  if (!evidence) { toast('请填写依据说明', 'warning'); return; }
  o.answer = answer;
  o.evidence = evidence;
  o.state = '已回答待提炼';
  closeDrawer('drOrder');
  toast('回答已提交，可继续提炼候选');
  renderOrders();
}
function openRefine(id) {
  const o = data.orders.find((x) => x.id === id);
  if (!o) return;
  state.currentOrderId = id;
  $('#drRefineBody').innerHTML = `
    <div class="qj-field"><span class="qj-field__label">专家回答原文</span><blockquote class="source-quote">${o.answer}</blockquote></div>
    <div class="qj-alert alert--info"><svg class="qj-icon qj-alert__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="7"/><path d="M10 8v5M10 6.5v.1"/></svg>
      <div class="qj-alert__content"><div class="qj-alert__title">候选知识将进入审核队列</div>
      <div class="qj-alert__description">专家回答不会直接发布，必须经过人工复核。</div></div></div>
    <div class="qj-field"><label class="qj-field__label" for="rfContent">候选内容</label>
      <textarea class="qj-textarea" id="rfContent">${o.answer}</textarea></div>
    <div class="qj-form__row">
      <div class="qj-field"><label class="qj-field__label" for="rfType">知识类型</label>
        <div class="select-wrap"><select class="qj-select" id="rfType">
          ${['分析规则', '例外规则', '范围规则', '指标口径', '术语'].map((t) => `<option>${t}</option>`).join('')}
        </select></div></div>
      <div class="qj-field"><label class="qj-field__label" for="rfScope">建议范围</label>
        <div class="select-wrap"><select class="qj-select" id="rfScope">
          ${['通用知识', '岗位知识', '店铺知识'].map((s) => `<option>${s}</option>`).join('')}
        </select></div></div>
    </div>`;
  openDrawer('drRefine');
}
function submitRefine() {
  const o = data.orders.find((x) => x.id === state.currentOrderId);
  if (!o) return;
  const content = $('#rfContent').value.trim();
  if (!content) { toast('请填写候选内容', 'warning'); return; }
  data.candidates.unshift({ id: 'c' + Date.now(), content, source: '专家回答', quote: o.answer, domain: o.domain, scope: $('#rfScope').value, type: $('#rfType').value, state: '待审核', proposer: '专家·张老师', time: now(), conditions: [], exceptions: [] });
  o.state = '知识待确认';
  closeDrawer('drRefine');
  toast('候选已提交审核');
  renderOrders();
  renderCandidates();
}

/* ---------------- 看板 ---------------- */
function renderGaps() {
  $('#gapOpenCount').textContent = data.gaps.filter((g) => g.state === '待排期').length;
  $('#gapTbody').innerHTML = data.gaps.map((g) => `
    <tr>
      <td class="cell-strong">${g.desc}</td>
      <td>${g.domain}</td>
      <td>${g.questions} 个</td>
      <td>${tag(g.state, GAP_TAG[g.state])}</td>
      <td>${g.time}</td>
      <td class="qj-table__actions">
        ${g.state === '待排期' ? `<button class="qj-button qj-button--text qj-button--sm" data-gap-open="${g.id}">标记排期</button>` : '<span style="color:var(--qj-color-text-placeholder)">—</span>'}
      </td>
    </tr>`).join('');
}
function openGap(id) {
  const g = data.gaps.find((x) => x.id === id);
  if (!g) return;
  state.currentGapId = id;
  $('#drGapBody').innerHTML = `
    <div class="qj-description">
      <div class="qj-description__item"><span class="qj-description__label">缺口描述</span><span class="qj-description__value">${g.desc}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">业务域</span><span class="qj-description__value">${g.domain}</span></div>
      <div class="qj-description__item"><span class="qj-description__label">关联问题</span><span class="qj-description__value">${g.questions} 个</span></div>
    </div>
    <div class="qj-field"><label class="qj-field__label" for="gapPlan">排期说明</label>
      <textarea class="qj-textarea" id="gapPlan" placeholder="说明计划接入的数据源、字段或确认动作"></textarea></div>
    <div class="qj-field"><label class="qj-field__label" for="gapPriority">优先级</label>
      <div class="select-wrap"><select class="qj-select" id="gapPriority">
        <option>高</option><option selected>中</option><option>低</option>
      </select></div></div>`;
  openDrawer('drGap');
}

/* ---------------- 页签 ---------------- */
function bindTabs(scope) {
  $$('[data-tab]', scope).forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.tab;
      $$('[data-tab]', scope).forEach((b) => {
        const active = b.dataset.tab === name;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $$('[data-tabpanel]', scope).forEach((p) => { p.hidden = p.dataset.tabpanel !== name; });
    });
  });
}

/* ---------------- 事件绑定 ---------------- */
function bind() {
  $$('.qj-menu__item').forEach((item) => item.addEventListener('click', () => setPage(item.dataset.page)));
  $('#roleSelect').addEventListener('change', (e) => setRole(e.target.value));
  $('#demoSelect').addEventListener('change', (e) => { state.demo = e.target.value; applyDemo(); });
  $('#pageTitle').textContent = PAGE_TITLE[state.page];
  setRole(state.role);
  $$('[data-page-jump]').forEach((btn) => btn.addEventListener('click', () => setPage(btn.dataset.pageJump)));
  const PLANNED_DESC = {
    '投放分析': '接入投放 skill 后，可进行消耗与效率分析、素材复盘，并沉淀投放规则；自动进入同一反馈-知识-迭代闭环。',
    '营销助手': '接入营销 skill 后，可基于品牌 Brief 生成营销方案与内容方向，并在使用中沉淀话术与模板；自动进入同一反馈-知识-迭代闭环。'
  };
  $$('[data-planned]').forEach((btn) => btn.addEventListener('click', () => {
    const name = btn.dataset.planned;
    $('#mdPlannedTitle').textContent = name + ' · 规划中';
    $('#mdPlannedDesc').textContent = PLANNED_DESC[name] || '该数字员工接入后将复用同一套使用-反馈-迭代闭环。';
    openModal('mdPlanned');
  }));

  $$('[data-close-drawer]').forEach((btn) => btn.addEventListener('click', () => closeDrawer(btn.dataset.closeDrawer)));
  $$('[data-close-modal]').forEach((btn) => btn.addEventListener('click', () => closeModal(btn.dataset.closeModal)));
  $$('.qj-drawer__backdrop').forEach((bd) => bd.addEventListener('click', (e) => { if (e.target === bd) closeDrawer(bd.id); }));
  $('#mdConfirmOk').addEventListener('click', () => { closeModal('mdConfirm'); if (state.confirmCb) state.confirmCb(true); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (state.currentModal) closeModal(state.currentModal.id);
    else if (state.currentDrawer) closeDrawer(state.currentDrawer.id);
  });
  $$('[data-retry-zone]').forEach((btn) => btn.addEventListener('click', () => {
    state.demo = 'success';
    $('#demoSelect').value = 'success';
    applyDemo();
    toast('已重试并加载成功');
  }));
  $$('[data-export]').forEach((btn) => btn.addEventListener('click', () => toast('已生成导出任务（演示）')));
  $$('[data-import]').forEach((btn) => btn.addEventListener('click', () => toast('导入功能演示：请选择文件', 'warning')));
  $$('#toastRegion').forEach(() => {});
  $('#toastRegion').addEventListener('click', (e) => {
    if (e.target.closest('.qj-toast__close')) e.target.closest('.qj-toast').remove();
  });

  /* 问数 */
  const sendAsk = () => {
    const text = $('#askInput').value.trim();
    if (!text) { toast('请输入问题', 'warning'); return; }
    askQuestion(text);
    $('#askInput').value = '';
  };
  $('#askSend').addEventListener('click', sendAsk);
  $('#askInput').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAsk(); } });
  $('#shopSelectBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    renderShopList();
    $('#shopPop').hidden = !$('#shopPop').hidden;
  });
  $('#shopConfirm').addEventListener('click', () => { $('#shopPop').hidden = true; });
  $('#shopClear').addEventListener('click', () => { state.selectedShops = []; renderShopList(); updateShopTags(); });
  $('#shopList').addEventListener('change', (e) => {
    const cb = e.target;
    if (!cb.matches('input[type="checkbox"]')) return;
    if (cb.checked && !state.selectedShops.includes(cb.value)) state.selectedShops.push(cb.value);
    if (!cb.checked) state.selectedShops = state.selectedShops.filter((s) => s !== cb.value);
    updateShopTags();
  });
  $('#ctxBrand').addEventListener('change', (e) => {
    state.currentBrand = e.target.value;
    if (state.currentBrand !== '全部品牌') {
      state.selectedShops = [...SHOP_GROUPS[state.currentBrand]];
      renderShopList();
      updateShopTags();
    }
  });
  $('#shopTags').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-shop-remove]');
    if (!btn) return;
    state.selectedShops = state.selectedShops.filter((s) => s !== btn.dataset.shopRemove);
    updateShopTags();
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#shopPop') && !e.target.closest('#shopSelectBtn')) $('#shopPop').hidden = true;
  });
  $('#btnAskFeedback').addEventListener('click', () => openDrawer('drFeedback'));
  $('#fbSubmit').addEventListener('click', () => {
    const text = $('#fbText').value.trim();
    closeDrawer('drFeedback');
    $('#askFeedbackChip').hidden = false;
    $$('[data-card-feedback]').forEach((el) => { el.hidden = false; });
    const q1 = data.history.find((x) => x.id === 'q1');
    if (q1) { q1.feedback = { status: '处理中', text: text || '未填写说明' }; renderHistory(); }
    data.feedback.unshift({ id: 'f' + Date.now(), questionId: 'q1', question: '上周 GMV 下降的原因是什么？', text: text || '未填写说明', asker: '李运营', category: '表达不清', state: '已收到', domain: '商品', time: now(), handling: 'human', humanReason: '用户未指明有异议的结论、数值或口径，AI 无法仅根据当前对话定位差异。', aiBasis: '已检查原回答查询条件与数据状态，未发现可直接自证的错误。' });
    renderFeedback();
    toast('已收到，处理中');
    $('#fbText').value = '';
  });
  $('#chatList').addEventListener('click', (e) => {
    const k = e.target.closest('[data-knowledge-open]');
    if (k) { openKnowledgeDetail(k.dataset.knowledgeOpen); return; }
    const cp = e.target.closest('[data-copy]');
    if (cp) { toast('已复制答案'); return; }
    const fu = e.target.closest('[data-followup]');
    if (fu) { $('#askInput').focus(); return; }
    const nf = e.target.closest('[data-feedback-btn]');
    if (nf) openDrawer('drFeedback');
  });
  $$('.example').forEach((btn) => btn.addEventListener('click', () => { $('#askInput').value = btn.textContent.trim(); $('#askInput').focus(); }));
  $$('.qj-page__actions .qj-button--outline').forEach((btn) => {
    if (btn.closest('#page-ask')) btn.addEventListener('click', () => {
      $('#chatList').innerHTML = '';
      toast('已新建会话（演示）');
    });
  });

  /* 问答历史 */
  $('#hfSearch').addEventListener('click', () => { state.historyPage = 1; renderHistory(); });
  $('#hfReset').addEventListener('click', () => {
    ['hfKeyword', 'hfState', 'hfScope', 'hfDomain'].forEach((id) => { const el = $('#' + id); if (el.tagName === 'SELECT') el.value = el.options[0].value; else el.value = ''; });
    state.historyPage = 1;
    renderHistory();
  });
  $$('[data-chip-remove]').forEach((btn) => btn.addEventListener('click', () => { btn.closest('.qj-filter__chip').remove(); }));
  $('#historyTbody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-history-open]');
    if (btn) openHistoryDetail(btn.dataset.historyOpen);
  });
  $('#historyTable').addEventListener('click', (e) => {
    const btn = e.target.closest('.qj-table__sort[data-sort]');
    if (!btn) return;
    const key = btn.dataset.sort;
    state.histSort = { key, dir: state.histSort.key === key && state.histSort.dir === 'asc' ? 'desc' : 'asc' };
    renderHistory();
  });
  $('#histPages').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-page-num]');
    if (btn) { state.historyPage = Number(btn.dataset.pageNum); renderHistory(); }
  });
  $$('[data-page-prev], [data-page-next]').forEach((btn) => btn.addEventListener('click', () => {
    const pages = Math.ceil(filteredHistory().length / state.historyPerPage);
    state.historyPage = btn.dataset.pagePrev ? Math.max(1, state.historyPage - 1) : Math.min(pages, state.historyPage + 1);
    renderHistory();
  }));
  $('#drHistoryFollowup').addEventListener('click', () => {
    const r = data.history.find((x) => x.id === state.currentHistoryId);
    closeDrawer('drHistoryDetail');
    setPage('ask');
    $('#askInput').value = r ? `关于「${r.text}」继续追问：` : '';
    $('#askInput').focus();
  });
  $('#drHistoryViewCard').addEventListener('click', () => {
    closeDrawer('drHistoryDetail');
    showAnswerInAsk(state.currentHistoryId);
  });

  /* 知识库 */
  $('#kfSearch').addEventListener('click', renderKnowledge);
  $('#kfReset').addEventListener('click', () => {
    ['kfKeyword', 'kfScope', 'kfDomain', 'kfType'].forEach((id) => { const el = $('#' + id); if (el.tagName === 'SELECT') el.value = el.options[0].value; else el.value = ''; });
    renderKnowledge();
  });
  $('#knowledgeList').addEventListener('click', (e) => {
    const item = e.target.closest('[data-knowledge-open]');
    if (item) openKnowledgeDetail(item.dataset.knowledgeOpen);
  });
  $('#knowledgeList').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const item = e.target.closest('[data-knowledge-open]');
    if (item) { e.preventDefault(); openKnowledgeDetail(item.dataset.knowledgeOpen); }
  });

  /* 反馈池 */
  bindTabs($('#page-feedback'));
  $('#fbSearch').addEventListener('click', renderFeedback);
  $('#fbReset').addEventListener('click', () => {
    ['fbState', 'fbCategory', 'fbDomain'].forEach((id) => { const el = $('#' + id); el.value = el.options[0].value; });
    renderFeedback();
  });
  $('#fbTbody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-fb-open]');
    if (btn) openFeedbackHandle(btn.dataset.fbOpen);
    const view = e.target.closest('[data-fb-view]');
    if (view) openFeedbackView(view.dataset.fbView);
  });
  $('#fbAiTbody').addEventListener('click', (e) => {
    const view = e.target.closest('[data-fb-view]');
    if (view) openFeedbackView(view.dataset.fbView);
    const recheck = e.target.closest('[data-fb-recheck]');
    if (recheck) {
      const f = data.feedback.find((x) => x.id === recheck.dataset.fbRecheck);
      if (!f) return;
      f.handling = 'human';
      f.humanReason = '抽查人员要求重新复核 AI 处理结果。';
      renderFeedback();
      renderAiFeedback();
      toast('已转入需人工确认队列', 'warning');
    }
  });
  $('#fbHandleSubmit').addEventListener('click', submitFeedbackHandle);
  $('#drFvViewCard').addEventListener('click', () => {
    const f = data.feedback.find((x) => x.id === state.currentFeedbackId);
    closeDrawer('drFeedbackView');
    if (f && f.questionId) showAnswerInAsk(f.questionId);
  });
  $('#mtSearch').addEventListener('click', renderMetrics);
  $('#mtReset').addEventListener('click', () => { $('#mtKeyword').value = ''; $('#mtState').value = $('#mtState').options[0].value; renderMetrics(); });
  $('#mtTbody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-metric-edit]');
    if (btn) openMetricEdit(btn.dataset.metricEdit);
  });
  $('#metricSave').addEventListener('click', () => {
    const m = data.metrics.find((x) => x.id === state.currentMetricId);
    if (!m) return;
    m.name = $('#mtName').value;
    m.unit = $('#mtUnit').value;
    m.formula = $('#mtFormula').value;
    m.scope = $('#mtScope').value;
    m.source = $('#mtSource').value;
    m.state = $('#mtStateEdit').value;
    closeDrawer('drMetric');
    toast('指标口径已保存');
    renderMetrics();
  });

  /* 候选审核 */
  bindTabs($('#page-review'));
  $('#cdTbody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cd-open]');
    if (btn) openCandidate(btn.dataset.cdOpen);
  });
  $('#cdApprove').addEventListener('click', submitCandidateReview);
  $('#cdReject').addEventListener('click', () => {
    const c = data.candidates.find((x) => x.id === state.currentCandidateId);
    if (c) {
      const note = $('#cdNote').value.trim();
      if (!note) { toast('驳回请填写复核意见', 'warning'); return; }
      c.state = '已驳回';
      closeDrawer('drCandidate');
      toast('候选已驳回', 'warning');
      renderCandidates();
    }
  });
  $('#pbTbody').addEventListener('click', (e) => {
    const v = e.target.closest('[data-pb-view]');
    if (v) { openPublishedDetail(v.dataset.pbView); return; }
    const d = e.target.closest('[data-pb-deprecate]');
    if (d) {
      const p = data.published.find((x) => x.id === d.dataset.pbDeprecate);
      confirmDialog({ title: '废弃知识', desc: '废弃后该知识不再用于回答，历史版本与复用记录保留；同主题可发布新版本。确认废弃？', okText: '确认废弃' }, (ok) => {
        if (!ok) return;
        p.state = '已废弃';
        toast('知识已废弃', 'warning');
        renderPublished();
      });
      return;
    }
    const r = e.target.closest('[data-pb-restore]');
    if (r) {
      const p = data.published.find((x) => x.id === r.dataset.pbRestore);
      p.state = '已发布';
      toast('知识已恢复');
      renderPublished();
    }
  });

  /* 专家工单 */
  $('#exSearch').addEventListener('click', renderOrders);
  $('#exReset').addEventListener('click', () => {
    ['exState', 'exPriority', 'exScope'].forEach((id) => { const el = $('#' + id); el.value = el.options[0].value; });
    renderOrders();
  });
  $('#exTbody').addEventListener('click', (e) => {
    const o = e.target.closest('[data-order-open]');
    if (o) { openOrder(o.dataset.orderOpen); return; }
    const rf = e.target.closest('[data-refine-open]');
    if (rf) openRefine(rf.dataset.refineOpen);
  });
  $('#orderSubmit').addEventListener('click', submitOrder);
  $('#refineSubmit').addEventListener('click', submitRefine);

  /* 看板 */
  bindTabs($('#page-dashboard'));
  $('#gapTbody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-gap-open]');
    if (btn) openGap(btn.dataset.gapOpen);
  });
  $('#gapSubmit').addEventListener('click', () => {
    const g = data.gaps.find((x) => x.id === state.currentGapId);
    if (!g) return;
    g.state = '已排期';
    closeDrawer('drGap');
    toast('已标记为已排期');
    renderGaps();
  });
}

/* ---------------- 初始化 ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  bind();
  updateShopTags();
  renderHistory();
  renderKnowledge();
  renderFeedback();
  renderAiFeedback();
  renderMetrics();
  renderCandidates();
  renderPublished();
  renderOrders();
  renderGaps();
  applyDemo();
});
