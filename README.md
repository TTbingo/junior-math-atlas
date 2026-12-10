# 初中数学知识图谱

> 不是题库，是知识之间的路。83 篇逐篇对应课本的全量正文，87 张原图，18 套可动手的互动实验台——把初中数学的知识点连成一张能走、能查、能学的图谱。

[![在线使用](https://img.shields.io/badge/在线使用-GitHub%20Pages-2563EB?style=flat-square)](https://ttbingo.github.io/junior-math-atlas/)
[![项目展示](https://img.shields.io/badge/项目展示-showcase-7C3AED?style=flat-square)](https://ttbingo.github.io/junior-math-atlas/showcase/)
[![License](https://img.shields.io/badge/纯静态-零依赖-059669?style=flat-square)](src/)

**线上入口**
- GitHub Pages：<https://ttbingo.github.io/junior-math-atlas/>
- WorkBuddy 主站：<https://junior-math-atlas.app.workbuddy.host/?sharecode=LPSYJMHKMD>（链接须带 `sharecode` 参数，否则返回 403）
- 项目展示页：<https://ttbingo.github.io/junior-math-atlas/showcase/>（源码 [`showcase/index.html`](showcase/index.html)）

---

## 它是什么

按人教版（2024 版）义务教育教科书·数学七上至九下组织。每个知识点回答三件事：**这个结论为什么成立**、**它对应课本哪一节**、**遇到题该按什么顺序想**。知识点之间有先修连线，因此它是一张图，而不是一串并列的词条。

| 规模 | 数量 | 说明 |
|---|---|---|
| 知识点正文 | **83 篇** | 数与代数 39 / 图形与几何 35 / 统计与概率 9 |
| 原创配图 | **87 张** | SVG 矢量，图文与数值一一对应 |
| 互动实验台 | **18 套** | 拖动参数即时看到结论变化 |
| 覆盖册次 | **6 册** | 七上 23 / 七下 10 / 八上 10 / 八下 15 / 九上 14 / 九下 11 |

## 三种看法，同一张图

- **交互式螺旋图谱**：83 个节点按册次铺开，连线表示先修依赖；选中一个节点，它的先修链自动高亮。
- **学期泳道**：手机上切换为按学期分道的清单视图，适合快速定位当前学到哪。
- **按册反查 / 领域总览**：从教材册次或三大领域两个维度进入同一批内容。

此外：**跨领域搜索**（支持同义词与常见误写）、**学习进度追踪**（localStorage 保存，可导入导出）、**深浅主题**、**学生自学 / 备课拓展**双模式、**URL 深链**（浏览器前进后退与书签可用）、**打印样式**。

## 快速开始

零外部依赖，纯静态。断网也能浏览。

```bash
# 直接用（不想构建）
双击 dist/index.html

# 从源码重建
python build.py              # 生成 dist/index.html
python build.py --check      # 只校验：83 篇 / 87 图 / id 唯一 / 切片边界
```

- `dist/index.html` 是构建产物，不入库，发布走 `gh-pages` 分支。
- 旧的多页面体系（`content/` `templates/` `assets/`）与构建器 `build_legacy.py` 保留作历史追溯，**不再维护**。

## 每篇正文的十一个板块

| 板块 | 内容 |
|---|---|
| 说明 | 概念是什么、定义里每个条件为什么必要 |
| 使用场景 | 这个知识在生活与中考里怎么用 |
| 注意点 | 最容易忽略的边界条件 |
| **教材定位** | 册次 · 第 X 章 · X.Y 节，附与教材的对应关系及差异 |
| **证明** | 每条按「结论 / 推理 / 关键一步」三层写，不用跳步话术 |
| 解题思路 | 拿到题目先想什么、按什么顺序推 |
| 按场景的例题 | 3 道起，场景不重复，答案逐题验算 |
| 常用推论 | 由本节结论能直接推出的结论 |
| 易错点 | 「错在哪 / 为什么错 / 正确做法」三段对照 |
| 直观理解 | 图示或类比，帮助形成直觉 |
| **关联知识点** | 分前置 / 后续 / 常一起考三类，每类带关系说明 |

## 源码结构

`src/` 是唯一真相源；`python build.py` 从中拼出单文件 `dist/index.html`。

```
src/
  shell.head.html      <head> 起始 + <style>
  styles.css           CSS
  shell.body.html      </style> ... <script>
  app.js               图谱布局、渲染、18 套教具、搜索、进度、路由
  data/
    points.json        83 篇知识点（原始 JSON 文本）
    media-svgs.json    87 张 SVG（原始 JSON 文本）
  shell.foot.html      </script></body></html>
build.py               构建脚本（仅 Python 标准库）
design-demos/          展示页设计稿与方向卡
showcase/              项目展示页（对外门面）
```

**关键约束**：`src/data/*.json` 必须以原始 JSON 文本保存，不可反序列化后重新 `json.dumps`——原始数据含 `<\/span>` 等非标准转义，重新序列化会改变字节。`.gitattributes` 已锁定 `src/**` 与 HTML 为 LF，保证构建逐字节可复现。

公式在数据中已预渲染成 `<span class="math-inline">` 等 HTML，页面不加载 KaTeX；正文**不得残留 LaTeX 反斜杠**（如 `\%`、`\ `，会原样显示成「25\%」「(x,\ y)」）。`python build.py --check` 已加入硬拦截。

## 内容规范（旧体系追溯）

以下内容规范属于旧多页面体系，保留供追溯；新体系改 `src/data/points.json` 时保持字段结构与文案口径不变即可：

1. `sections` 是字典，板块齐全；`why.steps` 每条为 `{conclusion, proof, key}`。
2. 前置写在 `related` 里标 `kind: "前置"`，由它派生，不单设字段。
3. `related` 的 `kind` 只能是 `前置 / 后续 / 常一起考`，三类每类至少一条。
4. 每篇必须有精确到节的 `textbook_ref`；教材未单列的内容定位到它依赖的知识点并说明。
5. 例题 3 道以上，场景取自枚举且同页不重复，答案逐题验算。
6. 正文禁止出现裸知识点 ID；用 `[[m2-05-02]]` 标记，渲染层转成链接。
7. 禁用跳步话术：`显然`、`易证`、`不难看出`。
8. SVG 是 XML：文本中的 `<`、`>` 写成 `&lt;`、`&gt;`。

完整规则见 [`CLAUDE.md`](CLAUDE.md)。
