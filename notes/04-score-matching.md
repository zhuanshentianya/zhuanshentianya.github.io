---
title: Score 函数与 Score Matching
order: 4
pages: p. 25–33
summary: 用 score 描述概率路径，从任意 SDE 采样，并把 score matching 与 flow matching 统一起来。
kind: chapter
status: skeleton
labs:
  - Lab 2 · P2.4（条件 score）
  - Lab 2 · P3.2（MLP score 网络）
  - Lab 2 · Q3.3（从边缘流推出边缘 score）
---

<span class="todo">本章正文由你自己写。原文见 materials/source/04-score-matching.md（p.25–33）。核心是把"向量场"的语言换成"score"的语言，并说明为什么换完就能用 SDE 采样。</span>

## 这一章要回答什么

- score 是什么，为什么它决定了一个分布（差一个常数）
- 为什么有了 score 就能用 SDE 采样，而不只是用 ODE
- score matching 与 flow matching 是两种方法，还是同一件事的两种坐标

## 4.1 条件 score 与边缘 score

<!-- 写清楚记号：s_t(x) = ∇_x log p_t(x)，以及条件版本 s_t(x|z)。
     重点：条件 score 对高斯路径有闭式（因为条件分布是高斯，直接对 log 密度求梯度），
     这和第 3 章"条件向量场有闭式"是同一个套路的第二次出现。 -->

### 与向量场的关系

<!-- 这是本章最该写透的一个等式：u_t 与 s_t 之间只差一个由 p_t 决定的项。
     写出该关系后，第 3 章训练好的 flow 模型可以直接拿来当 score 用（Lab 2 Q3.3 就是做这件事）。 -->

## 4.2 用 SDE 采样

### 两个方向

| 方向 | 方程 | 需要什么 |
|---|---|---|
| 前向（加噪） | 人为设定的 SDE | 什么都不用学 |
| 逆向（去噪） | 时间反演的 SDE | score $\nabla \log p_t$ |

<!-- 建议在这里写"同一个 score，可以配无数个 SDE"这件事：ODE 采样、DDPM 式离散化、probability flow ODE 都是它的特例。这是本章理解深度的分水岭。 -->

### 采样器对比

| 采样方式 | 随机性 | 步数 | 备注 |
|---|---|---|---|
| 概率流 ODE | 无 | 少 | 与第 3 章的 flow 等价 |
| 逆向 SDE（Euler–Maruyama） | 有 | 多 | 每步注入噪声 |
| 高阶 / 自适应 | 视实现 | 更少 | 工程优化 |

## 4.3 Score Matching

### 目标函数

<!-- 写出去噪 score matching 的损失：采 x_t = α_t z + β_t ε，回归 -ε/β_t 之类。
     注意：具体系数以讲义为准，别凭记忆抄。 -->

### 为什么不需要知道 p_t 的归一化常数

<!-- 一句话：score 是对 x 求梯度，归一化常数被消掉了。这条是 score-based 方法能成立的根基。 -->

### 与 CFM 的统一

<!-- 建议画一张对照表：同一个条件高斯路径，条件向量场与条件 score 的表达式如何互换。 -->

## 与 lab 的对应

| 讲义概念 | Lab 练习 |
|---|---|
| 条件 score 闭式 | Lab 2 P2.4 |
| score 网络（MLP 输出 score） | Lab 2 P3.2 `MLPScore` |
| 从边缘流推边缘 score | Lab 2 Q3.3 `ScoreFromVectorField` |

## 我的疑问

<!-- 例如：SDE 采样为什么比 ODE 慢（随机项带来的方差？）；不同 schedule 对 score 的量级有什么影响？ -->
