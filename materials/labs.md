# 课程 Lab 与讲义章节的对应

讲义：*An Introduction to Flow Matching and Diffusion Models*（MIT 6.S184, 2026，84 页）
Lab 仓库：<https://github.com/eje24/iap-diffusion-labs>（`2026` 分支，MIT 协议）

## 本地文件位置

| Lab | 你机器上的路径 | 大小 |
|---|---|---|
| Lab 1 《Simulating ODEs and SDEs》 | `~/Documents/课程/数据科学与编程/lab_one.ipynb` | 49 cells / 5 个练习 |
| Lab 2 《Flow Matching and Score Matching》 | `~/Documents/课程/数据科学与编程/lab_two.ipynb` | 79 cells / 6 个练习 |
| Lab 3 《MNIST + CFG + DiT + VAE》 | **尚未下载** | — |

> 两个 lab 存在「数据科学与编程」目录下，和课程内容无关，容易找不到。写笔记时按上面的路径引用即可。
>
> Lab 3 若需要，从官方仓库的 `labs/lab_three.ipynb` 取；`solutions/` 下另有 `*_complete.ipynb` 参考答案。

## Lab 1 → 第 2 章

| 练习 | 内容 | 要实现的类 | 对应讲义 |
|---|---|---|---|
| Q1.1 | ODE / SDE 的数值积分 | `EulerSimulator` / `EulerMaruyamaSimulator` | §2.1–2.2, p. 7–13 |
| Q2.1 | 布朗运动 | `BrownianMotion` | §2.2 前向过程 |
| Q2.2 | Ornstein–Uhlenbeck 过程 | `OUProcess` | §2.2 前向过程 |
| Q3.1 | Langevin 动力学 | `LangevinSDE` | §2.2 逆向过程 |
| Q3.2 | OU 作为 Langevin 的特例 | —（推导题） | §2.2 |

## Lab 2 → 第 3、4 章

| 练习 | 内容 | 要实现的类 | 对应讲义 |
|---|---|---|---|
| P2.1 | $\alpha_t$、$\beta_t$ 与高斯条件路径 | `LinearAlpha` / `GaussianConditionalProbabilityPath` | §3.1, p. 14–16 |
| P2.2 | 条件概率路径采样 | — | §3.1 |
| P2.3 | 条件向量场 | — | §3.2, p. 16–19 |
| P2.4 | 条件 score | — | §4.1, p. 25–27 |
| P3.1 | CFM 训练循环 | `ConditionalFlowMatchingTrainer` | §3.3, p. 19–24 |
| P3.2 | score 网络 | `MLPScore` | §4.3, p. 31–33 |
| Q3.3 | 从边缘流推边缘 score | `ScoreFromVectorField` | §4.1, p. 25–27 |
| P4.1 | 线性概率路径（OT） | `LinearConditionalProbabilityPath` | §3.1, p. 22 |
| P4.3 | 任意源分布 → 目标分布 | — | §3.3 |

## 建议的读法

1. **先 Lab 1 再读第 2 章**。Euler / Euler–Maruyama 的代码写过一次，第 2 章的定义会立刻具体起来。
2. **第 3 章配 Lab 2 的 Part 2 → Part 3.1**。条件路径 → 条件向量场 → CFM 训练，正好是讲义 §3.1 → §3.2 → §3.3 的顺序。
3. **第 4 章配 Lab 2 的 P2.4 / P3.2 / Q3.3**。Q3.3 是本章最关键的桥：用训练好的 flow 模型导出 score，再拿去 SDE 采样。
4. **第 5、6 章要 Lab 3**。CFG 与 latent diffusion 的完整链路只在 Lab 3 里跑得起来；不跑 lab 的话，至少把 §6.3 的两个案例读透。

## 笔记里引用 lab 的写法

```markdown
| 讲义概念 | Lab 练习 |
|---|---|
| 条件向量场闭式 | Lab 2 P2.3（`lab_two.ipynb`，Part 2） |
```

在正文里提到代码时，写清楚 **lab 编号 + Part + 类名**，方便半年后自己回查。
