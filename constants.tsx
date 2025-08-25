
import React from 'react';
import type { Feature, CurriculumStep, FAQItem, TargetAudienceItem, Mentor, Testimonial, WorkExample, AiPromise } from './types';

export const TARGET_AUDIENCE: TargetAudienceItem[] = [
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
        title: "アイデアを形にしたい",
        description: "AIを使って、自分の頭の中にあるユニークなアイデアを、アート、音楽、文章などのクリエイティブな作品として実現したい。",
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
        title: "探究学習を深化させたい",
        description: "学校の探究学習で、AIを活用したデータ分析やリサーチを行い、他の人とは一味違う、質の高い成果を出したい。",
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
        title: "将来の武器が欲しい",
        description: "文系・理系を問わず、これからの社会で必須となるAIスキルを身につけ、自分のキャリアの可能性を広げたい。",
    }
]

export const FEATURES: Feature[] = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
    title: '成長の記録『探究の秘伝書』',
    description: '学びの軌跡を記録する君だけのパスポート。自己評価を重ねて成長を可視化し、仲間と共有。将来の進路選択や面接で語れる強力な武器になります。',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    title: '実践的プロジェクトベース学習',
    description: '理論を学ぶだけでなく、実際に手を動かしてAIツールを活用。あなた自身の「問い」をテーマに、オリジナルのプロジェクトを完成させます。',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    title: '最新AIツールの習得',
    description: '文章生成(Gemini)、画像生成(Imagen)など、最先端のAIを厳選。AIから意図した答えを引き出すための『魔法の呪文（プロンプト）』の作り方も基礎から学べます。',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
    title: '第一線で活躍するメンター',
    description: 'AI分野の専門家やクリエイターがメンターとして伴走。あなたの探究を技術面と発想面の両方から手厚くサポートします。',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
    title: '君だけの「才能の作品集」作り',
    description: 'コースの成果をポートフォリオとしてまとめ、発表します。大学入試やその先で役立つ実績と、社会で通用する「考え抜く力」などの基礎力を同時に養います。',
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
    title: '倫理と安全性の学習',
    description: 'AIの著作権、個人情報、バイアスなどの倫理的な課題についても学びます。責任あるAI活用ができるクリエイターを目指します。',
  },
];

export const MENTORS: Mentor[] = [
  {
    name: '野中 健次',
    title: 'AIエンジニア / リードメンター',
    bio: '大手IT企業でAI研究開発に従事後、教育分野へ。難しい技術を楽しく、わかりやすく教えるのが得意。君の「なぜ？」にとことん付き合います！',
    imageUrl: 'https://i.imgur.com/5RR5uQs.png',
    imagePositionClass: 'object-center',
  },
  {
    name: '野中 あずみ',
    title: 'デザイナー / クリエイティブ担当',
    bio: '現役のUI/UXデザイナー。AIを使ったアート制作やデザインが専門。感性を大切に、君だけの表現を見つけるお手伝いをします。',
    imageUrl: 'https://i.imgur.com/JtK3pxi.png',
  },
  {
    name: '北田 朋也',
    title: '教育コンサルタント / 探究学習担当',
    bio: '長年、学校教育の現場で探究学習を推進。生徒の興味を引き出し、知的な冒険に導くプロフェッショナル。学びの楽しさを伝えます。',
    imageUrl: 'https://i.imgur.com/Xuzz0KK.png',
    imagePositionClass: 'object-center',
  }
];

export const CURRICULUM: CurriculumStep[] = [
  {
    step: 1,
    title: 'AIリテラシーと探究の基礎',
    description: 'AIで何ができるのか、その限界や倫理的な課題（バイアス、著作権など）を含めて学びます。同時に、良い「問い」を立てるための探究の基本プロセスを習得します。',
  },
  {
    step: 2,
    title: 'AIへの「魔法の呪文」入門',
    description: 'AIから意図した通りの答えを引き出す技術「プロンプトエンジニアリング」を学びます。文章生成AIや画像生成AIを使いこなし、アイデアを具体化します。',
  },
  {
    step: 3,
    title: 'プロジェクトテーマ設定',
    description: '自分の興味・関心に基づき、コースを通して取り組むプロジェクトのテーマを設定します。メンターが壁打ち相手となり、テーマを深掘りします。',
  },
  {
    step: 4,
    title: 'AIを活用したリサーチと創作',
    description: '設定したテーマに基づき、AIを活用した情報収集、データ分析、コンテンツ制作（文章、画像、音声、コードなど）を実践します。',
  },
  {
    step: 5,
    title: '中間発表とフィードバック',
    description: 'プロジェクトの進捗を中間発表し、メンターや他の受講生からフィードバックを受けます。多角的な視点からプロジェクトを改善します。',
  },
  {
    step: 6,
    title: '成果発表とポートフォリオ制作',
    description: '探究の成果を最終発表会でプレゼンテーションします。コースでの学びと成果を、将来に活かせるポートフォリオとしてまとめます。',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: '最初はAIって難しそうだと思ってたけど、自分の好きなゲームのキャラクターをAIで描けた時は、本当に感動した！次はオリジナルストーリーも作ってみたい。',
    name: '未来の受講生 Aくん',
    description: 'ゲームとイラストが好きな中学1年生',
    imageUrl: 'https://images.unsplash.com/photo-1506085452723-1b3e96244d57?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    quote: '学校の自由研究で、AIを使って地域の歴史を調べたら、先生にすごく褒められた。ただ調べるだけじゃなくて、AIに質問しながら深掘りするのが面白かった。',
    name: '未来の受講生 Bさん',
    description: '歴史や社会に興味がある小学6年生',
    imageUrl: 'https://images.unsplash.com/photo-1541339907198-eaf48a48b82f?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  }
];


export const FAQ_DATA: FAQItem[] = [
  {
    question: 'プログラミングの知識は必要ですか？',
    answer: 'いいえ、全く必要ありません。このコースはプログラミング経験がない方を対象としています。主に既存のAIツールをどのようにクリエイティブに活用するかに焦点を当てています。',
  },
  {
    question: '対象年齢は？',
    answer: '小学5年生から中学3年生を主な対象としています。知的好奇心と探究心があれば、学年は柔軟に対応しますので、お気軽にご相談ください。',
  },
  {
    question: '大阪や京都以外からでも参加できますか？',
    answer: 'はい、参加可能です。講義はオンラインでも参加できるハイブリッド形式です。全国どこからでもご参加いただけますが、初回と最終回は現地での参加を推奨しています。',
  },
  {
    question: 'AIを使いすぎると、自分で考えなくなりませんか？',
    answer: '非常に重要なご質問です。当コースではAIを思考を深める「壁打ち相手」と位置づけ、出典の確認や自分の言葉でまとめることを徹底します。AIに依存するのではなく、AIを使いこなし思考を加速させる方法を学びます。',
  },
  {
    question: '欠席した場合のフォローはありますか？',
    answer: 'はい、各講義は録画され、受講生限定で共有されます。ご自身のペースで復習したり、欠席した内容をキャッチアップしたりすることが可能です。',
  },
  {
    question: '保護者が関わる機会はありますか？',
    answer: 'はい。初回の講義は保護者の方も同伴いただけます。また、最終回の成果発表会にもご参加いただき、お子様の成長を実感していただけます。コースの進捗についても、定期的に共有いたします。',
  },
];

export const WORKS_EXAMPLES: WorkExample[] = [
  {
    category: 'AIイラストレーター',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
    prompt: '宇宙を旅するライオンの騎士、美しい星雲を背景に、水晶の剣を持っている',
    output: {
      type: 'image',
      content: 'https://images.unsplash.com/photo-1614027164847-1b28accfbdf1?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      description: 'プロンプトから生成されたイラスト'
    }
  },
  {
    category: 'AIストーリーテラー',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
    prompt: '主人公：臆病なロボット\n場所：忘れられた図書館\n目的：失われたメロディを探す',
    output: {
      type: 'text',
      content: 'ホコリの匂いがする静寂の中、臆病なロボット「ティム」は一歩を踏み出す。彼の目的は、図書館のどこかにあるという「失われたメロディ」の楽譜を見つけること。数々の困難を乗り越え、ティムはついに楽譜を発見し、世界に美しい音色を取り戻すのだった。',
    }
  },
  {
    category: 'AI作曲家',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 6l12-3" /></svg>,
    prompt: '放課後の教室、夕日が差し込む、切なくて少し懐かしいピアノ曲',
    output: {
      type: 'audio',
      content: '再生ボタンUI',
      description: '生成された音楽のイメージ'
    }
  },
  {
    category: 'AIリサーチャー',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
    prompt: '「光合成」の仕組みを小学生にも分かるように説明して',
    output: {
      type: 'text',
      content: '植物のご飯作り！植物は太陽の光をエネルギー、空気中の二酸化炭素、根から吸ったお水を材料にして、自分たちの栄養（糖）を作るんだ。この時、私たちが必要な「酸素」もおまけで作ってくれる、すごい仕組みだよ。',
    }
  },
];

export const AI_PROMISES: AiPromise[] = [
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
        title: "AIは最高の「壁打ち相手」",
        description: "AIの答えはあくまで出発点。その答えに「なぜ？」「本当？」と問いかけ、対話を重ねることで、自分の考えを深める方法を教えます。"
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
        title: "情報の「ウソ」を見抜く力",
        description: "AIは時々、間違った情報を答えることがあります。情報の裏付けを取る（ファクトチェック）習慣を身につけ、情報に振り回されない力を育てます。"
    },
    {
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
        title: "大切な「ルール」を守る",
        description: "著作権や個人情報など、AIを使う上で守るべきルールを学びます。他人の権利を尊重し、責任を持ってテクノロジーを活用する倫理観を養います。"
    }
];
