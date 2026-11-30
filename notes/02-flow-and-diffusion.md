---
title: 流模型与扩散模型
order: 2
pages: p. 7–13
summary: 两类模型的严格定义——用 ODE 定义流模型，用 SDE 定义扩散模型，以及两者的对应关系。
kind: chapter
status: skeleton
labs:
  - Lab 1 · Q1.1（Euler / Euler–Maruyama）
  - Lab 1 · Q2.1（Brownian motion）
  - Lab 1 · Q2.2（Ornstein–Uhlenbeck）
  - Lab 1 · Q3.1（Langevin dynamics）
---

<span class="todo">本章正文由你自己写。原文见 materials/source/02-flow-and-diffusion.md。这一章的两个定义（流 / 扩散）是后面所有训练目标的前提，建议写清楚"为什么需要它"，而不只是抄定义。</span>

## 这一章要回答什么

- 一个"流模型"到底由什么确定？（初始分布 + 向量场）
- 一个"扩散模型"由什么确定？（前向加噪过程 + 逆向去噪过程）
- 同一个 $p_{\text{data}}$ 既可以用 ODE 到达，也可以用 SDE 到达，两者是什么关系？

## 2.1 流模型

### 定义

<!-- 写清楚：flow 是一个映射 ψ_t，满足 d/dt ψ_t(x) = u_t(ψ_t(x))，以及 ψ 的初始条件。 -->

**要覆盖的点**

- 流 $\psi_t$ 与向量场 $u_t$ 的关系（ODE 的解曲线）。
- 为什么"ODE 可逆"意味着你可以从 $t=0$ 推到 $t=1$，也可以从 $t=1$ 退回来。
- $p_t = (\psi_t)_\# p_{\text{init}}$ 中 pushforward 的含义。

### 一个能跑的例子

<!-- Lab 1 Part 1 的 EulerSimulator 就是在离散化这个 ODE，建议在这里写出手推格式与代码的对应。 -->

## 2.2 扩散模型

### 前向过程

<!-- 写清楚：什么时候加噪、加多少、为什么选这个 schedule。 -->

**要覆盖的点**

- 前向 SDE：$dX_t = f(X_t, t)\,dt + g(t)\,dW_t$ 中每一项的角色。
- 为什么前向过程不需要学习（它是人为设定的）。
- 逆向过程为什么要学：时间反演后出现一个依赖 $p_t$ 的漂移项。

### 逆向过程

<!-- 时间反演定理在这里出场；只写结论不难，关键是说明"为什么需要 score"这件事会在第 4 章正式展开。 -->

## 2.3 ODE 与 SDE 的关系

| 视角 | 对象 | 训练目标 | 出现在哪章 |
|---|---|---|---|
| 流模型 | ODE 的向量场 $u_t$ | flow matching | 第 3 章 |
| 扩散模型 | 逆向 SDE 的漂移 | score matching | 第 4 章 |
| 统一 | 概率路径 $p_t$ 的连续性方程 | 同一回事的两种写法 | 第 4 章末 |

<!-- 这一段是本章最有价值的部分，建议用一两句话点明：ODE 与 SDE 共享同一条概率路径，因此可以混用（第 4 章 "Sampling with SDEs"）。 -->

## 与 lab 的对应

| 讲义概念 | Lab 练习 |
|---|---|
| ODE 的 Euler 离散化 | Lab 1 Q1.1 `EulerSimulator` |
| SDE 的 Euler–Maruyama 离散化 | Lab 1 Q1.1 `EulerMaruyamaSimulator` |
| 布朗运动 / Wiener 过程 | Lab 1 Q2.1 `BrownianMotion` |
| Ornstein–Uhlenbeck 过程 | Lab 1 Q2.2 `OUProcess` |
| Langevin 动力学 | Lab 1 Q3.1 `LangevinSDE` |

## 我的疑问

<!-- 例如：为什么扩散模型的噪声尺度要跟 schedule 绑定？Euler 与 Euler–Maruyama 的误差阶数差异体现在哪？ -->
