export interface Paper {
  slug: string;
  shortTitle: string;
  title: string;
  authors: string[];
  venue: string;
  recognition?: string;
  year: number;
  topics: string[];
  summary: string;
  question: string;
  approach: string;
  evidence: string;
  sourceNote: string;
  links: { label: string; href: string; download?: boolean }[];
  citation: string;
}

import type { Lang } from '../lib/i18n';

export const papers: Paper[] = [
  {
    slug: 'thinking-in-flow',
    shortTitle: 'Thinking in Flow',
    title: 'Thinking in Flow: A Dissipative Stabilization Operator for Robust Autoregressive Reasoning',
    authors: ['Yujie Huang', 'Wenwu He', 'Zhuo-Xu Cui'],
    venue: 'ICML 2026',
    recognition: 'Spotlight',
    year: 2026,
    topics: ['LLM Reasoning', 'Dynamical Systems', 'Robustness'],
    summary: '把长程推理看作动态过程，通过连续时间的思维状态与选择性干预，让语言模型在干扰中保持更稳定的推理轨迹。',
    question: '当无关线索持续进入上下文，语言模型怎样避免推理漂移，并在长程生成中积累有效证据？',
    approach: 'Thinking in Flow 将自回归解码视为受扰动的动力系统，以轻量 Neural ODE 控制器维护具有耗散性的连续思维状态。需求—供给门控决定何时干预，方向门控决定如何调整表示。',
    evidence: '论文给出受控思维动力学的适定性、耗散性与增量稳定性分析，并在 Llama 和 Qwen 系列的数学推理任务中研究干扰与语义扰动下的鲁棒性。',
    sourceNote: '论文信息与研究概述来自 ICML 2026 官方论文页面。',
    links: [
      { label: 'ICML 页面', href: 'https://icml.cc/virtual/2026/poster/65866' },
      { label: 'OpenReview', href: 'https://openreview.net/forum?id=9IQpUEKOGM' },
    ],
    citation: '@inproceedings{huang2026thinking,\n  title={Thinking in Flow: A Dissipative Stabilization Operator for Robust Autoregressive Reasoning},\n  author={Huang, Yujie and He, Wenwu and Cui, Zhuo-Xu},\n  booktitle={International Conference on Machine Learning},\n  year={2026}\n}',
  },
  {
    slug: 'planning-signals-cot',
    shortTitle: 'Planning Signals in CoT Agents',
    title: 'Measurable planning signals rarely govern action in chain-of-thought language agents',
    authors: ['Yujie Huang', 'Wenwu He', 'Yang Liu', 'Dong Liang', 'Zhuo-Xu Cui'],
    venue: 'arXiv preprint',
    year: 2026,
    topics: ['CoT Agents', 'Decision Dynamics', 'Interpretability'],
    summary: '在漂移两步决策任务上检验思维链（CoT）语言智能体：隐藏层虽出现可测量的规划信号，但实际行动控制仍由近期结果学习主导，规划影响不足十分之一。',
    question: '当思维链语言智能体通过外部工具改变环境并面对结果变化时，支配其行动的究竟是规划策略，还是更简单的启发式与习惯？',
    approach: '在开启与关闭 CoT 条件下，我们在漂移两步决策任务上评估了来自三个谱系的四个开源权重语言模型；一方面仅基于行动拟合动态隐马尔可夫模型以分离不同决策策略，另一方面跨 175 个 Transformer 层进行受控探针分析。',
    evidence: '行动建模表明，CoT 打破动作重复主要依靠放大近期结果学习而非规划，规划在总影响中占比低于十分之一，从未主导任何行为模式，在策略冲突试次中翻转的决策不足 5%。探针实验则显示，CoT 抑制了习惯痕迹并在隐藏层构建出与历史无关的规划信号，但跨架构下内部信号强度并不对应实际的行为控制。',
    sourceNote: '论文信息、实验结论与 BibTeX 依据公开 arXiv 预印本（arXiv:2612.24075，2026 年 12 月提交）。',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2612.24075' },
      { label: 'arXiv PDF', href: 'https://arxiv.org/pdf/2612.24075' },
    ],
    citation: '@misc{huang2026measurable,\n  title={Measurable planning signals rarely govern action in chain-of-thought language agents},\n  author={Yujie Huang and Wenwu He and Yang Liu and Dong Liang and Zhuo-Xu Cui},\n  year={2026},\n  eprint={2612.24075},\n  archivePrefix={arXiv},\n  primaryClass={cs.AI},\n  url={https://arxiv.org/abs/2612.24075}\n}',
  },
  {
    slug: 'right-fact-wrong-person',
    shortTitle: 'Right Fact, Wrong Person',
    title: 'Right Fact, Wrong Person: Tracing Shared-Source Retrieval Across Model Scales and Architectures',
    authors: ['Yujie Huang', 'Wenwu He', 'Zhuo-Xu Cui'],
    venue: 'arXiv preprint',
    year: 2026,
    topics: ['Mechanistic Interpretability', 'Knowledge Editing', 'Attention Circuits'],
    summary: '当两位人物共享同一事实时，仅编辑其中一人会导致未修改人物的答案随之溢出。我们将这一现象追踪至不到 0.9% 的注意力头组成的共享源指针检索电路。',
    question: '当语言模型对两位共享事实的人物都能准确作答时，它真的是分别独立读取各自的记忆，还是在共享同一个底层来源？',
    approach: '论文将跨人物溢出机制拆解为两阶段共享源指针检索电路：未修改人物的局部记忆保持完好（97.8% 直到末层仍保留原值），但早期指针头（位于或低于校准编辑层）在编辑前即写入共享指针，8–20 个稀疏的晚期读出头再沿编码句槽位置的 3D 位置子空间，将最终查询转向首位人物的值。',
    evidence: '在 10 个开源模型（4B–32B，涵盖 Qwen3、Gemma3、Qwen2.5 与混合架构 Qwen3.5）中，9 个模型出现跨人物溢出，且 99.1% 仅发生在被编辑人物位于前序位置时。阶段一指针阻断挽回 96.4% 的溢出；阶段二利用四个固定 3D 引导向量最高修复 100%，反向引导则能在高达 99.5% 的配对中交换不同国家的答案；该冻结电路还能零样本迁移至 ROME、MEMIT、AlphaEdit、CAA、3-shot IKE 与 0-shot 更新六类编辑范式。',
    sourceNote: '论文信息、实验结果与 BibTeX 依据公开 arXiv 预印本（arXiv:2612.01038，2026 年 12 月提交）。',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2612.01038' },
      { label: 'arXiv PDF', href: 'https://arxiv.org/pdf/2612.01038' },
    ],
    citation: '@misc{huang2026rightfactwrongperson,\n  title={Right Fact, Wrong Person: Tracing Shared-Source Retrieval Across Model Scales and Architectures},\n  author={YuJie Huang and WenWu He and Zhuo-Xu Cui},\n  year={2026},\n  eprint={2612.01038},\n  archivePrefix={arXiv},\n  primaryClass={cs.AI},\n  url={https://arxiv.org/abs/2612.01038}\n}',
  },
  {
    slug: 'her-pde',
    shortTitle: 'HER-PDE',
    title: 'Hypothesize, Evaluate, Refine: A Scientific Agent for Open-Form PDE Discovery with Unknown Spatial Coefficient Fields',
    authors: ['Yujie Huang', 'Wenwu He', 'Zhuoer Lin', 'Congcong Liu', 'Dong Liang', 'Zhuo-Xu Cui'],
    venue: 'arXiv preprint',
    year: 2026,
    topics: ['Scientific Agents', 'PDE Discovery', 'AI for Science'],
    summary: '让科学智能体提出、评估并修正方程假设，同时发现开放形式的 PDE 结构与未知空间系数场。',
    question: '在空间性质不均匀的介质中，能否同时发现控制动力学的微分算子，以及决定其局部作用的未知系数场？',
    approach: 'HER-PDE 将 LLM 科学智能体与假设评估接口 HEI 耦合：智能体组合完整的表达式树；HEI 仅拟合假设中声明的系数场，并利用两种激励下的短时预测反馈引导全局探索与局部修正。',
    evidence: '作者更新稿在七类二维 PDE、35 个环境、105 次运行中报告 70/105 次精确结构恢复与 94.3% Pass@3。在实测微生物轨迹的技术重复验证中，所发现有效模型相对重新拟合的线性参考模型降低 15.7% 连续预测误差。',
    sourceNote: '本页研究概述与结果依据作者提供的 41 页更新稿；公开 arXiv v1 的标题、实验与结果有所不同。作者列表与下方 BibTeX 对应公开 arXiv v1。',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2608.27475' },
      { label: '作者更新稿 PDF', href: '/papers/HER-PDE.pdf', download: true },
    ],
    citation: '@misc{huang2026hypothesize,\n  title={Hypothesize, Evaluate, Refine: A Scientific Agent for PDE Discovery with Unknown Spatial Coefficient Fields},\n  author={YuJie Huang and WenWu He and ZhuoEr Lin and Congcong Liu and Dong Liang and Zhuo-Xu Cui},\n  year={2026},\n  eprint={2608.27475},\n  archivePrefix={arXiv},\n  primaryClass={cs.AI},\n  url={https://arxiv.org/abs/2608.27475}\n}',
  },
];

const english: Record<string, Pick<Paper, 'summary' | 'question' | 'approach' | 'evidence' | 'sourceNote' | 'links'>> = {
  'thinking-in-flow': {
    summary: 'Stabilizing long-horizon language-model reasoning with a continuous thought state and selective intervention.',
    question: 'How can a language model avoid reasoning drift and accumulate useful evidence when irrelevant cues persist in a long context?',
    approach: 'Thinking in Flow models autoregressive decoding as a perturbed dynamical system. A lightweight Neural ODE controller maintains a dissipative continuous thought state. A demand–supply gate determines when to intervene; a direction gate determines how to steer the representation.',
    evidence: 'The paper analyzes well-posedness, dissipativity, and incremental stability, and studies robustness to distractions and semantic perturbations on mathematical reasoning tasks using the Llama and Qwen model families.',
    sourceNote: 'Paper metadata and the research overview are based on the official ICML 2026 paper page.',
    links: [{ label: 'ICML page', href: 'https://icml.cc/virtual/2026/poster/65866' }, { label: 'OpenReview', href: 'https://openreview.net/forum?id=9IQpUEKOGM' }],
  },
  'planning-signals-cot': {
    summary: 'Evaluating chain-of-thought language agents on a drifting two-step decision task shows that hidden-layer planning signals emerge under CoT yet account for under one-tenth of actual behavioural control.',
    question: 'When chain-of-thought language agents act on changing environments through external tools, are their choices governed by genuine planning or by simpler outcome-driven heuristics?',
    approach: 'We evaluate four open-weights language models across three lineages on a drifting two-step decision task with CoT enabled or disabled. We fit a dynamic hidden Markov model to actions alone to separate competing decision strategies, and run controlled probes across 175 transformer layers.',
    evidence: 'Action modelling shows that CoT breaks action repetition mainly by amplifying recent-outcome learning rather than planning, leaving planning below one-tenth of total influence; planning never leads any behavioural mode and flips fewer than 5% of decisions on conflict trials. Controlled probes across 175 transformer layers show CoT suppresses habit traces and builds history-independent planning signals internally, yet internal signal strength does not track behavioural control across architectures.',
    sourceNote: 'Paper metadata, experimental results, and BibTeX follow the public arXiv preprint (arXiv:2612.24075, submitted December 2026).',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2612.24075' }, { label: 'arXiv PDF', href: 'https://arxiv.org/pdf/2612.24075' }],
  },
  'right-fact-wrong-person': {
    summary: 'Tracing cross-entity editing spillover across ten open-weight models to a sparse Shared-Source Pointer Retrieval circuit of fewer than 0.9% of attention heads.',
    question: 'When a language model answers accurately about two people who share a fact, does it read each person independently—or route both queries through a shared source?',
    approach: 'We decompose spillover into a two-stage Shared-Source Pointer Retrieval circuit. The unchanged partner’s local memory stays intact (97.8% retains the original value through the final layer), yet Early Pointer Heads at or below the calibrated edit layer write a shared pointer before any edit, and 8–20 sparse Late Readout Heads above that layer steer the final query along a 3D positional subspace onto the earlier entity’s value.',
    evidence: 'Across ten open-weight models (4B–32B; Qwen3, Gemma3, Qwen2.5, and hybrid Qwen3.5), nine exhibit spillover, with 99.1% occurring only when the edited entity precedes the unchanged partner. Stage 1 Pointer Blocking rescues 96.4% of spillovers; Stage 2 3D Query Steering with four fixed vectors repairs up to 100%, and reversing it swaps distinct-country answers in up to 99.5% of pairs. The frozen circuit transfers zero-shot across six editing paradigms (ROME, MEMIT, AlphaEdit, CAA, 3-shot IKE, and 0-shot updates).',
    sourceNote: 'Paper metadata, experimental results, and BibTeX follow the public arXiv preprint (arXiv:2612.01038, submitted December 2026).',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2612.01038' }, { label: 'arXiv PDF', href: 'https://arxiv.org/pdf/2612.01038' }],
  },
  'her-pde': {
    summary: 'A scientific agent that hypothesizes, evaluates, and refines open-form PDE structures together with unknown spatial coefficient fields.',
    question: 'Can we jointly discover a governing differential operator and the unknown coefficient fields that determine its local action in heterogeneous media?',
    approach: 'HER-PDE couples an LLM scientific agent with the Hypothesis Evaluation Interface (HEI). The agent composes complete expression trees; HEI fits only the fields declared in each hypothesis and scores short-horizon prediction across two excitations, guiding global exploration and local refinement.',
    evidence: 'The author’s updated manuscript reports 70/105 exact structure recoveries and 94.3% Pass@3 across seven two-dimensional PDE families and 35 environments. In technical-repeat validation on measured microbial trajectories, the discovered effective model reduces continuous-prediction error by 15.7% relative to a refitted linear reference.',
    sourceNote: 'This overview and its results follow the author’s updated 41-page manuscript. The public arXiv v1 has a different title, experimental scope, and results. The author list and BibTeX below refer to the public arXiv v1.',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2608.27475' }, { label: 'Updated manuscript PDF', href: '/papers/HER-PDE.pdf', download: true }],
  },
};

export function getPapers(lang: Lang = 'en'): Paper[] {
  return lang === 'en' ? papers.map(paper => ({ ...paper, ...english[paper.slug] })) : papers;
}
