
import React from 'react';

// --- Shared Components ---

const Icon: React.FC<{ name: string; className?: string }> = ({ name, className = "" }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
);

const Logo: React.FC = () => (
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 text-primary">
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
      </svg>
    </div>
    <div className="flex flex-col">
      <span className="text-lg font-black leading-none tracking-tight text-brand-dark">CoreAI Modernize</span>
      <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">Consulting & Engineering</span>
    </div>
  </div>
);

// --- Sections ---

export const Header: React.FC<{ scrolled: boolean }> = ({ scrolled }) => (
  <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'h-16 glass-nav border-b border-slate-200' : 'h-20 bg-transparent'}`}>
    <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
      <Logo />
      <nav className="hidden md:flex items-center gap-8">
        {['最適化マップ', 'ナレッジ提供', '刷新プロセス', '内製化支援'].map((item) => (
          <a key={item} href="#" className="text-sm font-bold text-slate-700 hover:text-primary transition-colors">{item}</a>
        ))}
      </nav>
      <button className="hidden sm:block px-6 py-2.5 bg-primary text-brand-dark rounded-full text-sm font-bold shadow-md hover:shadow-lg hover:bg-opacity-90 transition-all">
        お問い合わせ/資料請求
      </button>
    </div>
  </header>
);

export const Hero: React.FC = () => (
  <section className="relative pt-32 pb-20 px-6 hero-bg overflow-hidden">
    <div className="max-w-5xl mx-auto text-center flex flex-col items-center gap-10">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[11px] font-black tracking-widest uppercase">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        企画から保守まで、全工程をAIで再定義
      </div>
      <h1 className="text-brand-dark text-5xl md:text-7xl font-black leading-[1.1] tracking-tighter">
        AI駆動開発で<br />
        <span className="text-primary italic">基幹刷新を90%効率化</span>
      </h1>
      <p className="text-lg md:text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">
        単なるツール導入ではありません。エンタープライズ領域の「AI時代のナレッジ」と「実行プロセス」を統合。戦略立案から全工程を最適化します。
      </p>
      <div className="flex flex-wrap justify-center gap-4 pt-4 w-full">
        <button className="flex-1 max-w-[280px] h-14 bg-brand-dark text-white rounded-full text-base font-bold shadow-xl hover:-translate-y-1 transition-all">
          サービス詳細を問い合わせる
        </button>
        <button className="flex-1 max-w-[280px] h-14 bg-white border border-slate-200 text-brand-dark rounded-full text-base font-bold hover:bg-slate-50 transition-all">
          AI刷新事例をダウンロード
        </button>
      </div>
    </div>
  </section>
);

export const ImpactMap: React.FC = () => {
  const items = [
    { num: "01", icon: "strategy", title: "企画・構想策定", text: "市場トレンドと既存資産をAIが照合し、刷新ロードマップを自動原案化。", impact: "60% Reduction" },
    { num: "02", icon: "assignment_turned_in", title: "要件定義", text: "現行ドキュメントとコードから仕様を抽出。新要件との差分を自動検知。", impact: "90% Reduction", active: true },
    { num: "03", icon: "code_blocks", title: "設計・実装", text: "AIペアプログラミングとLLMによるコード生成。最新言語への変換。", impact: "80% Efficiency" },
    { num: "04", icon: "rule_settings", title: "テスト・検証", text: "テストコードの自動生成と、エッジケースの自律的シミュレーション。", impact: "75% Speed up" },
    { num: "05", icon: "history_edu", title: "運用・保守", text: "継続的なコードリファクタリングと、仕様変更への即時追従。", impact: "5x Agility" },
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-xs font-bold text-primary tracking-[0.3em] uppercase mb-4">AI Intervention & Impact Map</h2>
          <h3 className="text-3xl font-black tracking-tight mb-4">全開発工程へのAI介入と効率化インパクト</h3>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">SDLCの各フェーズにおいて、AIが定量的メリットをもたらす仕組みを可視化します。</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {items.map((item, i) => (
            <div key={i} className={`p-6 rounded-2xl border transition-all hover:shadow-xl group ${item.active ? 'border-primary bg-primary/5 shadow-lg' : 'border-slate-100 bg-slate-50/50'}`}>
              <div className="text-slate-200 font-black text-3xl mb-4 group-hover:text-primary/30 transition-colors">{item.num}</div>
              <Icon name={item.icon} className="text-2xl mb-4 text-slate-500 group-hover:text-primary transition-colors" />
              <h4 className="font-bold mb-2 text-brand-dark">{item.title}</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-6">{item.text}</p>
              <div className="mt-auto">
                <div className="text-[9px] font-black text-primary uppercase tracking-wider mb-0.5">Impact</div>
                <div className="text-xl font-black text-brand-dark">{item.impact}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const KnowledgeOffering: React.FC = () => (
  <section className="py-24 px-6 bg-[#2a2d30] text-white">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-xs font-bold text-primary tracking-[0.4em] uppercase mb-4">Knowledge Offering</h2>
        <h3 className="text-4xl font-black mb-8 italic">AI時代のナレッジ提供</h3>
        <p className="text-slate-300 mb-12 text-lg leading-relaxed">
          AIを使いこなすには、ツール以上の「前提知識」が必要です。独自開発のプロセスフレームワークまでをパッケージ化して提供します。
        </p>
        <div className="space-y-6">
          {[
            { icon: "database", title: "コンテキスト・プリパレーション", text: "AIに理解させるためのレガシー資産の構造化、コンテキストの最適化を提供します。" },
            { icon: "schema", title: "AI-Driven Framework (ADF)", text: "プロンプトエンジニアリングを越えた、AI介在型開発プロセスの標準テンプレートを移植します。" }
          ].map((item, i) => (
            <div key={i} className="flex gap-6 p-6 rounded-xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <Icon name={item.icon} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                <p className="text-sm text-slate-400">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative">
        <div className="bg-slate-800 rounded-3xl p-10 border border-white/10 aspect-square flex flex-col justify-center gap-6 relative overflow-hidden">
          <div className="h-2 w-full bg-white/5 rounded-full" />
          <div className="h-2 w-2/3 bg-white/5 rounded-full" />
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full border-4 border-primary border-t-transparent animate-spin-slow" />
            <div>
              <div className="text-3xl font-black text-primary">Ready for AI</div>
              <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Core Systems Modernization</div>
            </div>
          </div>
          <div className="h-2 w-3/4 bg-white/5 rounded-full" />
          <div className="h-2 w-full bg-white/5 rounded-full" />
          <div className="absolute -bottom-2 -right-2 p-8 bg-primary text-brand-dark rounded-2xl shadow-2xl">
            <div className="text-3xl font-black leading-none">Legacy Free</div>
            <div className="text-[10px] font-black uppercase tracking-tighter">Sustainable Architecture</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const MethodologySteps: React.FC = () => (
  <section className="py-24 px-6 bg-white">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-black text-center mb-20">AI駆動型刷新のステップと「継続的進化」</h2>
      <div className="space-y-16 relative before:absolute before:left-8 before:top-4 before:bottom-4 before:w-px before:bg-slate-100">
        {[
          { num: "01", title: "資産のディープ解析", text: "AIが30年前のソースコードから業務ロジックを逆引きし、依存関係、隠れた仕様を完全に可視化します。", items: ["スパゲティコードの機能分解", "DBスキーマの正規化案自動生成"] },
          { num: "02", title: "自動化を前提とした刷新実行", text: "マイクロサービス化や最新スタックへの移行をAIが主導。一貫性のあるアーキテクチャを構築します。", items: ["10xスピードのコード自動生成", "CI/CDパイプラインの自動構築"] },
          { num: "03", title: "刷新後の「永続的な効率化」", text: "刷新はゴールではありません。5倍以上の開発効率を維持し続ける「自走化」を実現します。", items: ["新機能リリース期間を80%短縮", "技術負債のゼロ化維持"], highlight: true },
        ].map((step, i) => (
          <div key={i} className="relative pl-20">
            <div className={`absolute left-0 w-16 h-16 rounded-full flex items-center justify-center font-black text-xl border-4 ${step.highlight ? 'bg-primary text-brand-dark border-primary/20 shadow-lg scale-110' : 'bg-white text-slate-300 border-slate-50'}`}>
              {step.num}
            </div>
            <div className={`p-8 rounded-2xl border transition-all ${step.highlight ? 'bg-slate-800 text-white border-slate-700 shadow-2xl' : 'bg-slate-50 border-slate-100'}`}>
              {step.highlight && <div className="inline-block px-2 py-0.5 bg-primary text-brand-dark text-[9px] font-black uppercase rounded mb-3">Post-Migration</div>}
              <h4 className={`text-xl font-black mb-4 italic ${step.highlight ? 'text-white' : 'text-primary'}`}>{step.title}</h4>
              <p className={`text-sm leading-relaxed mb-6 ${step.highlight ? 'text-slate-300' : 'text-slate-500'}`}>{step.text}</p>
              <div className="flex flex-wrap gap-4">
                {step.items.map((it, j) => (
                  <span key={j} className={`text-[11px] font-bold px-3 py-1 rounded-full border ${step.highlight ? 'border-white/10 bg-white/5 text-slate-200' : 'border-slate-200 bg-white text-slate-500'}`}>
                    ✓ {it}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const OrganizationSupport: React.FC = () => (
  <section className="py-24 px-6 bg-slate-50">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: "groups", title: "スキルトランスファー", text: "AI開発プロセスを貴社メンバーへ徹底定着。", active: true },
          { icon: "architecture", title: "AI標準化支援", text: "AI活用を前提とした開発規約を策定。" },
          { icon: "psychology", title: "伴走コーチング", text: "プロジェクトを通じ、AIのプロが直接指導。" },
          { icon: "rocket_launch", title: "自走組織の確立", text: "外部依存をなくし、自ら進化し続ける組織へ。" },
        ].map((box, i) => (
          <div key={i} className={`p-8 rounded-3xl transition-all ${box.active ? 'bg-primary text-brand-dark shadow-xl' : 'bg-white border border-slate-200 shadow-sm hover:shadow-md'}`}>
            <Icon name={box.icon} className="mb-4 text-2xl" />
            <h4 className="font-black mb-2 text-sm">{box.title}</h4>
            <p className="text-[10px] font-medium leading-relaxed opacity-80">{box.text}</p>
          </div>
        ))}
      </div>
      <div className="space-y-8">
        <h2 className="text-xs font-bold text-primary tracking-[0.4em] uppercase">Organization Support</h2>
        <h3 className="text-4xl font-black tracking-tight leading-tight">「内製化支援」で、<br />変化に強い組織へ</h3>
        <p className="text-slate-500 text-lg leading-relaxed">
          私たちの真の価値は、完成後も貴社が自らハンドルを握れる状態にすることです。AIを駆使し、ビジネス要件を即座にシステムへ反映できるアジャイルな組織構築を支援します。
        </p>
        <button className="flex items-center gap-2 font-bold text-brand-dark group">
          <span>内製化支援プログラムを見る</span>
          <Icon name="arrow_forward" className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </section>
);

export const CTASection: React.FC = () => (
  <section className="py-32 px-6 bg-brand-dark text-white relative overflow-hidden">
    <div className="absolute inset-0 pattern-dots opacity-10" />
    <div className="max-w-4xl mx-auto text-center relative z-10 space-y-12">
      <h2 className="text-5xl md:text-6xl font-black tracking-tighter italic">
        基幹システムに、<br />
        <span className="text-primary">永続的な競争力を。</span>
      </h2>
      <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium">
        一過性の刷新で終わらせない、AIと共に歩む次世代の基盤づくり。まずは貴社の現状課題を、私たちのエキスパートへお聞かせください。
      </p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center">
        <button className="h-16 px-12 bg-primary text-brand-dark rounded-full text-lg font-black shadow-[0_20px_60px_-15px_rgba(184,201,0,0.5)] hover:scale-105 transition-all">
          お問い合わせ / 資料請求
        </button>
        <button className="h-16 px-12 bg-white/5 border border-white/10 rounded-full text-lg font-black backdrop-blur-sm hover:bg-white/10 transition-all">
          個別相談会（無料）を予約
        </button>
      </div>
      <div className="pt-20 flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
        {['ENTERPRISE', 'RETAIL', 'FINANCIAL', 'CORE'].map(brand => (
          <span key={brand} className="text-xl font-black italic tracking-widest">{brand}</span>
        ))}
      </div>
    </div>
  </section>
);

export const Footer: React.FC = () => (
  <footer className="py-20 px-6 bg-white border-t border-slate-100">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <Logo />
          <p className="mt-6 text-xs text-slate-400 max-w-sm leading-relaxed">
            AI駆動型開発によるエンタープライズ刷新のパイオニア。戦略、開発、運用の全工程を再定義し、企業の競争力を極限まで高めます。
          </p>
        </div>
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Service</h4>
          <ul className="space-y-3 text-xs text-slate-500 font-medium">
            <li><a href="#" className="hover:text-primary transition-colors">最適化マップ</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">刷新ステップ</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">内製化支援</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xs uppercase tracking-widest mb-6">Legal</h4>
          <ul className="space-y-3 text-xs text-slate-500 font-medium">
            <li><a href="#" className="hover:text-primary transition-colors">プライバシー</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">セキュリティ</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-400 font-bold tracking-widest">
        <span>© 2024 COREAI SYSTEMS INC. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-brand-dark transition-colors">LINKEDIN</a>
          <a href="#" className="hover:text-brand-dark transition-colors">TWITTER (X)</a>
        </div>
      </div>
    </div>
  </footer>
);

export const StickyBanner: React.FC = () => (
  <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-[480px]">
    <div className="bg-white/90 backdrop-blur-xl border border-slate-200 rounded-full p-2 shadow-2xl flex items-center justify-between">
      <div className="flex items-center gap-3 pl-5">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">End-to-End AI Service</span>
      </div>
      <button className="bg-brand-dark text-white text-[11px] font-black px-8 py-3 rounded-full hover:bg-brand-dark/90 transition-all">
        お問い合わせはこちら
      </button>
    </div>
  </div>
);
