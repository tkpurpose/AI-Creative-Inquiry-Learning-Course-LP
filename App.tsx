
import React, { useState } from 'react';
import type { FAQItem, Feature, CurriculumStep, Mentor, Testimonial, WorkExample, AiPromise } from './types';
import { FEATURES, CURRICULUM, FAQ_DATA, TARGET_AUDIENCE, MENTORS, TESTIMONIALS, WORKS_EXAMPLES, AI_PROMISES } from './constants';

const Header: React.FC = () => (
  <header className="bg-gray-900 bg-opacity-80 backdrop-blur-md sticky top-0 z-50 w-full">
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
      <div className="text-xl md:text-2xl font-bold text-white tracking-wider">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">AI</span> Creative Lab
        <span className="text-xs font-normal text-gray-400 ml-2">powered by 探究塾 ぱ〜ぱす</span>
      </div>
      <nav className="hidden md:flex space-x-8 items-center">
        <a href="#features" className="text-gray-300 hover:text-white transition-colors">コースの特徴</a>
        <a href="#curriculum" className="text-gray-300 hover:text-white transition-colors">カリキュラム</a>
        <a href="#faq" className="text-gray-300 hover:text-white transition-colors">FAQ</a>
        <a href="#apply" className="bg-teal-500 text-white font-bold py-2 px-6 rounded-full hover:bg-teal-600 transition-transform transform hover:scale-105">
          今すぐ申し込む
        </a>
      </nav>
       <a href="#apply" className="md:hidden bg-teal-500 text-white font-bold py-2 px-4 rounded-full hover:bg-teal-600 transition-transform transform hover:scale-105 text-sm">
          申し込む
       </a>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section className="relative bg-gray-900 text-white py-20 md:py-32 overflow-hidden">
    <div className="absolute inset-0 bg-grid-gray-700/20 [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
    <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
    </div>
    <div className="container mx-auto px-6 text-center relative z-10">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white via-gray-300 to-gray-500">
        AIと共に<span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-blue-500">未来</span>を創る。
      </h1>
      <h2 className="text-2xl md:text-4xl font-bold mb-6 text-gray-200">クリエイティブ探究学習コース、開講。</h2>
      <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-300 mb-10">
        【小5〜中3対象】「単なるAIの使い方」ではない。「AIを使いこなし、君だけの『問い』を形にする」ための実践プログラム。
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <a href="#apply" className="bg-gradient-to-r from-teal-400 to-blue-500 text-white font-bold text-lg py-4 px-10 rounded-full hover:shadow-lg hover:shadow-teal-500/50 transition-all transform hover:scale-105 w-full sm:w-auto">
          第一期生として参加する
        </a>
        <a href="#" className="bg-gray-700 text-white font-bold text-lg py-4 px-10 rounded-full hover:bg-gray-600 transition-all transform hover:scale-105 w-full sm:w-auto">
          無料説明会はこちら
        </a>
      </div>
    </div>
  </section>
);

const ProblemSection: React.FC = () => (
  <section className="py-16 md:py-24 bg-gray-800">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">こんな<span className="text-teal-400">悩み</span>や<span className="text-blue-500">希望</span>はありませんか？</h2>
      <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">AI時代を生き抜くために、次の一歩を踏み出したい君と、保護者の皆様へ。</p>
      <div className="grid md:grid-cols-3 gap-8">
        {TARGET_AUDIENCE.map((item, index) => (
          <div key={index} className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-teal-500 transition-all transform hover:-translate-y-2">
            <div className="text-teal-400 mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
            <p className="text-gray-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FeatureCard: React.FC<{ feature: Feature }> = ({ feature }) => (
  <div className="bg-gray-900 rounded-xl p-8 transform transition-all duration-300 hover:scale-105 hover:bg-gray-800 border-2 border-gray-700 hover:border-teal-400 shadow-lg">
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gray-800 text-teal-400 mb-6 border-2 border-gray-600">
      {feature.icon}
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
    <p className="text-gray-400 leading-relaxed">{feature.description}</p>
  </div>
);

const FeaturesSection: React.FC = () => (
  <section id="features" className="py-16 md:py-24 bg-gray-900">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white">
          このコースで<span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">得られること</span>
        </h2>
        <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">AIを「ツール」として使いこなし、あなたの創造力と探究心を解き放ちます。</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURES.map((feature, index) => (
          <FeatureCard key={index} feature={feature} />
        ))}
      </div>
    </div>
  </section>
);

const WorksGallerySection: React.FC = () => (
  <section id="works" className="py-16 md:py-24 bg-gray-800">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white">
          AIで、こんな<span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">作品</span>ができる！
        </h2>
        <p className="text-lg text-gray-400 mt-4 max-w-3xl mx-auto">
          簡単な「魔法の呪文（プロンプト）」から、君だけの作品が生まれる瞬間を体験しよう。
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {WORKS_EXAMPLES.map((work, index) => (
          <div key={index} className="bg-gray-900 rounded-xl border border-gray-700 overflow-hidden group">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-teal-400">{work.icon}</span>
                <h3 className="text-xl font-bold text-white">{work.category}</h3>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <p className="text-sm text-gray-400 mb-2 font-semibold">魔法の呪文 (プロンプト):</p>
                <p className="text-gray-300 italic">"{work.prompt}"</p>
              </div>
            </div>
            <div className="px-6 pb-6">
               <div className="relative p-4 rounded-lg bg-gray-900 border-2 border-dashed border-gray-600 group-hover:border-teal-500 transition-colors">
                <div className="absolute top-[-1px] left-4 -translate-y-1/2 bg-gray-900 px-2">
                    <span className="text-sm font-bold text-teal-400">AIからの答え</span>
                </div>
                {work.output.type === 'image' && (
                  <img src={work.output.content} alt={work.output.description || ''} className="rounded-md w-full h-auto object-cover" />
                )}
                {work.output.type === 'text' && (
                  <p className="text-white">{work.output.content}</p>
                )}
                {work.output.type === 'audio' && (
                   <div className="flex items-center gap-4 p-4 bg-gray-800 rounded-md">
                        <div className="text-white"><svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg></div>
                        <div>
                            <p className="font-semibold text-white">AIが作曲した音楽</p>
                            <p className="text-sm text-gray-400">{work.prompt}</p>
                        </div>
                    </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);


const TrustSection: React.FC = () => (
  <section id="trust" className="py-16 md:py-24 bg-gray-800">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        探究学習のプロフェッショナルが運営
      </h2>
      <p className="text-lg text-gray-400 mt-4 max-w-3xl mx-auto mb-12">
        私たちは、探究塾「ぱ〜ぱす」として、数多くの学校や自治体と連携し、EdTechを活用した教育プログラムを提供してきました。その実績とノウハウを、このコースに注ぎ込んでいます。
      </p>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700">
          <h3 className="text-xl font-bold text-teal-400 mb-2">豊富な実績</h3>
          <p className="text-gray-400">学校・自治体との連携を通じ、多くの生徒の探究活動を支援してきた実績があります。</p>
        </div>
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700">
          <h3 className="text-xl font-bold text-teal-400 mb-2">EdTechの知見</h3>
          <p className="text-gray-400">最新の教育テクノロジーを効果的に活用し、学びを最大化するノウハウを持っています。</p>
        </div>
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-700">
          <h3 className="text-xl font-bold text-teal-400 mb-2">経験豊富なメンター</h3>
          <p className="text-gray-400">生徒一人ひとりの「問い」に寄り添い、伴走する経験豊かなメンターが揃っています。</p>
        </div>
      </div>
    </div>
  </section>
);

const MentorsSection: React.FC = () => (
  <section id="mentors" className="py-16 md:py-24 bg-gray-900">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">熱意</span>あるメンター陣
        </h2>
        <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">多様な専門性を持つメンターが、君の「やってみたい！」を全力でサポートします。</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {MENTORS.map((mentor, index) => (
          <div key={index} className="bg-gray-800 rounded-xl p-8 text-center border border-gray-700 hover:border-blue-500 transition-colors duration-300 flex flex-col items-center">
            <img 
              src={mentor.imageUrl} 
              alt={mentor.name} 
              className={`w-32 h-32 rounded-full mx-auto mb-6 border-4 border-gray-600 object-cover ${mentor.imagePositionClass || 'object-center'}`}
            />
            <h3 className="text-2xl font-bold text-white">{mentor.name}</h3>
            <p className="text-teal-400 font-semibold mb-4">{mentor.title}</p>
            <p className="text-gray-400 flex-grow">{mentor.bio}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const AiLiteracySection: React.FC = () => (
  <section id="promise" className="py-16 md:py-24 bg-gray-800">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">保護者の不安を<span className="text-teal-400">安心</span>に</h2>
      <p className="text-gray-400 text-lg mb-12 max-w-3xl mx-auto">AIに"使われる"のではなく、賢く"使いこなす"ために。私たちは、お子様との「3つの約束」を大切にします。</p>
      <div className="grid md:grid-cols-3 gap-8">
        {AI_PROMISES.map((item, index) => (
          <div key={index} className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-blue-500 transition-all transform hover:-translate-y-2 flex flex-col items-center text-center">
            <div className="text-blue-500 mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
            <p className="text-gray-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CurriculumSection: React.FC = () => (
  <section id="curriculum" className="py-16 md:py-24 bg-gray-800">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">学び</span>のロードマップ
        </h2>
        <p className="text-lg text-gray-400 mt-4 max-w-3xl mx-auto">「AIリテラシー」「AI活用クリエイティブ」「探究プロジェクト」の3つの柱で、君の成長を加速させます。</p>
      </div>
      <div className="relative">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gray-700 -translate-x-1/2"></div>
        {CURRICULUM.map((step, index) => (
          <div key={index} className={`flex md:items-center mb-12 md:mb-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
            <div className="md:w-1/2">
              <div className={`p-8 rounded-xl border-2 border-gray-700 bg-gray-900 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'} mb-4 md:mb-0`}>
                <div className="flex items-center mb-4">
                   <div className="flex-shrink-0 w-12 h-12 bg-teal-500 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4">{step.step}</div>
                   <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                </div>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </div>
            <div className="hidden md:flex flex-shrink-0 w-10 h-10 bg-gray-800 border-4 border-teal-500 rounded-full z-10 items-center justify-center"></div>
            <div className="md:w-1/2"></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialsSection: React.FC = () => (
  <section id="testimonials" className="py-16 md:py-24 bg-gray-900">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white">
          君はどんな<span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">未来</span>を描く？
        </h2>
        <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">このコースは、君の「好き」や「知りたい」を形にするための場所。一足先に未来のクリエイターの姿を覗いてみよう。</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {TESTIMONIALS.map((testimonial, index) => (
          <div key={index} className="bg-gray-800 p-8 rounded-xl border border-gray-700 flex flex-col sm:flex-row items-center gap-6">
            <img src={testimonial.imageUrl} alt={testimonial.name} className="w-24 h-24 rounded-full border-4 border-gray-600 object-cover flex-shrink-0" />
            <div>
              <blockquote className="text-gray-300 italic mb-4">
                "{testimonial.quote}"
              </blockquote>
              <p className="text-white font-bold text-lg">{testimonial.name}</p>
              <p className="text-teal-400">{testimonial.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);


const CourseOverviewSection: React.FC = () => (
    <section id="overview" className="py-16 md:py-24 bg-gray-800">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black text-white">
                    コース概要
                </h2>
            </div>
            <div className="max-w-4xl mx-auto bg-gray-900 rounded-2xl p-8 md:p-12 border border-gray-700 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 text-lg">
                    <div className="flex items-start space-x-4">
                        <div className="text-teal-400 mt-1"><svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg></div>
                        <div>
                            <h3 className="text-gray-400">対象</h3>
                            <p className="text-white font-bold text-xl">小学5年生～中学3年生</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <div className="text-teal-400 mt-1"><svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg></div>
                        <div>
                            <h3 className="text-gray-400">形式</h3>
                            <p className="text-white font-bold text-xl">ハイブリッド形式</p>
                            <p className="text-gray-400 text-base">（オンライン ＋ 現地＠大阪/京都）</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <div className="text-teal-400 mt-1"><svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
                        <div>
                            <h3 className="text-gray-400">期間</h3>
                            <p className="text-white font-bold text-xl">全6回（各回90分）</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <div className="text-teal-400 mt-1"><svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg></div>
                        <div>
                           <h3 className="text-gray-400">料金</h3>
                           <p className="text-white font-bold text-xl">¥15,000 <span className="text-base font-normal">(税込)</span></p>
                        </div>
                    </div>
                    <div className="md:col-span-2 border-t border-gray-700 pt-8 mt-6">
                         <h3 className="text-xl font-bold text-white mb-4">充実の学習サポート</h3>
                         <ul className="text-gray-300 list-disc list-inside space-y-2">
                             <li>各回の講義は<span className="text-teal-400">アーカイブ配信</span>でいつでも復習可能</li>
                             <li>任意参加の<span className="text-teal-400">オフィスアワー</span>でメンターに個別相談</li>
                             <li>初回は<span className="text-teal-400">保護者同伴可</span>。最終回は現地での<span className="text-teal-400">成果発表会</span></li>
                         </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
);


const FaqAccordionItem: React.FC<{ item: FAQItem; isOpen: boolean; onClick: () => void }> = ({ item, isOpen, onClick }) => (
  <div className="border-b border-gray-700">
    <button onClick={onClick} className="w-full flex justify-between items-center text-left py-6">
      <h3 className="text-lg font-semibold text-white">{item.question}</h3>
      <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </button>
    <div className={`overflow-hidden transition-all duration-500 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
      <p className="text-gray-400 pb-6 pr-6 leading-relaxed">{item.answer}</p>
    </div>
  </div>
);


const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white">
            よくある<span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">ご質問</span>
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          {FAQ_DATA.map((item, index) => (
            <FaqAccordionItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};


const CtaSection: React.FC = () => (
  <section id="apply" className="py-20 md:py-32 bg-gray-900 relative overflow-hidden">
     <div className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10" style={{backgroundImage: `url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`}}></div>
    <div className="container mx-auto px-6 text-center relative z-10">
      <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
        さあ、君も<span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-blue-500">AIクリエイター</span>になろう
      </h2>
      <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
        AIは未来の可能性を切り拓く鍵です。このコースで、あなた自身の未来を創造する力を手に入れましょう。
      </p>
      <div className="bg-gray-800 p-8 md:p-12 rounded-2xl max-w-2xl mx-auto border border-gray-700 shadow-2xl">
        <h3 className="text-2xl font-bold text-white mb-2">第一期生 特別価格</h3>
        <p className="text-5xl font-bold text-teal-400 mb-2 font-roboto tracking-tight">¥15,000 <span className="text-2xl text-gray-400 font-sans">(税込)</span></p>
        <p className="text-gray-400 mb-8">※プロトタイプ期の限定価格です。全ての講義、サポートが含まれます。</p>
        <div className="flex flex-col gap-4">
            <a href="#" className="w-full block bg-gradient-to-r from-teal-400 to-blue-500 text-white font-bold text-lg py-4 px-10 rounded-full hover:shadow-lg hover:shadow-teal-500/50 transition-all transform hover:scale-105">
              今すぐ申し込む
            </a>
            <a href="#" className="w-full block bg-gray-700 text-white font-bold text-lg py-3 px-8 rounded-full hover:bg-gray-600 transition-all">
              まずは無料説明会に参加する
            </a>
        </div>
        <div className="mt-8 bg-yellow-400/10 border-l-4 border-yellow-500 rounded-r-lg p-4 flex items-center space-x-4 shadow-lg shadow-yellow-500/10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-400 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 100-2 1 1 0 000 2zm-1-8a1 1 0 00-1 1v3a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <div className="text-left">
            <p className="text-yellow-300 font-bold text-lg sm:text-xl">
              【定員10名】第一期生 募集中
            </p>
            <p className="text-white font-medium text-base sm:text-lg">
              残りわずか！お申し込みはお早めに。
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-gray-900 text-gray-400">
    <div className="container mx-auto px-6 py-8 text-center">
      <div className="text-lg font-bold text-white mb-4">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-blue-500">AI</span> Creative Lab
      </div>
      <div className="flex justify-center space-x-6 mb-4">
        <a href="#" className="hover:text-white">運営会社 (探究塾 ぱ〜ぱす)</a>
        <a href="#" className="hover:text-white">プライバシーポリシー</a>
        <a href="#" className="hover:text-white">特定商取引法に基づく表記</a>
      </div>
      <p>&copy; {new Date().getFullYear()} AI Creative Lab. All Rights Reserved.</p>
    </div>
  </footer>
);


const App: React.FC = () => {
  return (
    <div className="bg-gray-900">
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <FeaturesSection />
        <WorksGallerySection />
        <TrustSection />
        <MentorsSection />
        <AiLiteracySection />
        <CurriculumSection />
        <TestimonialsSection />
        <CourseOverviewSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
