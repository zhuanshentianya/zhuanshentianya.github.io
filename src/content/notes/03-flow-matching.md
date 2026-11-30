---
title: Flow Matching
order: 3
pages: p. 14–24
summary: 从条件概率路径出发，构造可学习的条件向量场，再证明它训练出的正是边缘向量场——CFM 的核心定理。
kind: chapter
status: skeleton
labs:
  - Lab 2 · P2.1（线性 α_t / β_t）
  - Lab 2 · P2.2（Gaussian conditional path）
  - Lab 2 · P2.3（条件向量场）
  - Lab 2 · P4.1（线性概率路径）
  - Lab 2 · P3.1（CFM trainer）
  - Lab 2 · P4.3（任意源到目标的桥接）
---

<span class="todo">这是全书的核心章，建议写得最细。原文见 materials/source/03-flow-matching.md（p.14–24）。三段结构：先有路径，再有向量场，最后才谈怎么学。</span>

## 这一章要回答什么

- 直接回归边缘向量场 $u_t$ 为什么做不到？（因为 $u_t$ 未知，甚至写不出闭式）
- 引入"条件"路径为什么就变得可学了？
- 条件向量场的期望为什么恰好等于边缘向量场？（定理 9 / 定理 12 那条线）

## 3.1 条件概率路径与边缘概率路径

### 定义

<!-- 写清楚两个层次的路径：
     1) 条件路径 p_t(·|z)：给定一个数据点 z，从噪声到 z 的插值；
     2) 边缘路径 p_t = ∫ p_t(·|z) p_data(z) dz。
     关键点：条件路径是我们自己选的，边缘路径是我们真正想要的，但只知道前者。 -->

### 常用路径

| 路径 | 形式 | 特点 | 讲义位置 |
|---|---|---|---|
| 高斯路径（VP 类） | $x = \alpha_t z + \beta_t \epsilon$ | 加噪视角，与 diffusion 一致 | p. 15 |
| 线性（OT）路径 | $x = t z + (1-t)\epsilon$ | 轨迹更直，采样步数少 | p. 22 |

<!-- 提示：两条路径的差别最终体现在"轨迹有多弯"，这也是 flow matching 比传统 diffusion 采样更快的直接原因。 -->

## 3.2 条件向量场与边缘向量场

### 要写清楚的三个对象

1. 条件向量场 $u_t^{\text{target}}(x|z)$：由 $\psi_t(\cdot|z)$ 求导得到，有闭式。
2. 边缘向量场 $u_t^{\text{flow}}(x)$：真正驱动采样的场，但没有闭式。
3. 两者关系：$u_t^{\text{flow}}(x) = \mathbb{E}[u_t^{\text{target}}(x|z) \mid X_t = x]$——**这是全章最该强调的一步**。

<!-- 建议在这里补一段"为什么条件期望里用到的是后验"，讲义里有一个完整的推导线，值得逐步跟一遍。 -->

### 推导脉络（自己写一遍）

<!-- 建议按这个顺序手写：
     (1) 由 ODE 定义得到 d/dt ψ_t(x|z) = u_t(ψ_t(x|z)|z)
     (2) 代入 ψ_t(x|z) = α_t z + β_t x，解出 u_t^target
     (3) 写出 CFM 损失的期望形式
     (4) 说明 minimizer 就是边缘向量场
-->

## 3.3 学习边缘向量场

### 损失函数

<!-- 写出 CFM 目标，并解释两个细节：
     1) 采样时 t、z、x 各自怎么来；
     2) 为什么训练时用条件场做回归标签是合法的（它只是把边缘场的回归问题重参数化了）。
-->

### 算法流程

| 步骤 | 做什么 |
|---|---|
| 1 | 采 $z \sim p_{\text{data}}$，$\epsilon \sim \mathcal{N}(0, I)$ |
| 2 | 采 $t \sim \mathcal{U}[0,1]$（或重要性采样） |
| 3 | 构造 $x_t = \alpha_t z + \beta_t \epsilon$ |
| 4 | 回归 $u_\theta(x_t, t) \to u_t^{\text{target}}(x_t|z)$ |

### 与扩散模型训练目标的关系

<!-- 一句话点明：CFM 的回归目标和 score matching 的 denoising 目标，在形式上是同一族的"去噪回归"。 -->

## 与 lab 的对应

| 讲义概念 | Lab 练习 |
|---|---|
| $\alpha_t, \beta_t$ 的实现 | Lab 2 P2.1 `LinearAlpha` / `GaussianConditionalProbabilityPath` |
| 条件路径采样 | Lab 2 P2.2 |
| 条件向量场公式 | Lab 2 P2.3 |
| 线性路径（OT） | Lab 2 P4.1 `LinearConditionalProbabilityPath` |
| CFM 训练循环 | Lab 2 P3.1 `ConditionalFlowMatchingTrainer` |
| 任意分布之间的桥接 | Lab 2 P4.3 |

## 我的疑问

<!-- 常见的卡点，写下来再回看：
     - 条件期望那一步为什么能等价替换？
     - t 的采样分布为什么可以随便选（不影响最优解）？
     - 线性路径的"直"到底是在什么度量下最优？ -->
