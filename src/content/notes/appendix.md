---
title: 附录：概率、Fokker–Planck、CTMC、VAE 与文献
order: 100
pages: p. 70–84
summary: 讲义附录的索引与要点——概率论回顾、Fokker–Planck 证明、CTMC 存在唯一性、VAE 的其他视角、文献导读。
kind: appendix
status: skeleton
labs: []
---

<span class="todo">附录不单独成篇也可以，但其中的推导值得至少过一遍。原文分别见 materials/source/a-probability.md、b-fokker-planck.md、c-ctmc.md、d-vae.md、e-literature.md。</span>

## A. 概率论回顾（p. 70–71）

- 随机向量、密度、条件密度、条件期望的定义与记号。
- 需要能熟练使用的三个操作：边缘化、条件化、换元。
- 为什么第 3 章的"条件期望 = 边缘场"本质上只是条件期望的基本性质。

<!-- 自测：能否不看讲义写出 E[X | Y=y] 在连续情形下的定义式？ -->

## B. Fokker–Planck 方程的证明（p. 72–73）

- 证明目标：连续性与概率流的关系。
- 与第 2 章、第 4 章的连接：概率路径的演化由该方程描述，因此"同一条路径可以配不同的 SDE"。
- 建议手推一遍，只用到一个测试函数 + 分部积分。

## C. CTMC 的存在性与唯一性（p. 74–76）

- 为什么离散扩散需要一个独立的"是否存在"论证。
- 与第 7 章训练目标合法性的关系。

## D. VAE 的其他视角（p. 77–80）

- 变分下界、正则化视角、与 score matching 的联系。
- 与第 6 章"在潜空间做生成"的关系：VAE 在这里是基础设施，不是主角。

## E. 文献导读（p. 81–84）

| 方向 | 建议读的顺序 | 备注 |
|---|---|---|
| 原始 diffusion | DDPM → score-based SDE | 建立连续时间视角 |
| flow matching | Lipman 等 CFM → rectified flow | 与第 3 章对照 |
| 大规模系统 | DiT → SD3 → Movie Gen | 与第 6 章对照 |
| 离散扩散 | D3PM → 连续时间 CTMC 版本 | 与第 7 章对照 |

<!-- 读完每篇补一行"它相对讲义多讲了什么"，比列书单有用。 -->

## 我的疑问

<!-- 附录里最容易囫囵过去的是 Fokker–Planck 和 VAE 的等价性，写下来再回看。 -->
