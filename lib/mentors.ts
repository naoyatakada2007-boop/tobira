export type Mentor = {
  id: string;
  name: string;
  initial: string;
  role: string;
  company: string;
  city: "도쿄" | "오사카" | "후쿠오카" | "교토" | "나고야";
  yearsInJapan: number;
  visa: "技人国" | "高度専門職" | "永住者" | "日本人配偶者" | "ワーキングホリデー";
  jlpt: "N1" | "N2" | "N3";
  industry: "IT" | "디자인" | "마케팅" | "호텔" | "무역" | "게임" | "제조" | "금융" | "교육";
  rate: number; // KRW per 30 min
  rating: number;
  reviewCount: number;
  topics: string[];
  bio: string;
  accentColor: "blue" | "warm" | "ink";
};

export const mentors: Mentor[] = [
  {
    id: "kim-minjun",
    name: "김민준",
    initial: "민",
    role: "백엔드 엔지니어",
    company: "라쿠텐",
    city: "도쿄",
    yearsInJapan: 5,
    visa: "技人国",
    jlpt: "N1",
    industry: "IT",
    rate: 50000,
    rating: 4.9,
    reviewCount: 142,
    topics: ["코딩테스트", "기술면접", "이직 협상", "비자 전환"],
    bio:
      "한국에서 SI 3년 경험 후 라쿠텐으로 이직. 일본 IT 대기업의 채용 프로세스, 외국인 엔지니어가 자주 빠지는 함정, 연봉 협상까지 실전 기반으로 도와드립니다.",
    accentColor: "blue",
  },
  {
    id: "lee-seoyeon",
    name: "이서연",
    initial: "서",
    role: "UX 디자이너",
    company: "스타트업 (시리즈 B)",
    city: "오사카",
    yearsInJapan: 3,
    visa: "技人国",
    jlpt: "N2",
    industry: "디자인",
    rate: 40000,
    rating: 5.0,
    reviewCount: 87,
    topics: ["포트폴리오 리뷰", "디자인 면접", "스타트업 vs 대기업", "오사카 생활"],
    bio:
      "홍대 시각디자인과 졸업 후 오사카 스타트업 입사. 한국식 포트폴리오를 일본 기업에 맞게 재구성하는 노하우를 가지고 있어요.",
    accentColor: "warm",
  },
  {
    id: "park-jihoon",
    name: "박지훈",
    initial: "지",
    role: "호텔리어",
    company: "힐튼 후쿠오카",
    city: "후쿠오카",
    yearsInJapan: 4,
    visa: "技人国",
    jlpt: "N1",
    industry: "호텔",
    rate: 35000,
    rating: 4.8,
    reviewCount: 96,
    topics: ["서비스업 면접", "지방 도시 생활", "비자 갱신", "근무 조건"],
    bio:
      "관광경영 전공, 한국 호텔 1년 후 후쿠오카로. 지방 도시 취업, 서비스업 비자, 외국인이 많은 직장 환경의 실제를 알려드립니다.",
    accentColor: "ink",
  },
  {
    id: "choi-yuna",
    name: "최유나",
    initial: "유",
    role: "마케터",
    company: "로레알 재팬",
    city: "도쿄",
    yearsInJapan: 6,
    visa: "永住者",
    jlpt: "N1",
    industry: "마케팅",
    rate: 60000,
    rating: 4.9,
    reviewCount: 203,
    topics: ["외자계 기업 취업", "MBA 진학", "커리어 전환", "이중 언어 활용"],
    bio:
      "도쿄대 대학원 졸업 후 외자계 마케팅으로. 글로벌 기업의 일본 법인 취업, 이중·삼중 언어 인재로 포지셔닝하는 방법을 다룹니다.",
    accentColor: "blue",
  },
  {
    id: "jung-hyunwoo",
    name: "정현우",
    initial: "현",
    role: "게임 PD",
    company: "Cygames",
    city: "도쿄",
    yearsInJapan: 7,
    visa: "高度専門職",
    jlpt: "N1",
    industry: "게임",
    rate: 55000,
    rating: 4.9,
    reviewCount: 168,
    topics: ["게임업계 진입", "高度専門職 비자", "기획 포트폴리오", "회사 옮기기"],
    bio:
      "넥슨 코리아 5년 후 일본 게임사로. 게임업계 특유의 채용, 高度専門職 비자 신청, PD/PM 포지션 면접 준비.",
    accentColor: "warm",
  },
  {
    id: "song-eunji",
    name: "송은지",
    initial: "은",
    role: "재무 분석가",
    company: "노무라 증권",
    city: "도쿄",
    yearsInJapan: 8,
    visa: "永住者",
    jlpt: "N1",
    industry: "금융",
    rate: 70000,
    rating: 5.0,
    reviewCount: 124,
    topics: ["금융권 취업", "신졸 vs 경력", "영주권 신청", "고연봉 협상"],
    bio:
      "와세다 대학원 졸업, 일본 메가뱅크 거쳐 외자계 증권. 일본 금융권의 좁은 문, 영주권 신청 전략까지.",
    accentColor: "ink",
  },
];

export function getMentorById(id: string): Mentor | undefined {
  return mentors.find((m) => m.id === id);
}

export function formatKRW(amount: number): string {
  return "₩" + amount.toLocaleString("ko-KR");
}
