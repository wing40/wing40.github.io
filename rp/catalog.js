// 앱 core/Catalog.kt 와 같은 표(id·순서·색). CatalogParityTest 가 둘을 대조한다.
export const THEMES = [
  { id: "grad", bg: "#2F5A45", ink: "#F4F1E6", accent: "#F2C14E" },
  { id: "teacher", bg: "#F5EBD6", ink: "#5A3A26", accent: "#D9475A" },
  { id: "bday", bg: "#BFE3F5", ink: "#24506B", accent: "#F27A9B" },
  { id: "farewell", bg: "#C9A67A", ink: "#4A2E1A", accent: "#3D8FD1" },
  { id: "cheer", bg: "#22325C", ink: "#F5EFD8", accent: "#FFD55A" },
  { id: "basic", bg: "#C89A63", ink: "#4A2E1A", accent: "#E8603C" },
];
export const PAPERS = [
  { id: "yellow", c: "#FFF1A6" }, { id: "pink", c: "#FFD3DF" }, { id: "sky", c: "#CDEBFA" }, { id: "lime", c: "#DDF2C2" },
  { id: "apricot", c: "#FFDCC2" }, { id: "violet", c: "#E5DAF7" }, { id: "white", c: "#FFFFFF" }, { id: "kraft", c: "#D9BE98" },
];
export const FONTS = [
  { id: "pen", css: "rp_pen" }, { id: "gaegu", css: "rp_gaegu" }, { id: "batang", css: "rp_batang" }, { id: "dodum", css: "rp_dodum" },
];
export const STICKERS = ["heart", "star", "flower", "cap", "carnation", "cake", "plane", "clover", "ribbon", "sun", "cat", "thumb"];
export const LIMITS = { name: 12, text: 200, lines: 8, title: 20, perBoard: 200 };
export const PHRASES = {
  grad: [
    ["졸업 축하해. 같이 웃던 날들 오래 기억할게.", "Happy graduation. I'll remember the days we laughed together."],
    ["새 학교에서도 지금처럼 씩씩하게 지내.", "Stay as brave at your new school as you are now."],
    ["너랑 같은 반이라서 매일이 즐거웠어.", "Every day was fun because we were in the same class."],
    ["점심시간마다 고마웠어. 또 만나자.", "Thanks for every lunch break. Let's meet again."],
    ["앞으로 하고 싶은 일 다 이루길 바라.", "I hope you do everything you dream of."],
    ["멀리 가도 연락하자. 꼭이야.", "Keep in touch even if you go far. Promise."],
  ],
  teacher: [
    ["선생님 덕분에 학교 가는 날이 기다려졌어요.", "Thanks to you, I looked forward to school."],
    ["늘 웃으며 기다려 주셔서 고맙습니다.", "Thank you for always waiting for us with a smile."],
    ["선생님 수업이 제일 재미있었어요.", "Your class was the most fun."],
    ["힘들 때 해 주신 말씀 잊지 않을게요.", "I won't forget what you told me when things were hard."],
    ["건강하시고 오래오래 행복하세요.", "Please stay healthy and happy for a long time."],
    ["다음에 꼭 찾아뵐게요.", "I'll come to see you again."],
  ],
  bday: [
    ["생일 축하해. 오늘은 네가 주인공이야.", "Happy birthday. Today is all about you."],
    ["올해도 좋은 일만 가득하길.", "Wishing you a year full of good things."],
    ["맛있는 거 많이 먹고 많이 웃어.", "Eat lots of good food and laugh a lot."],
    ["태어나 줘서 고마워.", "Thank you for being born."],
    ["내년 생일도 같이 축하하자.", "Let's celebrate your next birthday together too."],
    ["소원 빌었어? 꼭 이뤄질 거야.", "Did you make a wish? It will come true."],
  ],
  farewell: [
    ["그동안 정말 고마웠어요. 새 곳에서도 응원할게요.", "Thank you for everything. I'll cheer for you in your new place."],
    ["함께 일해서 든든했어요.", "Working with you made me feel safe."],
    ["가끔 소식 전해 주세요.", "Send us news now and then."],
    ["떠나도 우리 팀은 늘 여기 있어요.", "Our team will always be here for you."],
    ["새 출발을 진심으로 축하해요.", "Congratulations on your new start."],
    ["다음에 밥 한번 꼭 먹어요.", "Let's grab a meal sometime, for sure."],
  ],
  cheer: [
    ["지금까지 잘해 왔어. 앞으로도 잘할 거야.", "You've done well so far. You'll keep doing well."],
    ["힘들면 쉬어 가도 괜찮아.", "It's okay to rest when it's hard."],
    ["네 편이 여기 있어.", "Someone's on your side, right here."],
    ["작은 걸음도 앞으로 가는 거야.", "Small steps still move you forward."],
    ["결과와 상관없이 넌 멋져.", "You're great, whatever the result."],
    ["끝나면 맛있는 거 먹으러 가자.", "When it's over, let's go eat something good."],
  ],
};
