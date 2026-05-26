"use client";

import { FormEvent, useEffect, useMemo, useState, useRef, type ReactNode } from "react";

/* ─── Types ─── */

type FormData = {
  storeType: string;
  storeName: string;
  concern: string;
  hpUrl: string;
  instagramUrl: string;
};

type CategoryIcon = "search" | "web" | "sns" | "repeat" | "menu";

type CategoryScore = {
  title: string;
  score: number;
  stars: number;
  status: string;
  problem: string;
  method: string;
  effect: string;
  icon: CategoryIcon;
  priority: "high" | "medium" | "low";
};

type PriorityItem = {
  tag: string;
  title: string;
  body: string;
};

type DiagnosisResult = {
  score: number;
  summary: string;
  summaryDetail: string;
  future: string;
  categories: CategoryScore[];
  priorities: PriorityItem[];
  metrics: { label: string; value: string; status: "good" | "warn" | "error" }[];
  instagram: {
    theme: string;
    caption: string;
    structure: string[];
    shootingTips: string[];
    saveReason: string;
    hashtags: string[];
    aiReason: { label: string; desc: string }[];
  };
};

/* ─── Layout & color tokens ─── */

const PAGE = "mx-auto max-w-[1480px] px-5 sm:px-6 lg:px-8";
const SECTION = "py-10 lg:py-14";
const HOVER =
  "transition duration-200 hover:-translate-y-1.5 hover:shadow-[0_22px_42px_rgba(30,41,59,0.16)]";

const STORE_TYPES = [
  "カフェ・喫茶店",
  "飲食店（ランチ・ディナー）",
  "美容室・サロン",
  "小売・雑貨店",
  "その他",
];

const HERO_FEATURES = [
  {
    title: "3分で完了",
    desc: "入力からレポート確認まで、その場で完結します。",
    icon: "clipboard",
  },
  {
    title: "かんたん入力",
    desc: "専門用語は不要。お店の状況をそのまま書くだけでOKです。",
    icon: "search",
  },
  {
    title: "すぐに役立つ提案",
    desc: "今日から動ける改善ポイントを、優先順位つきで整理します。",
    icon: "spark",
  },
] as const;

const PRIORITY_TAGS = ["今日できること", "今週やると良いこと", "今月のうちに検討"] as const;

const ANALYSIS_STEPS = [
  "Instagram投稿を分析中…",
  "店舗導線を確認中…",
  "来店動機を整理中…",
  "Googleマップ情報を確認中…",
  "改善レポートを作成中…",
] as const;

const CTA_SERVICES = [
  "ホームページの導線・構成の見直し",
  "Instagram運用の型づくりと投稿設計",
  "集客・来店前の情報整理",
  "リピート・ファンづくりの施策提案",
] as const;

type CategoryTheme = {
  iconClass: string;
  scoreClass: string;
  starClass: string;
  textClass: string;
  borderClass: string;
};

const CATEGORY_THEME: Record<CategoryIcon, CategoryTheme> = {
  search: {
    iconClass: "bg-violet-50 text-violet-600 border border-violet-100 shadow-[0_4px_12px_rgba(109,40,217,0.06)]",
    scoreClass: "text-violet-700",
    starClass: "text-violet-500",
    textClass: "text-violet-600",
    borderClass: "border-slate-200",
  },
  web: {
    iconClass: "bg-orange-50 text-orange-500 border border-orange-100 shadow-[0_4px_12px_rgba(249,115,22,0.06)]",
    scoreClass: "text-orange-600",
    starClass: "text-orange-500",
    textClass: "text-orange-600",
    borderClass: "border-slate-200",
  },
  sns: {
    iconClass: "bg-pink-50 text-pink-500 border border-pink-100 shadow-[0_4px_12px_rgba(219,39,119,0.06)]",
    scoreClass: "text-pink-600",
    starClass: "text-pink-500",
    textClass: "text-pink-600",
    borderClass: "border-slate-200",
  },
  repeat: {
    iconClass: "bg-emerald-50 text-emerald-500 border border-emerald-100 shadow-[0_4px_12px_rgba(5,150,105,0.06)]",
    scoreClass: "text-emerald-600",
    starClass: "texfunction buildDiagnosis(data: FormData): DiagnosisResult {
  const hasHp = data.hpUrl.trim().length > 0;
  const hasIg = data.instagramUrl.trim().length > 0;
  const concernLen = data.concern.trim().length;
  const base = 70;
  const score = Math.min(
    92,
    base + (hasHp ? 5 : 0) + (hasIg ? 6 : 0) + Math.min(8, Math.floor(concernLen / 18)),
  );

  const productLabel = data.storeType.includes("カフェ") ? "人気ラテ" : "おすすめセット";
  const name = data.storeName.trim() || "お店";

  const categories: CategoryScore[] = [
    {
      title: "見つけやすさ（集客）",
      score: Math.min(95, score + (hasIg ? 4 : -2)),
      stars: hasIg ? 4 : 3,
      status: hasIg
        ? "SNSの更新は良いペースです。プロフィールや投稿でお店の魅力をもっと伝えていきましょう。"
        : "検索や地図でお店の雰囲気が伝わりにくく、初めての方が来店前に迷いやすい状態です。",
      problem: "",
      method: hasIg
        ? "プロフィールの1枚目を外観または看板にそろえ、営業時間・住所・おすすめをリンク付きで整理します。"
        : "Googleマップと看板で「何のお店か」が3秒で伝わるよう、明るい外観写真と短いキャッチコピーを更新します。",
      effect: "",
      icon: "search",
      priority: hasIg ? "medium" : "high",
    },
    {
      title: "ホームページのわかりやすさ",
      score: Math.min(95, score + (hasHp ? 6 : -4)),
      stars: hasHp ? 4 : 2,
      status: hasHp
        ? "必要な情報はありますが、予約や問い合わせまでの流れをもっとシンプルにできそうです。"
        : "来店前にメニューや予約方法を確認できる公式の導線が弱く、情報がSNSや地図に分散しています。",
      problem: "",
      method: hasHp
        ? "トップ画面に「初めての方へ」や「予約方法」を追加すると、離脱が減りやすくなります。"
        : "地図・SNS・予約リンクを1ページにまとめた簡易案内を作り、QRコードやプロフィールから誘導します。",
      effect: "",
      icon: "web",
      priority: hasHp ? "medium" : "high",
    },
    {
      title: "SNSの活用",
      score: Math.min(95, score + (hasIg ? 5 : -3)),
      stars: hasIg ? 4 : 2,
      status: hasIg
        ? "投稿の内容は魅力的です。ターゲットに響くテーマや見せ方を工夫すると、反応がさらに良くなります。"
        : "日常の中でお店の魅力が見えにくく、来店のきっかけを作る投稿導線が弱い状態です。",
      problem: "",
      method: hasIg
        ? "週2回の投稿と「メニュー」「店内」「スタッフ」の3パターンをローテーションします。"
        : "まず固定投稿に営業時間・おすすめ3品・予約方法をまとめ、週1回から投稿を始めます。",
      effect: "",
      icon: "sns",
      priority: hasIg ? "medium" : "high",
    },
    {
      title: "リピートにつながりやすさ",
      score: Math.min(90, score - 2),
      stars: 4,
      status: "再来店のきっかけづくりができています。お客様との関係づくりをもう一歩進めていきましょう。",
      problem: "",
      method: "会計時に次回特典クーポンを渡し、リピート率を高めていきましょう。",
      effect: "",
      icon: "repeat",
      priority: "high",
    },
    {
      title: "AI活用の可能性",
      score: Math.min(90, score - 1),
      stars: 4,
      status: "AIを使うと、投稿作成や情報整理の時間を大きく減らせます。活用の余地がとても大きいです。",
      problem: "",
      method: "人気投稿の傾向をAIで分析し、次回の投稿テーマに活かしましょう。",
      effect: "",
      icon: "menu",
      priority: "low",
    },
  ];

  // Generate simulated AI metrics based on inputs
  const metrics: DiagnosisResult["metrics"] = [
    {
      label: "Instagram 投稿頻度",
      value: hasIg ? "週2.3回 (安定)" : "検出なし (要作成)",
      status: hasIg ? "good" : "error",
    },
    {
      label: "Googleマップ レビュー",
      value: "★4.2 (18件の口コミ)",
      status: "good",
    },
    {
      label: "Instagram 更新状況",
      value: hasIg ? "プロフィール未整理" : "未連携",
      status: hasIg ? "warn" : "error",
    },
    {
      label: "予約導線の設計",
      value: hasHp ? "ファーストビュー未検出" : "リンク未設置",
      status: "error",
    },
  ];

  return {
    score,
    summary: `${name}さんは、来店前の見せ方を整えるだけで新規・リピートの両方に改善余地があります。`,
    summaryDetail:
      "特に「初めての方が迷わない導線」と「再来店のきっかけ」をそろえると、広告に頼らず集客が安定しやすくなります。下記5項目のスコアを参考に、優先度の高いところから進めてください。",
    future:
      "改善後は、検索で見つけた人が迷わず来店判断でき、SNSでは保存される投稿が増え、会計後には次回来店の理由が残る状態を目指せるようになります。",
    categories,
    priorities: [
      {
        tag: PRIORITY_TAGS[0],
        title: hasIg ? "プロフィールに予約リンクを追加" : "地図・看板で雰囲気を整理",
        body: hasIg
          ? "プロフィール1画面に、営業時間・住所・おすすめ3品・予約リンクをまとめます。写真は明るい外観または看板を1枚目に置くと、フォロー・来店の両方につながりやすくなります。"
          : "Googleマップと看板で「どんなお店か」が3秒で伝わるよう、外観写真とキャッチコピーをそろえます。初めての方の「入っていいか」という不安を先に解消でき、通りがかり of 来店も増えやすくなります。",
      },
      {
        tag: PRIORITY_TAGS[1],
        title: hasHp ? "HPトップに予約ボタンを設置" : "週2回の投稿テンプレを決める",
        body: hasHp
          ? "トップ画面に「初めての方におすすめ」と「予約・問い合わせ」を配置します。スマホでスクロールせずに要点が伝わる構成にすると、離脱が減り、問い合わせ完了率が上がりやすくなります。"
          : "「メニュー」「店内」「スタッフのひとこと」の3パターンを決め、火・金の19時など固定の時間に投稿します。毎回ゼロから考えなくてよくなり、3ヶ月続けるとフォロワーの反応が変わりやすくなります。",
      },
      {
        tag: PRIORITY_TAGS[2],
        title: "会計時に再来店の一言をそえる",
        body: "「次は〇〇がおすすめです」など具体的な一言と、季節メニューや営業時間変更の変更を伝えます。レシートや卓上カードに次回の案内を添えると、再来店のきっかけになります。",
      },
    ],
    metrics,
    instagram: {
      theme: "初めての方向け・おすすめメニュー紹介",
      caption: `【${name}】初めての方へ\n\nはじめての方には「${productLabel}」が選びやすく、人気の理由も伝わりやすい一品です。\n香り高い豆を丁寧に抽出し、ミルクの甘さとのバランスにこだわりました。落ち着いた空間で、ゆっくりとお過ごしください。\n\n営業時間・定休日はプロフィールからご確認ください。\nお気軽にお越しください。`,
      structure: [
        `1枚目：${productLabel}の寄り写真と「初めての方におすすめ」の文字`,
        "2枚目：人気の理由を3つに整理して、味・量・頼みやすさを説明",
        "3枚目：店内の雰囲気や席の写真で、来店前の不安を下げる",
        "4枚目：営業時間・予約方法・地図リンクへの誘導をまとめる",
      ],
      shootingTips: [
        "自然光が入る時間帯に撮り、背景は片付いたテーブルかカウンターにする",
        "商品を画面の中央から少しずらし、余白にメニュー名を入れられる構図にする",
        "湯気・断面・手元など、食べる直前のリアルな質感を1カット入れる",
      ],
      saveReason:
        "初めての人が注文前に見返したくなる情報が、写真・理由・来店方法まで1投稿でまとまるためです。",
      hashtags: [
        "#地域のカフェ",
        `#${name.replace(/\s/g, "")}`,
        "#おすすめ",
        "#初めての方へ",
        "#カフェ巡り",
        "#カフェ好き",
        "#ランチ",
        "#デザート",
        "#地元グルメ",
        "#お店紹介",
        "#フォロー歓迎",
        "#記録用",
        "#癒し",
        "#インスタグラム",
        "#再来店",
      ],
      aiReason: [
        { label: "保存率の向上", desc: "初めての人が来店前や注文時に見返し確認したい情報を1投稿に凝縮した構成のため。" },
        { label: "新規向け露出", desc: "親しみやすい冒頭文と、人気ハッシュタグの組み合わせによる発見タブでの露出向上。" },
        { label: "来店・予約誘導", desc: "最終スライドでプロフィール誘導とセットで営業時間やアクセスを示すことで、予約導線が短縮されるため。" },
      ],
    },
  };
}

/* ─── Primitives ─── */

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function Card({
  children,
  className,
  hover = false,
  variant = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  variant?: "default" | "result" | "featured";
  id?: string;
}) {
  const variants = {
    default: "border-slate-200 bg-white shadow-[0_12px_34px_rgba(15,23,42,0.08)]",
    result: "border-slate-200 bg-white shadow-[0_18px_42px_rgba(15,23,42,0.1)]",
    featured:
      "border-violet-300 bg-white shadow-[0_24px_52px_rgba(79,70,229,0.16)]",
  };

  return (
    <div
      id={id}
      className={cn(
        "h-full rounded-[24px] border",
        variants[variant],
        hover && HOVER,
        className,
      )}
    >
      {children}
    </div>
  );
}

function LineIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const props = {
    className,
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "clipboard":
      return (
        <svg {...props}>
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 12h6M9 16h4" />
        </svg>
      );
    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3-3" />
        </svg>
      );
    case "spark":
      return (
        <svg {...props}>
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
          <circle cx="12" cy="12" r="3.5" />
        </svg>
      );
    case "document":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <path d="M14 2v6h6M9 13h6M9 17h4" />
        </svg>
      );
    case "web":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M7 20h10M12 16v4" />
        </svg>
      );
    case "sns":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="4" />
          <circle cx="12" cy="12" r="3.5" />
          <circle cx="17.5" cy="8.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "repeat":
      return (
        <svg {...props}>
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );
    case "menu":
    case "robot":
      return (
        <svg {...props}>
          <rect x="5" y="8" width="14" height="11" rx="2" />
          <path d="M9 12h.01M15 12h.01M9 16h6M8 8V5a1 1 0 011-1h6a1 1 0 011 1v3M12 4v4" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}

function Logo({ size = "md" }: { size?: "md" | "sm" }) {
  const text = size === "sm" ? "text-xs" : "text-sm";
  const box = size === "sm" ? "h-7 w-7 text-[10px]" : "h-8 w-8 text-[11px]";
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`flex ${box} items-center justify-center rounded-md bg-violet-600 font-semibold text-white`}
      >
        店
      </span>
      <span className={`${text} font-semibold text-slate-900`}>店舗改善レポート</span>
    </div>
  );
}

function SectionHeading({
  title,
  subtitle,
  center = true,
  large = false,
}: {
  title: string;
  subtitle?: string;
  center?: boolean;
  large?: boolean;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      <h2
        className={cn(
          "font-bold tracking-tight text-slate-900",
          large ? "text-2xl sm:text-[1.75rem]" : "text-xl sm:text-2xl",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-1.5 max-w-2xl text-base leading-relaxed text-slate-600">{subtitle}</p>
      )}
    </div>
  );
}

function StarRating({ count, accent = "text-violet-500" }: { count: number; accent?: string }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count}つ星`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < count ? accent : "text-slate-200"}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ScoreRing({ score, size = "md", isWhite = false }: { score: number; size?: "xl" | "lg" | "md"; isWhite?: boolean }) {
  const radius = size === "xl" ? 61 : size === "lg" ? 54 : 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const dim = size === "xl" ? "h-44 w-44" : size === "lg" ? "h-32 w-32" : "h-28 w-28";
  const textSize = size === "xl" ? "text-[4.2rem]" : size === "lg" ? "text-5xl" : "text-4xl";
  const gradId = `ring-${size}-${score}`;

  return (
    <div className={`relative mx-auto ${dim}`}>
      <svg className="h-full w-full -rotate-90" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} fill="none" stroke={isWhite ? "rgba(255, 255, 255, 0.2)" : "#e9e5ff"} strokeWidth="9" />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke={isWhite ? "#ffffff" : `url(#${gradId})`}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
        {!isWhite && (
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6d28d9" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
        )}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center leading-none">
          <span className={`${textSize} block font-black tabular-nums tracking-normal ${isWhite ? "text-white" : "text-violet-700"}`}>
            {score}
          </span>
          <span className={`mt-0.5 block text-xs font-bold ${isWhite ? "text-white/70" : "text-slate-400"}`}>/100</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Result cards ─── */

function CategoryCard({ cat }: { cat: CategoryScore }) {
  const theme = CATEGORY_THEME[cat.icon];

  return (
    <div
      className={cn(
        "relative flex flex-col justify-between rounded-[24px] border bg-white p-5 shadow-sm hover:shadow-md transition min-h-[340px]",
        theme.borderClass
      )}
    >
      <div className="flex flex-col">
        {/* Header: Icon & Score */}
        <div className="flex items-center justify-between gap-3">
          <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", theme.iconClass)}>
            <LineIcon name={cat.icon} className="h-5 w-5" />
          </span>
          <div className="shrink-0 text-right">
            <span className={cn("block text-2xl font-black tabular-nums leading-none", theme.scoreClass)}>
              {cat.score}
            </span>
            <span className="text-[10px] font-bold text-slate-400">/100</span>
          </div>
        </div>

        {/* Title & Stars */}
        <div className="mt-4">
          <h3 className="text-xs font-bold leading-snug text-slate-900 whitespace-pre-line">{cat.title}</h3>
          <div className="mt-1 flex items-center">
            <StarRating count={cat.stars} accent={theme.starClass} />
          </div>
        </div>

        {/* Content Status */}
        <div className="mt-3 flex flex-col gap-3 text-xs leading-[1.6] text-slate-600">
          <p>{cat.status}</p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100">
        <p className={cn("text-[10px] font-bold mb-1", theme.textClass)}>改善のポイント</p>
        <p className="text-xs text-slate-800 font-medium leading-[1.5]">{cat.method}</p>
      </div>
    </div>
  );
}

function TotalScoreCard({ score }: { score: number }) {
  return (
    <div className="relative flex flex-col items-center justify-between rounded-[24px] bg-gradient-to-b from-[#4d39e9] to-[#0ea5e9] p-5 text-center text-white shadow-md min-h-[340px]">
      <h3 className="text-sm font-bold tracking-wider">総合スコア</h3>
      <div className="my-2">
        <ScoreRing score={score} size="md" isWhite={true} />
      </div>
      <div className="flex flex-col items-center gap-1.5 mt-auto">
        <StarRating count={5} accent="text-yellow-400" />
        <p className="mt-2 text-xs font-medium leading-[1.6] text-white/90">
          バランスの良いお店です。<br />あと少しの工夫で、さらに多くのお客様に選ばれやすくなります。
        </p>
      </div>
    </div>
  );
}

function DiagnosisSection({ result, displayName }: { result: DiagnosisResult; displayName: string }) {
  return (
    <section id="diagnosis-result" className={`${PAGE} ${SECTION}`}>
      <SectionHeading
        large
        title="診断結果"
        subtitle={`${displayName}さんのお店の現状と、もっと良くなるためのポイントをまとめました。`}
      />

      <div className="mt-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-6">
          <TotalScoreCard score={result.score} />
          {result.categories.map((cat) => (
            <CategoryCard key={cat.title} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Action & Instagram ─── */

function PriorityCard({ item, index }: { item: PriorityItem; index: number }) {
  const bgColors = [
    "bg-[#6d28d9]", // purple
    "bg-[#ea580c]", // orange
    "bg-[#16a34a]", // green
  ];
  const badgeClasses = [
    "text-purple-600 border border-purple-200 bg-purple-50",
    "text-orange-600 border border-orange-200 bg-orange-50",
    "text-emerald-600 border border-emerald-200 bg-emerald-50",
  ];

  return (
    <div className="flex items-center justify-between rounded-[20px] border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition">
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base font-bold text-white",
            bgColors[index] ?? bgColors[0]
          )}
        >
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold", badgeClasses[index] ?? badgeClasses[0])}>
            {item.tag}
          </span>
          <h4 className="mt-2 text-sm font-bold text-slate-900 leading-snug">{item.title}</h4>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.body}</p>
        </div>
      </div>
      <div className="ml-3 shrink-0 text-slate-400">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
}

function InstagramPanel({
  storeName,
  instagram,
}: {
  storeName: string;
  instagram: DiagnosisResult["instagram"];
}) {
  return (
    <div className="flex flex-col h-full justify-between">
      {/* Preview Box */}
      <div className="overflow-hidden rounded-2xl border border-pink-200 bg-white shadow-sm">
        <div className="bg-pink-600 px-4 py-2 flex items-center justify-between text-white">
          <span className="text-xs font-bold">投稿プレビュー：{storeName}さん向け</span>
          <span className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-bold text-white">投稿文例</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-4 p-4">
          {/* Left: Image of coffee cup */}
          <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-50 border border-slate-100 max-h-[160px] md:max-h-none">
            <img
              src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400&auto=format&fit=crop"
              alt="Coffee Cup"
              className="h-full w-full object-cover"
            />
          </div>
          {/* Right: Caption */}
          <div className="flex flex-col justify-start">
            <span className="text-[10px] font-bold text-pink-600 mb-1.5 block">投稿文例</span>
            <div className="text-[11px] text-slate-700 font-medium leading-[1.6] whitespace-pre-line">
              {instagram.caption}
            </div>
          </div>
        </div>
      </div>

      {/* Hashtags */}
      <div className="mt-4 pt-3 border-t border-pink-100">
        <span className="text-[11px] font-bold text-pink-600 mb-2 block">ハッシュタグ候補</span>
        <div className="flex flex-wrap gap-1.5">
          {instagram.hashtags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-pink-200 bg-white px-2.5 py-0.5 text-[10px] font-bold text-pink-600 shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ActionAndPostSection({
  priorities,
  instagram,
  storeName,
}: {
  priorities: PriorityItem[];
  instagram: DiagnosisResult["instagram"];
  storeName: string;
}) {
  return (
    <section id="action-plan" className={`${PAGE} ${SECTION}`}>
      <SectionHeading
        large
        title="次のアクション"
        subtitle="優先タスクと投稿案をセットでご確認ください。"
      />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Left Column: priorities */}
        <div className="flex flex-col border border-slate-200 rounded-[24px] bg-white p-5 sm:p-6 lg:p-7">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-violet-700 shadow-sm">
              <LineIcon name="spark" className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">まず取り組みたいこと</h3>
              <p className="text-xs text-slate-500">上から順に、無理のないペースで進めましょう。</p>
            </div>
          </div>
          <div className="flex flex-col gap-4 flex-1">
            {priorities.map((item, i) => (
              <PriorityCard key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Right Column: Instagram suggestions */}
        <div className="flex flex-col border border-pink-100 rounded-[24px] bg-[#fffbfb] p-5 sm:p-6 lg:p-7">
          <div className="flex items-center gap-3 mb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-100 text-pink-600 shadow-sm">
              <LineIcon name="sns" className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">おすすめ投稿アイデア (Instagram)</h3>
              <p className="text-xs text-slate-500">そのまま使える投稿のたたき台です。</p>
            </div>
          </div>

          {/* Theme Bar */}
          <div className="mb-4 flex items-center gap-2 rounded-lg bg-white border border-pink-100 px-3 py-1.5 text-xs">
            <span className="rounded bg-pink-100 text-pink-700 px-1.5 py-0.5 font-bold text-[10px] shrink-0">テーマ</span>
            <span className="font-bold text-slate-800 text-[11px] truncate">{instagram.theme}</span>
          </div>

          <div className="flex-1">
            <InstagramPanel storeName={storeName} instagram={instagram} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessingCard({
  phase,
  progress,
  storeType,
  storeName,
  hpUrl,
  instagramUrl,
}: {
  phase: "loading" | "done";
  progress: number;
  storeType: string;
  storeName: string;
  hpUrl: string;
  instagramUrl: string;
}) {
  const logEndRef = useRef<HTMLDivElement>(null);

  const logs = useMemo(() => {
    const list = [
      { p: 5, t: "[INFO] AI解析エンジンを初期化中..." },
      { p: 10, t: `[INFO] 業種「${storeType}」の診断ベンチマークを適用しました。` },
      { p: 15, t: `[INFO] 店舗プロファイル「${storeName}」をロード中...` },
      { p: 22, t: "[INFO] 入力されたURL情報のチェックを開始します。" },
      { p: 30, t: instagramUrl.trim() ? `[INFO] Instagramアカウント「${instagramUrl}」のデータ取得中...` : "[WARN] Instagram URLが設定されていません。一般的な集客モデルで評価します。" },
      { p: 38, t: instagramUrl.trim() ? "[INFO] 投稿画像メタデータ、キャプションテキストの解析を実行中..." : "[INFO] ローカルマップ基本情報の整合性を検証中..." },
      { p: 48, t: "[INFO] 各投稿のハッシュタグの選定およびエンゲージメント相関をチェック中..." },
      { p: 58, t: hpUrl.trim() ? `[INFO] ホームページ「${hpUrl}」の構造解析中...` : "[WARN] 公式ホームページの連携が検出されませんでした。" },
      { p: 65, t: hpUrl.trim() ? "[INFO] モバイルレイアウトおよびファーストビューのボタン設置状況をチェック中..." : "[INFO] 予約ポータル、SNSでの予約導線のアクセシビリティを評価中..." },
      { p: 75, t: "[INFO] 各カテゴリー別の改善スコアリングアルゴリズムを実行中..." },
      { p: 85, t: "[INFO] AI改善アクションプランおよび投稿テキストモデルを生成中..." },
      { p: 92, t: "[INFO] おすすめハッシュタグのボリューム分析を行っています..." },
      { p: 100, t: "[SUCCESS] 診断データの構築が完了しました！結果を表示します。" },
    ];
    return list.filter((item) => progress >= item.p).map((item) => item.t);
  }, [progress, storeType, storeName, hpUrl, instagramUrl]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const stages = [
    { label: "店舗プロファイルと基本情報のロード", start: 5, end: 30 },
    { label: "SNS ＆ マップデータの更新状況解析", start: 30, end: 60 },
    { label: "予約ボタン ＆ スマホ表示導線診断", start: 60, end: 85 },
    { label: "AIによる個別アクションプランの設計", start: 85, end: 100 },
  ];

  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-5 md:p-6 shadow-sm">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-4">
        <span className="flex h-8 w-8 animate-pulse items-center justify-center rounded-full bg-violet-100 text-violet-700">
          <svg className="h-4.5 w-4.5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </span>
        <div>
          <h3 className="text-sm font-bold text-slate-900">AI店舗診断を実行中</h3>
          <p className="text-[10px] text-slate-500">お店の情報をリアルタイムに解析しています</p>
        </div>
        <span className="ml-auto text-sm font-black text-violet-700 tabular-nums">{progress}%</span>
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">
        {stages.map((st, idx) => {
          const isDone = progress >= st.end || phase === "done";
          const isActive = progress >= st.start && progress < st.end && phase !== "done";

          return (
            <div
              key={idx}
              className={cn(
                "flex items-center gap-2.5 rounded-xl border p-3 text-xs transition",
                isDone
                  ? "border-emerald-100 bg-emerald-50/50 text-emerald-800"
                  : isActive
                  ? "border-violet-200 bg-violet-50/50 text-violet-900 shadow-sm"
                  : "border-slate-100 bg-slate-50/30 text-slate-400"
              )}
            >
              <span className="shrink-0">
                {isDone ? (
                  <svg className="h-4 w-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                ) : isActive ? (
                  <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-violet-100">
                    <span className="h-1.5 w-1.5 animate-ping rounded-full bg-violet-600" />
                  </span>
                ) : (
                  <div className="h-3.5 w-3.5 rounded-full border border-slate-300 bg-slate-100" />
                )}
              </span>
              <span className="font-medium">{st.label}</span>
              <span className="ml-auto text-[9px] font-bold">
                {isDone ? "完了" : isActive ? "解析中..." : "待機中"}
              </span>
            </div>
          );
        })}
      </div>

      {/* Log Terminal Console */}
      <div className="mb-4">
        <div className="flex items-center justify-between bg-slate-950 px-4 py-1.5 rounded-t-xl border-b border-slate-800/80">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span className="h-2 w-2 rounded-full bg-yellow-500" />
            <span className="h-2 w-2 rounded-full bg-green-500" />
          </div>
          <span className="font-mono text-[9px] text-slate-500">AI Diagnostic Terminal</span>
        </div>
        <div className="h-28 overflow-y-auto bg-slate-950 p-3 font-mono text-[10px] text-slate-350 shadow-inner rounded-b-xl space-y-1">
          {logs.map((log, idx) => (
            <div key={idx} className={cn(
              "leading-relaxed whitespace-pre-wrap",
              log.startsWith("[SUCCESS]") ? "text-emerald-400 font-semibold" :
              log.startsWith("[WARN]") ? "text-amber-400" : "text-slate-300"
            )}>
              {log}
            </div>
          ))}
          <div ref={logEndRef} />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-600 transition-all duration-300"
          style={{ width: `${phase === "done" ? 100 : progress}%` }}
        />
      </div>
    </div>

function CtaSection() {
  return (
    <section id="consultation" className={`${PAGE} pb-5`}>
      <div className="overflow-hidden rounded-[24px] bg-gradient-to-r from-[#4d39e9] to-[#2563eb] p-5 shadow-[0_8px_28px_rgba(109,40,217,0.15)] lg:p-8">
        <div className="grid items-center gap-5 lg:grid-cols-[130px_1fr_auto] lg:gap-8">
          <div className="mx-auto w-full max-w-[130px] lg:mx-0">
            <div className="rounded-xl border border-white/20 bg-white/10 backdrop-blur-md p-2.5 shadow-md">
              <div className="aspect-[4/3] rounded-lg bg-white p-2.5 flex flex-col justify-between shadow-inner">
                {/* Mock Report Graphic */}
                <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                  <span className="h-4.5 w-4.5 rounded bg-violet-100 flex items-center justify-center text-[9px] text-violet-750 font-bold">店</span>
                  <div className="h-1.5 w-12 rounded bg-slate-200" />
                </div>
                <div className="space-y-1 my-1">
                  <div className="h-1 rounded bg-slate-100 w-full" />
                  <div className="h-1 rounded bg-slate-100 w-4/5" />
                </div>
                <div className="flex justify-between items-center text-[8px] font-bold text-slate-400">
                  <span>スコア</span>
                  <span className="text-violet-600 font-extrabold text-[9px]">81</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-white lg:text-left">
            <h2 className="text-lg font-bold">実行まで伴走する無料相談</h2>
            <p className="mt-1.5 text-xs text-white/90">
              レポートをもとに、次の一手を一緒に整理します。
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-left text-xs text-white/95">
              {CTA_SERVICES.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-[#10b981] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-end">
            <a
              href="mailto:hello@example.com?subject=店舗改善レポートの無料相談"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-3.5 text-sm font-bold text-violet-700 shadow-md transition hover:bg-slate-50"
            >
              相談してみる（無料）
            </a>
            <p className="mt-2 text-center text-xs text-white/80 lg:text-right">
              無理な営業は一切しません
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-[15px] text-slate-800 outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100";

const labelClass = "mb-0.5 block text-xs font-medium text-slate-600";

/* ─── Page ─── */

export default function StoreImprovementLP() {
  const [form, setForm] = useState<FormData>({
    storeType: STORE_TYPES[0],
    storeName: "",
    concern: "",
    hpUrl: "",
    instagramUrl: "",
  });
  const [phase, setPhase] = useState<"idle" | "loading" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const canSubmit = form.storeName.trim().length > 0;
  const displayName = useMemo(() => form.storeName.trim() || "あなたのお店", [form.storeName]);
  const showReport = phase === "loading" || phase === "done";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!canSubmit || phase === "loading") return;

    setPhase("loading");
    setResult(null);
    setProgress(6);

    const tick = window.setInterval(() => {
      setProgress((p) => Math.min(p + 11, 94));
    }, 200);

    window.setTimeout(() => {
      window.clearInterval(tick);
      setProgress(100);
      setResult(buildDiagnosis(form));
      setPhase("done");
      requestAnimationFrame(() => {
        document.getElementById("processing")?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }, 2800);
  }

  return (
    <div className="min-h-screen bg-white text-base text-slate-700">
      <header className="sticky top-0 z-50 border-b border-slate-300 bg-white">
        <div className={`${PAGE} flex items-center justify-between gap-4 py-3`}>
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#features" className="hover:text-violet-700">
              レポートの特徴
            </a>
            <a href="#flow" className="hover:text-violet-700">
              診断の流れ
            </a>
            <a href="#cases" className="hover:text-violet-700">
              活用事例
            </a>
          </nav>
          <a
            href="#diagnosis-form"
            className="rounded-lg bg-violet-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-violet-700"
          >
            無料で診断する
          </a>
        </div>
      </header>

      <main>
        <section className={`${PAGE} pb-5 pt-5 lg:pt-6`}>
          <div className="grid items-start gap-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-6">
            <div id="features" className="lg:pr-4">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="inline-block rounded-full border border-violet-200 bg-violet-50 px-3 py-0.5 text-[10px] font-bold text-violet-800">
                  ✨ 店舗の現状をやさしく整理するレポート
                </span>
                <span className="inline-block rounded-full border border-pink-200 bg-pink-50 px-3 py-0.5 text-[10px] font-bold text-pink-700">
                  🔒 登録不要・その場で即時診断
                </span>
              </div>
              <h1 className="text-[1.8rem] font-bold leading-tight tracking-tight text-slate-900 sm:text-[2.1rem]">
                あなたのお店の
                <br />
                「もっと良くなるポイント」を
                <br />
                <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">整理してご提案</span>
                します
              </h1>
              <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-slate-600">
                集客・SNS・ホームページの状況を見直し、個人サロンや小規模店舗のオーナー様に向けて、改善につながる具体的なアクションプランをお届けします。
              </p>

              {/* Analysis Targets */}
              <div className="mt-5">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">AI分析対象</p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                    <span>📸</span> Instagram分析
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                    <span>📍</span> Googleマップ分析
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                    <span>🔗</span> 投稿導線分析
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50/50 px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                    <span>📅</span> 予約導線分析
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {HERO_FEATURES.map((f) => (
                  <li key={f.title} className="flex gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-100 bg-violet-50 text-violet-600">
                      <LineIcon name={f.icon} className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900 leading-snug">{f.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{f.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <Card id="diagnosis-form" className="p-3.5 sm:p-4">
              <h2 className="text-[15px] font-bold text-slate-900">お店の情報を入力</h2>
              <p className="mt-0.5 text-xs text-slate-500">入力内容をもとにレポートを作成します</p>

              <form onSubmit={handleSubmit} className="mt-3 space-y-2">
                <label className="block">
                  <span className={labelClass}>業種</span>
                  <select
                    value={form.storeType}
                    onChange={(e) => setForm({ ...form, storeType: e.target.value })}
                    className={inputClass}
                  >
                    {STORE_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className={labelClass}>
                    店名 <span className="text-violet-600">*</span>
                  </span>
                  <input
                    required
                    value={form.storeName}
                    onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                    placeholder="例：カフェ・ソラ"
                    className={inputClass}
                  />
                </label>

                <label className="block">
                  <span className={labelClass}>今の悩み</span>
                  <textarea
                    value={form.concern}
                    onChange={(e) => setForm({ ...form, concern: e.target.value })}
                    placeholder="例：新規のお客さんが増えない など"
                    rows={2}
                    className={`${inputClass} resize-none`}
                  />
                </label>

                <div className="grid gap-2 sm:grid-cols-2">
                  <label className="block">
                    <span className={labelClass}>HP URL</span>
                    <input
                      value={form.hpUrl}
                      onChange={(e) => setForm({ ...form, hpUrl: e.target.value })}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Instagram</span>
                    <input
                      value={form.instagramUrl}
                      onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                      placeholder="@your_shop"
                      className={inputClass}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!canSubmit || phase === "loading"}
                  className="w-full rounded-lg bg-violet-600 py-3 text-[15px] font-bold text-white shadow-md hover:bg-violet-700 disabled:opacity-50"
                >
                  無料でレポートを見る
                </button>
                <p className="text-center text-[11px] text-slate-400">ご入力内容はレポート作成のみに使用</p>
              </form>
            </Card>
          </div>
        </section>
        {showReport && (
          <section id="processing" className={`${PAGE} ${SECTION}`}>
            <ProcessingCard phase={phase === "done" ? "done" : "loading"} progress={progress} storeType={form.storeType} storeName={displayName} hpUrl={form.hpUrl} instagramUrl={form.instagramUrl} />
          </section>
        )}

        {phase === "done" && result && (
          <>
            <DiagnosisSection result={result} displayName={displayName} />
            <ActionAndPostSection
              priorities={result.priorities}
              instagram={result.instagram}
              storeName={displayName}
            />
          </>
        )}

        <CtaSection />

        <section id="flow" className="sr-only">
          診断の流れ
        </section>
        <section id="cases" className="sr-only">
          活用事例
        </section>
      </main>

      <footer className="border-t border-slate-300 bg-white py-4">
        <div className={`${PAGE} flex flex-col items-center justify-between gap-3 text-sm text-slate-600 sm:flex-row`}>
          <Logo size="sm" />
          <nav className="flex flex-wrap justify-center gap-4">
            <a href="#features" className="hover:text-violet-700">
              特徴
            </a>
            <a href="#flow" className="hover:text-violet-700">
              流れ
            </a>
            <a href="#cases" className="hover:text-violet-700">
              事例
            </a>
          </nav>
          <p className="text-xs">© {new Date().getFullYear()} 店舗改善レポート</p>
        </div>
      </footer>
    </div>
  );
}
