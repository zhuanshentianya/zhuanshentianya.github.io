---
title: 构建大规模图像 / 视频生成器
order: 6
pages: p. 41–53
summary: 工程侧的三件事——网络架构怎么设计、为什么要在 latent space 里做、以及 SD3 与 Movie Gen 的实例。
kind: chapter
status: skeleton
labs: []
---

<span class="todo">本章正文由你自己写。原文见 materials/source/06-large-scale.md（p.41–53）。这是全书最"工程"的一章，数学少，但决定了前四章的模型能不能真的放大。</span>

## 这一章要回答什么

- 前面几章的模型是"在高维像素上"还是"在低维潜空间上"运行？为什么？
- 网络需要什么性质（时间条件怎么注入、位置编码怎么做）？
- SD3 与 Movie Gen 各自的技术选择说明了什么趋势？

## 6.1 网络架构

### 要覆盖的点

- 时间 $t$ 如何进入网络（embedding + 调制）。
- 为什么主流是 U-Net 与 Transformer（DiT）两条线。
- 与第 3 章向量场、第 4 章 score 的接口：网络输出的是 $u$ 还是 $s$ 还是 $\epsilon$，三者如何互换。

| 架构 | 代表 | 优点 | 代价 |
|---|---|---|---|
| U-Net | 早期 diffusion | 多尺度、稳定 | 分辨率扩展受限 |
| DiT / Transformer | SD3、Movie Gen | 可扩展性好 | 显存与训练成本高 |

## 6.2 在潜空间工作：VAE

### 为什么要压缩

<!-- 写清楚动机：像素维度过高，直接建模浪费容量；用 VAE 把 x 压到 z，扩散/流模型在 z 上学。 -->

### VAE 的三个角色

1. 编码器给出潜变量分布 $q(z|x)$；
2. 重建损失保证信息不丢；
3. KL 项约束潜空间形状，使其接近高斯（与初始分布对齐）。

<!-- 提示：讲义附录 D（p.77–80）从多个角度重述 VAE，建议读完后在本节补一段自己的理解。 -->

### 潜空间扩散的取舍

| 取舍 | 影响 |
|---|---|
| 压缩率越高 | 生成越快，但细节上限下降 |
| 重建质量 | 直接决定最终样本质量上限 |
| 潜空间分布形状 | 会不会让高斯初始化变得不合适 |

## 6.3 案例：Stable Diffusion 3 与 Meta Movie Gen

### 对比

| 维度 | SD3 | Movie Gen |
|---|---|---|
| 骨干 | MMDiT（多模态 Transformer） | Transformer + 时序建模 |
| 训练目标 | rectified flow / flow matching | flow matching |
| 任务 | 文生图 | 文生视频 + 编辑 |

<!-- 重点不是背参数，而是回答：为什么这两家的选择都倒向 flow matching + Transformer？ -->

## 我的疑问

<!-- 例如：latent 空间的分布真的接近高斯吗？视频模型的时间轴是怎么接入同一个 t 的？ -->
