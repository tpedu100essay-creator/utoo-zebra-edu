import { ASSETS } from './assets';

export const ADVISORS = {
  study: {
    key: 'study',
    brand: 'UTOO 优途留学',
    role: '留学申请顾问',
    wechat: 'every008899',
    avatar: ASSETS.mentorKoalaBusiness,
    accent: 'blue',
    badge: '选校 · 申请 · 转学 · RPL',
    summary: '澳洲/新西兰本科硕士申请、平行加读、RPL 经验换证、释放信与落地衔接',
    greeting: '您好！留学选校、转学/平行加读、RPL 认证或澳洲落地服务，请直接添加 UTOO 留学顾问微信，我们将 1 对 1 为您定制方案。',
  },
  visa: {
    key: 'visa',
    brand: 'UTOO 优途留学',
    role: '签证与绿卡顾问',
    wechat: 'Vessine',
    avatar: ASSETS.mentorKoalaLaw,
    accent: 'blue',
    badge: '学签 · 485 · 配偶 · 移民规划',
    summary: '500 学签境内外递交、485 工签、600 访客、820/309 配偶签、EOI 移民路径与拒签重申',
    greeting: '您好！关于 500 学签、485 工签、配偶/旅游签、技术移民打分或签证续签，请直接添加 UTOO 签证顾问微信获取最新政策核对。',
  },
  tutoring: {
    key: 'tutoring',
    brand: '斑马讲师',
    role: '1对1 课业辅导顾问',
    wechat: 'Meteorolite_one',
    avatar: ASSETS.mentorZebraCs,
    accent: 'gold',
    badge: '课程 · 论文 · 作业 · 考前冲刺',
    summary: '澳新英美名校 1对1 课程同步辅导、Essay/Dissertation 论文精讲、作业答疑、考前冲刺与选课规划',
    greeting: '您好！需要斑马讲师 1 对 1 课程辅导、论文写作指导、作业答疑或 Final 考前冲刺，请直接添加斑马讲师顾问微信，快速匹配同专业硕博导师！',
  },
  appeal: {
    key: 'appeal',
    brand: '斑马讲师 · 申诉中心',
    role: '辅导申诉专员',
    wechat: 'A-Nonfish',
    avatar: ASSETS.appealZebraStrategist,
    accent: 'gold',
    badge: '挂科申诉 · 学术不端 · SC/EC · 撤课',
    summary: '挂科申诉、学术不端听证应对、非常规撤课、考前/考后特殊情况 SC/EC/MC、劝退/停学紧急挽救',
    greeting: '您好！遇到挂科、收到学术不端/Show Cause 警告、错过考试或需要紧急撤课申诉，请第一时间添加辅导申诉专员微信，抢占黄金申诉窗口！',
  },
};

export const ADVISOR_LIST = [
  ADVISORS.study,
  ADVISORS.visa,
  ADVISORS.tutoring,
  ADVISORS.appeal,
];

/**
 * Pure frontend deterministic advisor router — no external AI API required.
 * Regardless of what a student types, always politely responds by routing them
 * to the right WeChat advisor with one-click copy.
 */
export function routeMessageToAdvisor(text = '', fallbackKey = 'study') {
  const q = text.toLowerCase();
  if (/(申诉|挂科|学术不端|抄袭|ai检测|听证|劝退|停学|撤课|show cause|sc|ec|mc|延期|复议|违纪|appeal|misconduct)/.test(q)) {
    return ADVISORS.appeal;
  }
  if (/(签证|500|485|600|820|309|189|190|491|482|186|绿卡|移民|打分|eoi|pr|dama|州担保|拒签|art|vevo|续签|体检|过桥|visa)/.test(q)) {
    return ADVISORS.visa;
  }
  if (/(辅导|补课|论文|essay|report|dissertation|作业|assignment|考试|final|复习|选课|预习|斑马|导师|讲师|pte|高数|代码|编程|tutor)/.test(q)) {
    return ADVISORS.tutoring;
  }
  if (/(申请|学校|大学|选校|offer|coe|转学|平行|rpl|白卡|叉车|小课程|落地|接机|开户|aqf|排名|qs|释放信|休学|成绩单|澳洲|新西兰)/.test(q)) {
    return ADVISORS.study;
  }
  return ADVISORS[fallbackKey] || ADVISORS.study;
}
