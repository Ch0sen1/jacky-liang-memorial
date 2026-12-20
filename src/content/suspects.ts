import type { Localized } from "../i18n/types";
import type { Source } from "./types";

/** One fact row on a suspect card. */
export interface SuspectFact {
  label: Localized;
  text: Localized;
}

export interface Suspect {
  id: string;
  /** Big number on the card: the age now. */
  age: string;
  status: Localized;
  facts: SuspectFact[];
  sources: Source[];
}

/**
 * What is publicly known about the three defendants. Charges are listed as filed;
 * nobody on this page has been convicted.
 */
export const SUSPECTS: readonly Suspect[] = [
  {
    id: "s17",
    age: "17",
    status: {
      en: "Charged as an adult; held without bail, next in court 8 February 2027",
      zh: "按成人程序受审，不得保释，2027年2月8日再出庭",
    },
    facts: [
      {
        label: { en: "Charges", zh: "罪名" },
        text: {
          en: "Two counts of second-degree murder, first-degree manslaughter, attempted murder and assault. A grand jury indicted him and he pleaded not guilty on 14 December.",
          zh: "两项二级谋杀、一级过失杀人、谋杀未遂及多项伤害罪。大陪审团已正式起诉，他12月14日作无罪答辩。",
        },
      },
      {
        label: { en: "If convicted", zh: "若罪名成立" },
        text: { en: "25 years to life.", zh: "25年至终身监禁。" },
      },
      {
        label: { en: "Kept in adult court", zh: "留在成人法院" },
        text: {
          en: "On 14 December Justice Craig Walker turned down the request to send the case to Family Court. Prosecutors say Gaddist, the oldest and the largest of the three, was the first to chase Jacky off the train and the first to hit him on the platform.",
          zh: "12月14日，法官克雷格·沃克驳回把案件移交家事法庭的申请。检方称，三人中年纪最大、个子最大的加迪斯特最先追下地铁，也是最先在站台上动手的人。",
        },
      },
      {
        label: { en: "Prior record", zh: "此前记录" },
        text: {
          en: "Law-enforcement sources told the New York Post he had been arrested in more than half a dozen violent cases. His Family Court record is sealed, so that cannot be checked against court filings.",
          zh: "执法部门消息人士对《纽约邮报》说，他此前涉及六起以上暴力案件。他的家庭法院记录已封存，无法与法院文件核对。",
        },
      },
      {
        label: { en: "In court", zh: "庭上" },
        text: {
          en: "Sent to juvenile detention in the Youth Part. Justice Craig Walker told him the charges were “just charges” and that he had “high hopes” for him — remarks that set off the calls for a different judge.",
          zh: "在青少年法庭（Youth Part）被下令羁押于少年拘留所。法官克雷格·沃克对他说这些「只是指控」，还说「我对你寄予厚望」——这番话引发了更换法官的呼声。",
        },
      },
    ],
    sources: [
      {
        name: "Brooklyn DA",
        url: "https://www.brooklynda.org/2026/12/14/brooklyn-teenager-to-be-prosecuted-as-an-adult-for-murder-and-other-charges-in-fatal-beating-of-subway-passenger/",
      },
      {
        name: "CNN",
        url: "https://www.cnn.com/2026/12/14/us/jacky-liang-case-whats-next",
      },
      {
        name: "New York Post",
        url: "https://nypost.com/2026/12/09/us-news/inside-the-violent-past-of-nyc-teen-accused-in-jacky-liangs-murder/",
      },
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/post/youngest-suspect-jacky-liang-killing-appear-family-court-outrage-grows/20127441/",
      },
    ],
  },
  {
    id: "s13",
    age: "13",
    status: {
      en: "12 at the time of the attack; turned 13 on 3 December; case in Family Court, not brought to the 11 or 17 December hearings",
      zh: "案发时12岁，12月3日刚满13岁；案件在家事法院，12月11日和17日两次开庭他都没有出庭",
    },
    facts: [
      {
        label: { en: "Charges", zh: "罪名" },
        text: {
          en: "Second-degree murder and manslaughter in Family Court; he entered a denial through his lawyer. He also has two other open cases.",
          zh: "家事法院的二级谋杀与非预谋杀人指控，由律师代为否认。他另有两宗未结案件。",
        },
      },
      {
        label: { en: "The other two cases", zh: "另两宗案件" },
        text: {
          en: "Attempted murder on the Coney Island boardwalk, and an assault in which a classmate’s nose was broken.",
          zh: "一宗是康尼岛木板道上的谋杀未遂，另一宗打裂了同学的鼻梁。",
        },
      },
      {
        label: { en: "Arrests", zh: "被捕记录" },
        text: {
          en: "John Chell, the NYPD’s former chief of department, said on 6 December that the boy had been arrested about six times this year alone on felony assault charges, including a case in which he was accused of hitting an elderly man on the head with a trash can.",
          zh: "纽约市警前总警司切尔（John Chell）12月6日说，这名男孩仅今年就因重罪级攻击罪名被捕约六次，其中一宗被指用垃圾桶击打一名老人的头部。",
        },
      },
      {
        label: { en: "Custody", zh: "羁押" },
        text: {
          en: "Non-secure ACS custody. A first placement is capped at about 18 months, though the city can ask each year to keep him until 21.",
          zh: "由儿童服务局以非安全监管方式羁押。第一段安置期上限约18个月，但市府每年可申请延长至21岁。",
        },
      },
      {
        label: { en: "His lawyer says", zh: "他的律师称" },
        text: {
          en: "That Jacky started the confrontation.",
          zh: "是梁杰财先挑起冲突。",
        },
      },
    ],
    sources: [
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/post/youngest-suspect-jacky-liang-killing-appear-family-court-outrage-grows/20127441/",
      },
      {
        name: "潇湘晨报",
        url: "https://m.163.com/news/article/LDMV3LE40001899O.html",
      },
    ],
  },
  {
    id: "s15",
    age: "15",
    status: {
      en: "Released to her mother on 17 December; next in court 11 January",
      zh: "12月17日由母亲接回，1月11日再出庭",
    },
    facts: [
      {
        label: { en: "Charges", zh: "罪名" },
        text: {
          en: "Misdemeanors: attempted assault, menacing and theft of services. She is accused of taking part in the confrontation on the train, not the beating on the platform. City lawyers say the charges understate her part.",
          zh: "三项都是轻罪：伤害未遂、恐吓、逃票。她被指参与了车厢内的冲突，没有参与站台上的殴打。市府律师说这些罪名低估了她的作用。",
        },
      },
      {
        label: { en: "Missing reports", zh: "失踪报案" },
        text: {
          en: "Prosecutors say she was reported missing about ten times in the past six months, most often after running to Brooklyn to see him.",
          zh: "检方说她在过去半年内约10次被报失踪，多为跑到布鲁克林找他。",
        },
      },
      {
        label: { en: "Arrests", zh: "被捕记录" },
        text: {
          en: "Chell said she had been arrested eight times before, including for gun possession, robbery, theft and felony assault.",
          zh: "切尔说，她此前被捕八次，涉及非法持枪、抢劫、盗窃和重罪级攻击。",
        },
      },
      {
        label: { en: "Released 17 December", zh: "12月17日获释" },
        text: {
          en: "A Family Court judge released her to her mother over the prosecutors’ objection. She goes out only with her mother or a guardian, attends school daily and on time, is monitored by Good Shepherd Services, and she and her family may not contact Jacky’s family. The judge declined the city’s request for an order of protection, saying there was no past harassment of the family.",
          zh: "家事法庭法官不顾检方反对准许她由母亲接回。外出必须有母亲或监护人陪同，每天按时上学，由 Good Shepherd Services 远程监管，她与家人不得接触梁杰财的家属。法官还驳回了市府为梁家申请保护令的请求，说此前没有骚扰的前科。",
        },
      },
      {
        label: { en: "In court", zh: "庭上" },
        text: {
          en: "She walked in smiling and waved to relatives in the gallery, and said almost nothing beyond her name. After the hearing her mother swung at a reporter outside the courthouse.",
          zh: "她走进法庭时面带微笑，向旁听席上的家人挥手；除报出姓名外几乎没有发言。散庭后，她母亲在法院外对一名记者挥拳。",
        },
      },
    ],
    sources: [
      {
        name: "The Guardian",
        url: "https://www.theguardian.com/us-news/2026/dec/17/judge-release-teen-arrested-jacky-liang",
      },
      {
        name: "NBC News",
        url: "https://www.nbcnews.com/news/us-news/15-year-old-suspect-jacky-liangs-fatal-beating-released-rcna615170",
      },
      {
        name: "上观新闻",
        url: "https://www.jfdaily.com/sgh/detail?id=4109185",
      },
      {
        name: "澎湃新闻",
        url: "https://www.thepaper.cn/newsDetail_forward_34659343",
      },
      {
        name: "潇湘晨报",
        url: "https://m.163.com/news/article/LDMV3LE40001899O.html",
      },
    ],
  },
];
