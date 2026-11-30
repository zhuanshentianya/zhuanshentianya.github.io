---
title: Guidance：如何按 prompt 生成
order: 5
pages: p. 34–40
summary: 从"训练时条件化"到"推理时引导"，讲清 vanilla guidance 与 classifier-free guidance 的取舍。
kind: chapter
status: skeleton
labs:
  - Lab 3 · MNIST + CFG（尚未开始）
---

<span class="todo">本章正文由你自己写。原文见 materials/source/05-guidance.md（p.34–40）。这一章的坑在于：CFG 的公式很短，但"为什么这样加权就等于加强条件"需要解释清楚。</span>

## 这一章要回答什么

- 条件生成的目标是 $p(x \mid y)$，为什么不能直接把 $y$ 喂进网络了事？
- 无分类器引导（CFG）为什么能在不额外训练分类器的情况下"加强"条件？
- 引导强度这个超参数在调什么？

## 5.1 朴素引导（Vanilla Guidance）

### 核心公式

<!-- 写出用贝叶斯分解得到的两项：
     条件 score = 边缘 score + ∇ log p(y|x)
     并说明：第二项就是一个"分类器"的梯度，所以这叫 classifier guidance。 -->

### 代价

<!-- 需要额外训练一个带噪分类器；分类器对噪声很敏感；分布偏移问题。 -->

## 5.2 Classifier-Free Guidance

### 做法

<!-- 同时训练条件和无条件两个模式（dropout 掉 y），推理时用
     score_cfg = score_uncond + w · (score_cond − score_uncond)
     把 w>1 解释成"沿条件方向外推"。 -->

### 直觉

<!-- 建议配一段自己的话：w=0 退化成无条件，w=1 是普通条件生成，w>1 增大条件的影响但牺牲多样性。 -->

### 参数与权衡

| 引导强度 $w$ | 条件符合度 | 样本多样性 | 常见用途 |
|---|---|---|---|
| 0 | 无 | 最高 | 无条件采样 |
| 1 | 中 | 高 | 一般条件生成 |
| 3–8 | 高 | 低 | 图像生成常用 |

<!-- 提示：这一节可以补一张自己跑出来的对比图（Lab 3 里有望做到），比文字有说服力。 -->

## 与前后章的衔接

- 前接第 4 章：guidance 本质是对 score 做线性组合，所以必须先有 score 的语言。
- 后接第 6 章：真实系统（SD3、Movie Gen）都是在 latent space 里做 CFG。

## 我的疑问

<!-- 例如：CFG 会不会改变边缘分布的可积性？为什么 w 太大容易出现"过饱和"的图？ -->
