import type { VisualId } from "@/content/schema";

function Frame({
  title,
  caption,
  children,
}: {
  title?: string;
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[28px] border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-5 md:p-6">
      {title ? <div className="mb-4 text-base font-semibold text-[color:var(--text)]">{title}</div> : null}
      {children}
      {caption ? <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">{caption}</p> : null}
    </div>
  );
}

function Pill({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "accent" | "soft" }) {
  const toneClass =
    tone === "accent"
      ? "bg-[color:var(--accent-soft)] text-[color:var(--accent-strong)]"
      : tone === "soft"
        ? "bg-[color:var(--secondary-soft)] text-[color:var(--secondary-strong)]"
        : "bg-[color:var(--surface)] text-[color:var(--text)]";

  return <span className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${toneClass}`}>{children}</span>;
}

function AiLandscapeVisual({ title, caption }: { title?: string; caption?: string }) {
  return (
    <Frame title={title} caption={caption}>
      <div className="flex flex-col items-start gap-4">
        <div className="w-full rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">AI</div>
          <div className="mt-4 ml-4 rounded-[20px] border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-4">
            <div className="text-sm font-semibold text-[color:var(--text)]">机器学习</div>
            <div className="mt-4 ml-4 rounded-[18px] border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
              <div className="text-sm font-semibold text-[color:var(--text)]">深度学习</div>
              <div className="mt-4 ml-4 rounded-[16px] bg-[color:var(--accent-soft)] p-4 text-[color:var(--accent-strong)]">
                <div className="text-sm font-semibold">大模型</div>
                <div className="mt-1 text-sm leading-6">深度学习规模化后的典型产物</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Pill>目标层</Pill>
          <Pill>方法层</Pill>
          <Pill>模型层</Pill>
          <Pill tone="accent">规模层</Pill>
        </div>
      </div>
    </Frame>
  );
}

function VectorSpaceVisual({ title, caption }: { title?: string; caption?: string }) {
  return (
    <Frame title={title} caption={caption}>
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">一个对象 = 一个向量</div>
          <div className="mt-4 flex items-center gap-3">
            <Pill tone="accent">猫</Pill>
            <span className="text-sm text-[color:var(--muted)]">→</span>
            <div className="rounded-xl bg-[color:var(--surface-muted)] px-3 py-2 font-mono text-sm text-[color:var(--text)]">
              [0.4, 0.8, 0.2, 0.7]
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">向量让一个对象可以被多维数字一起描述。</p>
        </div>
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">很多向量 = 一个矩阵</div>
          <div className="mt-4 overflow-hidden rounded-xl border border-[color:var(--border)]">
            <div className="grid grid-cols-[72px_1fr_1fr_1fr] bg-[color:var(--surface-muted)] text-sm">
              <div className="px-3 py-2">对象</div>
              <div className="px-3 py-2">d1</div>
              <div className="px-3 py-2">d2</div>
              <div className="px-3 py-2">d3</div>
            </div>
            {[
              ["猫", "0.4", "0.8", "0.2"],
              ["狗", "0.5", "0.7", "0.3"],
              ["鸟", "0.2", "0.3", "0.9"],
            ].map((row) => (
              <div key={row[0]} className="grid grid-cols-[72px_1fr_1fr_1fr] border-t border-[color:var(--border)] text-sm">
                {row.map((cell) => (
                  <div key={cell} className="px-3 py-2 text-[color:var(--text)]">{cell}</div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function EmbeddingAnalogyVisual({ title, caption }: { title?: string; caption?: string }) {
  return (
    <Frame title={title} caption={caption}>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">语义关系 1</div>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <Pill tone="accent">中国</Pill>
            <span className="text-[color:var(--muted)]">+</span>
            <Pill>首都关系</Pill>
            <span className="text-[color:var(--muted)]">≈</span>
            <Pill tone="soft">北京</Pill>
          </div>
        </div>
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">语义关系 2</div>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
            <Pill tone="accent">英国</Pill>
            <span className="text-[color:var(--muted)]">+</span>
            <Pill>首都关系</Pill>
            <span className="text-[color:var(--muted)]">≈</span>
            <Pill tone="soft">伦敦</Pill>
          </div>
        </div>
      </div>
      <div className="mt-5 rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <div className="relative h-48 overflow-hidden rounded-2xl bg-[linear-gradient(180deg,rgba(43,127,255,0.05),transparent)]">
          <div className="absolute left-[16%] top-[58%] rounded-full bg-[color:var(--accent-soft)] px-3 py-2 text-sm text-[color:var(--accent-strong)]">中国</div>
          <div className="absolute left-[30%] top-[26%] rounded-full bg-[color:var(--surface)] px-3 py-2 text-sm text-[color:var(--text)]">首都</div>
          <div className="absolute left-[43%] top-[42%] rounded-full bg-[color:var(--secondary-soft)] px-3 py-2 text-sm text-[color:var(--secondary-strong)]">北京</div>
          <div className="absolute left-[56%] top-[60%] rounded-full bg-[color:var(--accent-soft)] px-3 py-2 text-sm text-[color:var(--accent-strong)]">英国</div>
          <div className="absolute left-[78%] top-[42%] rounded-full bg-[color:var(--secondary-soft)] px-3 py-2 text-sm text-[color:var(--secondary-strong)]">伦敦</div>
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 240" fill="none">
            <path d="M170 150 C220 120, 250 95, 300 82" stroke="currentColor" className="text-[color:var(--accent)]" strokeWidth="2.2" strokeDasharray="6 6"/>
            <path d="M300 82 C380 86, 410 100, 460 120" stroke="currentColor" className="text-[color:var(--secondary)]" strokeWidth="2.2"/>
            <path d="M510 155 C560 122, 600 96, 650 82" stroke="currentColor" className="text-[color:var(--accent)]" strokeWidth="2.2" strokeDasharray="6 6"/>
            <path d="M650 82 C708 86, 725 98, 760 118" stroke="currentColor" className="text-[color:var(--secondary)]" strokeWidth="2.2"/>
          </svg>
        </div>
      </div>
    </Frame>
  );
}

function TokenizationFlowVisual({ title, caption }: { title?: string; caption?: string }) {
  return (
    <Frame title={title} caption={caption}>
      <div className="space-y-4">
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">原始文本</div>
          <p className="mt-3 text-lg text-[color:var(--text)]">Embedding helps models compare meaning.</p>
        </div>
        <div className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
          <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
            <div className="text-sm font-semibold text-[color:var(--text)]">Token</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Emb", "edding", " helps", " models", " compare", " meaning", "."].map((token) => (
                <Pill key={token}>{token}</Pill>
              ))}
            </div>
          </div>
          <div className="hidden text-xl text-[color:var(--muted)] lg:block">→</div>
          <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
            <div className="text-sm font-semibold text-[color:var(--text)]">Token ID</div>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-sm">
              {[112, 5841, 231, 928, 4177, 9833, 13].map((id) => (
                <span key={id} className="rounded-full bg-[color:var(--surface-muted)] px-3 py-1.5 text-[color:var(--text)]">{id}</span>
              ))}
            </div>
          </div>
          <div className="hidden text-xl text-[color:var(--muted)] lg:block">→</div>
          <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
            <div className="text-sm font-semibold text-[color:var(--text)]">向量序列</div>
            <div className="mt-4 space-y-2 font-mono text-xs text-[color:var(--muted)]">
              <div>[0.12, 0.81, 0.44, ...]</div>
              <div>[0.66, 0.29, 0.18, ...]</div>
              <div>[0.05, 0.72, 0.58, ...]</div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function NeuralNetworkStackVisual({ title, caption }: { title?: string; caption?: string }) {
  const layers = ["输入层", "隐藏层 1", "隐藏层 2", "输出层"];
  return (
    <Frame title={title} caption={caption}>
      <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-center">
        {layers.map((layer, index) => (
          <>
            <div key={layer} className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5 text-center">
              <div className="text-sm font-semibold text-[color:var(--text)]">{layer}</div>
              <div className="mt-4 flex justify-center gap-3">
                {Array.from({ length: index < 2 ? 4 : index === 2 ? 3 : 2 }).map((_, i) => (
                  <span key={i} className="h-4 w-4 rounded-full bg-[color:var(--accent)]/80" />
                ))}
              </div>
            </div>
            {index < layers.length - 1 ? (
              <div key={`${layer}-arrow`} className="hidden text-xl text-[color:var(--muted)] lg:block">→</div>
            ) : null}
          </>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Pill>层定义结构</Pill>
        <Pill tone="accent">参数决定变换方式</Pill>
        <Pill tone="soft">训练不断更新参数</Pill>
      </div>
    </Frame>
  );
}

function TrainingLoopVisual({ title, caption }: { title?: string; caption?: string }) {
  const steps = ["输入样本", "前向传播", "计算损失", "反向传播", "更新参数"];
  return (
    <Frame title={title} caption={caption}>
      <div className="grid gap-3 md:grid-cols-5">
        {steps.map((step, index) => (
          <div key={step} className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
            <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">step {index + 1}</div>
            <div className="mt-2 text-sm font-semibold text-[color:var(--text)]">{step}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-2 text-sm text-[color:var(--muted)]">
        <span>不断循环</span>
        <span>↺</span>
        <span>直到损失更低</span>
      </div>
    </Frame>
  );
}

function PretrainPosttrainVisual({ title, caption }: { title?: string; caption?: string }) {
  return (
    <Frame title={title} caption={caption}>
      <div className="grid gap-4 lg:grid-cols-[1.1fr_auto_1fr] lg:items-stretch">
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">预训练</div>
          <div className="mt-3 text-sm leading-7 text-[color:var(--muted)]">在海量通用语料上学语言模式、常识和广泛表示能力。</div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Pill>大规模数据</Pill>
            <Pill>下一 Token 预测</Pill>
          </div>
        </div>
        <div className="hidden items-center justify-center text-xl text-[color:var(--muted)] lg:flex">→</div>
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">后训练</div>
          <div className="mt-3 text-sm leading-7 text-[color:var(--muted)]">把底座模型往指令遵循、偏好对齐和产品可用性方向继续塑形。</div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Pill tone="accent">SFT</Pill>
            <Pill tone="accent">RLHF</Pill>
            <Pill tone="accent">DPO</Pill>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function InferenceSamplingVisual({ title, caption }: { title?: string; caption?: string }) {
  const bars = [
    { token: "北京", width: "76%" },
    { token: "上海", width: "43%" },
    { token: "广州", width: "26%" },
    { token: "深圳", width: "18%" },
  ];
  return (
    <Frame title={title} caption={caption}>
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">上下文</div>
          <div className="mt-4 rounded-xl bg-[color:var(--surface-muted)] p-4 text-sm leading-7 text-[color:var(--text)]">
            中国的首都是
          </div>
        </div>
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">下一个 Token 候选分布</div>
          <div className="mt-4 space-y-3">
            {bars.map((bar, index) => (
              <div key={bar.token}>
                <div className="mb-1 flex items-center justify-between text-sm text-[color:var(--text)]">
                  <span>{bar.token}</span>
                  <span className="text-[color:var(--muted)]">候选 {index + 1}</span>
                </div>
                <div className="h-2 rounded-full bg-[color:var(--surface-muted)]">
                  <div className="h-2 rounded-full bg-[color:var(--accent)]" style={{ width: bar.width }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function RagPipelineVisual({ title, caption }: { title?: string; caption?: string }) {
  const steps = ["问题", "向量化", "检索召回", "重排", "生成答案"];
  return (
    <Frame title={title} caption={caption}>
      <div className="grid gap-3 md:grid-cols-5">
        {steps.map((step, index) => (
          <div key={step} className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
            <div className="text-xs uppercase tracking-[0.14em] text-[color:var(--muted)]">{index + 1}</div>
            <div className="mt-2 text-sm font-semibold text-[color:var(--text)]">{step}</div>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">用户问题</div>
          <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">“出差住宿报销上限是多少？”</p>
        </div>
        <div className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
          <div className="text-sm font-semibold text-[color:var(--text)]">检索到的依据</div>
          <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">“差旅住宿报销标准：600 元/晚”</p>
        </div>
      </div>
    </Frame>
  );
}

function EvaluationTradeoffsVisual({ title, caption }: { title?: string; caption?: string }) {
  const items = [
    ["效果", "强"],
    ["可靠性", "需验证"],
    ["安全性", "需约束"],
    ["成本", "高"],
  ] as const;
  return (
    <Frame title={title} caption={caption}>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map(([label, value]) => (
          <div key={label} className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
            <div className="text-sm font-semibold text-[color:var(--text)]">{label}</div>
            <div className="mt-4 text-2xl font-semibold text-[color:var(--accent-strong)]">{value}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function ProductLandscapeVisual({ title, caption }: { title?: string; caption?: string }) {
  return (
    <Frame title={title} caption={caption}>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Chatbot", "对话入口"],
          ["Copilot", "嵌入工作流"],
          ["Agent", "多步执行"],
          ["RAG", "外部知识接入"],
        ].map(([name, desc]) => (
          <div key={name} className="rounded-[22px] border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
            <div className="text-base font-semibold text-[color:var(--text)]">{name}</div>
            <div className="mt-2 text-sm leading-7 text-[color:var(--muted)]">{desc}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ConceptVisual({ visual, title, caption }: { visual: VisualId; title?: string; caption?: string }) {
  switch (visual) {
    case "ai-landscape":
      return <AiLandscapeVisual title={title} caption={caption} />;
    case "vector-space":
      return <VectorSpaceVisual title={title} caption={caption} />;
    case "embedding-analogy":
      return <EmbeddingAnalogyVisual title={title} caption={caption} />;
    case "tokenization-flow":
      return <TokenizationFlowVisual title={title} caption={caption} />;
    case "neural-network-stack":
      return <NeuralNetworkStackVisual title={title} caption={caption} />;
    case "training-loop":
      return <TrainingLoopVisual title={title} caption={caption} />;
    case "pretrain-posttrain":
      return <PretrainPosttrainVisual title={title} caption={caption} />;
    case "inference-sampling":
      return <InferenceSamplingVisual title={title} caption={caption} />;
    case "rag-pipeline":
      return <RagPipelineVisual title={title} caption={caption} />;
    case "evaluation-tradeoffs":
      return <EvaluationTradeoffsVisual title={title} caption={caption} />;
    case "product-landscape":
      return <ProductLandscapeVisual title={title} caption={caption} />;
  }
}
