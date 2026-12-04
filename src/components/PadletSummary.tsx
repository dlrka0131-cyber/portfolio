import React from 'react';
import { MessageCircleHeart, ShieldCheck, Sparkles, Repeat } from 'lucide-react';

const THEMES = [
  {
    icon: ShieldCheck,
    title: '"AI도 틀릴 수 있다"를 처음 알았어요',
    body: '평소 AI를 자주 쓰며 다 맞는 줄 믿던 아이들이 "AI를 완전히 믿지 말고 내가 확인하겠다"고 스스로 다짐했어요. 가장 많이 나온 이야기입니다.',
  },
  {
    icon: Sparkles,
    title: '무섭던 AI, 활용하기 나름이라는 깨달음',
    body: '"AI가 직업을 빼앗을까 무서웠는데, 바꾸는 건 우리이고 어떻게 쓰느냐에 달렸다"며 두려움이 책임감 있는 다짐으로 바뀌었어요.',
  },
  {
    icon: Repeat,
    title: '"또 하고 싶어요, 후배에게도 추천해요"',
    body: '직접 코딩하고 AI를 체험한 경험이 재미와 자신감으로 이어져, 내년에도 이어지길 바라는 목소리가 많았어요.',
  },
];

const QUOTES = [
  '인공지능을 바꾸는 것은 우리고, 우리가 먼저 인공지능을 잘 활용해야 한다는 것을 배웠다.',
  '앞으로는 AI에게 의존하지 않고, AI가 알려준 정보가 확실한지 내가 확인해 볼 것이다.',
  '다른 인공지능 수업과는 달리, 아이들의 눈높이에 맞는 설명을 해 주셔서 후배들에게도 강력 추천한다.',
];

export const PadletSummary: React.FC = () => (
  <div className="bg-white rounded-[28px] border-2 border-[#FFC8C2] shadow-sm p-6 sm:p-8 space-y-6">
    <div className="flex items-center gap-3">
      <MessageCircleHeart className="w-7 h-7 text-[#FF5A4D]" />
      <div>
        <h3 className="text-xl sm:text-2xl font-black text-[#2D2826]">마지막 수업을 마치며 · 한눈에 보기</h3>
        <p className="text-xs sm:text-sm font-bold text-[#7A6B63]">5학년 AI 캠프(8차시) 8개 반 학생 48명이 패들릿에 남긴 후기 요약 · 2026.12</p>
      </div>
    </div>

    <p className="text-base sm:text-lg font-bold text-[#2D2826] leading-relaxed">
      아이들은 "AI는 다 맞는 정답을 알려주는 똑똑한 기계"라고 생각하고 수업에 왔다가, 직접 코딩하고 AI를 써 보며
      <span className="text-[#FF5A4D]"> 장점과 한계, 그리고 올바르게 쓰는 책임</span>까지 스스로 말하게 되었습니다.
      칭찬보다 먼저 자신이 달라진 점을 적은 글이 많다는 점이 이 후기의 진정성입니다.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {THEMES.map(({ icon: Icon, title, body }) => (
        <div key={title} className="bg-[#FFF8F0] rounded-2xl border border-[#F0E6DF] p-5 space-y-2">
          <Icon className="w-5 h-5 text-[#FF5A4D]" />
          <h4 className="font-black text-[#2D2826]">{title}</h4>
          <p className="text-sm font-medium text-[#6B5B52] leading-relaxed">{body}</p>
        </div>
      ))}
    </div>

    <div className="space-y-2">
      {QUOTES.map((q) => (
        <blockquote key={q} className="border-l-4 border-[#FF7066] pl-4 text-sm sm:text-base font-bold text-[#2D2826] leading-relaxed">
          "{q}" <span className="text-xs text-[#7A6B63]">— 5학년 학생</span>
        </blockquote>
      ))}
    </div>
  </div>
);
