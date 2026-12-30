// 웹 문구(기획서 §13) — 브라우저 언어가 ko 면 한국어, 아니면 영어
const KO = {
  title: (n) => `${n}에게 쪽지 쓰기`, sub: "가입 없이 바로 써요", name: "내 이름", nameHint: "별명도 돼요. 비우면 익명",
  hint: "여기에 쪽지를 써요", phrases: "문구 보기", paper: "종이색", font: "글꼴", sticker: "스티커", none: "없음", sample: "가나다",
  done: "다 썼어요", needText: "한 글자는 써야 다 쓸 수 있어요", cap: "200자까지 쓸 수 있어요",
  notSent: (n) => `아직 안 보냈어요.<br>이 링크를 ${n}에게 보내야 도착해요.`, copy: "링크 복사", send: "보내기", copied: "복사했어요. 채팅방에 붙여 넣어 주세요.",
  qrCap: (n) => `${n}의 폰 카메라로 이 QR 을 찍어도 돼요`, edit: "고쳐 쓰기", kind: "남을 아프게 하는 말은 쓰지 말아요",
  privacy: "쓴 글은 서버로 가지 않고 답장 링크 안에만 들어가요. 받는 사람 폰에서만 열려요.", bad: "이 링크로는 쓸 수 없어요", badSub: "받는 사람에게 링크를 다시 받아 주세요.",
  shareText: (n) => `${n}에게 쓴 롤링페이퍼 쪽지예요. 눌러서 붙여 주세요.`,
  rOnly: "이 쪽지는<br>받는 사람 폰에서만 열려요", rAdd: "롤링페이퍼에 붙이기", rGet: "앱 받기", rAndroid: "안드로이드 앱 「롤링페이퍼」에서 열려요.",
  rCopy: "쪽지 코드 복사", rCopied: "복사했어요. 앱의 [쪽지 코드 붙여넣기]에 붙여 넣어 주세요.", rBad: "쪽지를 읽지 못했어요.<br>링크가 잘렸을 수 있어요.",
  rIos: "아이폰에서는 열 수 없어요. 안드로이드 폰에서 열어 주세요.", draftKept: "쓰던 쪽지를 이어서 써요", anon: "익명",
};
const EN = {
  title: (n) => `Write a note for ${n}`, sub: "No sign-up needed", name: "Your name", nameHint: "Nickname is fine. Blank shows Anonymous",
  hint: "Write your note here", phrases: "See phrases", paper: "Paper", font: "Font", sticker: "Sticker", none: "None", sample: "Hello",
  done: "I'm done", needText: "Write at least one character", cap: "Up to 200 characters",
  notSent: (n) => `Not sent yet.<br>Send this link to ${n} to deliver it.`, copy: "Copy link", send: "Send", copied: "Copied. Paste it in your chat.",
  qrCap: (n) => `${n} can also scan this QR with the phone camera`, edit: "Edit", kind: "Please keep it kind",
  privacy: "What you write doesn't go to any server. It stays inside the reply link, and only the recipient's phone can open it.", bad: "This link can't be used to write", badSub: "Please ask the recipient for the link again.",
  shareText: (n) => `A rolling paper note for ${n}. Tap to add it.`,
  rOnly: "Only the recipient's phone<br>can open this note", rAdd: "Add to my rolling paper", rGet: "Get the app", rAndroid: "Opens in the Android app Rolling Paper.",
  rCopy: "Copy note code", rCopied: "Copied. Paste it in the app under Paste a note code.", rBad: "Couldn't read the note.<br>The link may have been cut.",
  rIos: "This can't be opened on iPhone. Please open it on an Android phone.", draftKept: "Picking up your draft", anon: "Anonymous",
};
export const ko = (navigator.language || "en").toLowerCase().startsWith("ko");
export const T = ko ? KO : EN;
