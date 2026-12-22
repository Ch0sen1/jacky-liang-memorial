// Content data. Edit freely; `npm run check` validates types and translations.
import { GOFUNDME_URL, PETITION_URL } from "../config";
import type { Entry } from "./types";

/** Timeline entries. Order does not matter; the page sorts newest first. */
export const ENTRIES: Entry[] = [
  {
    id: "queens-vigil",
    date: "2026-12-20",
    category: "community",
    added: "2026-12-22T04:20:00-08:00",
    highlight: true,
    title: {
      en: "Queens holds a vigil, and a warning against blame",
      zh: "皇后区守夜，刘醇逸：不要把责任推给整个族群",
    },
    body: {
      en: "Two days after the funeral, Queens Borough President Donovan Richards and state Senator John Liu hold a vigil on the steps of Queens Borough Hall in Kew Gardens. Liu says some people are using the grief to scapegoat whole communities, and that the vigil is meant to say no to that. “We are outraged at the violence, but that is not a reason to blame an entire community,” he says. He says the crowd wants protection, safety and justice for Jacky and his family, and for the other people hurt or killed this year. Carolyn Dixon, who lost a child of her own, tells NBC New York she came to show love and support. Prosecutors have said there is not enough evidence to charge the three teenagers with a hate crime.",
      zh: "葬礼两天后的12月20日下午，皇后区区长多诺万·理查兹与州参议员刘醇逸在邱园（Kew Gardens）的皇后区区政厅台阶上举行守夜。刘醇逸说，有人正借这份悲痛去污名化整个族群，这场守夜就是要对此说不。「我们对暴力感到愤怒，但这不是责怪整个族群的理由，」他说。他说，大家要的是保护、是安全，是为梁杰财和他的家人，也为今年其他受伤或丧命的人讨回公道。自己也曾失去孩子的卡罗琳·迪克森对 NBC New York 说，她来是为了表达爱与支持。检方此前表示，现有证据不足以对三名青少年提出仇恨犯罪指控。",
    },
    sources: [
      {
        name: "NBC New York",
        url: "https://www.nbcnewyork.com/news/local/jacky-liang-remembered-at-queens-vigil-nearly-a-month-after-deadly-subway-attack/6586400/",
      },
      {
        name: "amNY",
        url: "https://www.amny.com/new-york/queens/queens-vigil-for-unity-jacky-liang-murder/",
      },
      {
        name: "CBS New York",
        url: "https://www.cbsnews.com/newyork/news/vigil-honors-jacky-liang-killed-in-subway-attack-calls-safer-streets/",
      },
    ],
    media: [
      {
        url: "https://www.nbcnewyork.com/news/local/jacky-liang-remembered-at-queens-vigil-nearly-a-month-after-deadly-subway-attack/6586400/",
        date: "2026-12-20",
        titleZh: "NBC New York：皇后区为梁杰财守夜",
      },
    ],
  },
  {
    id: "jacky-liang-public-safety-bill",
    date: "2026-12-21",
    category: "officials",
    added: "2026-12-22T04:05:00-08:00",
    title: {
      en: "An assemblyman asks the White House, the governor and the mayor to back a transit bill named for Jacky",
      zh: "州众议员郑永佳致信总统、州长、市长，力推「梁杰财公共安全法案」",
    },
    body: {
      en: "Brooklyn Assemblyman Lester Chang writes on 17 December to President Trump, Governor Hochul and Mayor Mamdani, thanking them for what they have done for Jacky’s family: National Guard members at more stations, $350 million for new fare gates, more officers in the subway. He tells them these are important steps but that more is needed, and asks all three to support his bill, A11222 in the Assembly and S9938 in the Senate. The bill would give district attorneys stronger tools and raise penalties for crimes on public transit. His amendment would make a person of any age answer for a violent crime on the subway, and the bill is to be named the Jie Cai “Jacky” Liang Public Safety Bill. He asks Hochul to press the Legislature to pass it early next year. “We have a duty to him, and to every New Yorker riding home on the subway tonight, to make sure this city is safe,” he writes.",
      zh: "布鲁克林州众议员郑永佳（Lester Chang）于12月17日分别致信特朗普总统、州长霍楚尔和市长马姆达尼，感谢他们为梁杰财家人所做的一切：把国民警卫队扩展到更多车站，投入3.5亿美元安装新式闸机，以及增派警员进地铁。他说这些都是重要措施，但「我们必须做得更多」，并请三人都来支持他的法案：州众议会第A11222号、州参议会第S9938号。法案将赋予地区检察官更有力的执法工具，加重对公共交通上犯罪的刑罚；他的修正案让任何人无论年龄，在地铁上犯下暴力罪行都须承担责任。法案将以梁杰财的名字命名，叫「Jie Cai “Jacky” Liang Public Safety Bill」（梁杰财公共安全法案）。他请霍楚尔敦促州议会明年初通过。信中写道：「我们有责任为他，也为今晚每一位搭乘地铁回家的纽约人，确保这座城市是安全的。」",
    },
    sources: [
      {
        name: "侨报网",
        url: "https://www.qiaobaous.com/article/220307.html",
      },
    ],
  },
  {
    id: "we-are-jacky-org",
    date: "2026-12-18",
    category: "community",
    added: "2026-12-19T15:20:00-08:00",
    highlight: true,
    title: {
      en: "Jimmy Wu announces a We Are Jacky nonprofit",
      zh: "吴继明宣布筹组「We Are Jacky」公益机构",
    },
    body: {
      en: "In his closing words at the funeral, Jimmy Wu says he will work to found a nonprofit called We Are Jacky, to give families hit by violence what his own had to find for itself: lawyers, medical care, language help, counseling, someone to deal with the press, and money when it is needed. He says more than 120 gatherings were held in over 100 cities in a few weeks, and that the fundraiser took over 160,000 donations and passed $12 million; the money, he says, will be handled in the open and under professional supervision. He asks people with means, experience or heart to join him. “We are Jacky. We are one.”",
      zh: "葬礼上的闭幕词里，表弟吴继明说，他将推动成立一个叫“We Are Jacky”的非营利机构，为遭遇暴力和困境的人与家庭提供法律、医疗、语言、心理、媒体沟通以及必要时的经济援助。他说，短短几周里，100多座城市办了120多场悼念活动，募捐收到超过16万笔，总额超过1200万美元；这笔钱会公开、依法管理，接受专业监督。他请有能力、有经验、有爱心的人一起做。最后他说：We are Jacky. We are one.",
    },
    sources: [
      {
        name: "香港01",
        url: "https://www.hk01.com/%E5%8D%B3%E6%99%82%E4%B8%AD%E5%9C%8B/60423756/",
      },
      {
        name: "世界日报",
        url: "https://www.worldjournal.com/wj/story/121470/9949718",
      },
      {
        name: "澎湃新闻",
        url: "https://m.thepaper.cn/newsDetail_forward_34741977",
      },
    ],
    media: [
      {
        url: "https://www.worldjournal.com/wj/story/121470/9949718",
        date: "2026-12-18",
        titleZh: "世界日报：吴继明在告别式上宣布成立「We Are Jacky」",
      },
    ],
  },
  {
    id: "teen-released",
    date: "2026-12-17",
    category: "case",
    added: "2026-12-19T15:10:00-08:00",
    title: {
      en: "The 15-year-old is sent home to Connecticut",
      zh: "15岁被告获释，由母亲带回康州",
    },
    body: {
      en: "In Brooklyn Family Court on Thursday, Judge Raymi Ramseur-Usher sends the 15-year-old home to Stamford, Connecticut, with her mother, over the prosecutors’ objection. She goes out only with her mother or a guardian, attends school every day and on time, is monitored by Good Shepherd Services, and she and her family may not contact Jacky’s family. She is back in court on 11 January. Held since turning herself in on 2 December, she faces misdemeanors: attempted assault, menacing and fare evasion. City lawyers say the charges understate her part. The judge declined the city’s request for an order of protection, saying there was no past harassment. The 13-year-old did not appear; he stays in non-secure detention, charged with murder in the same court, where the maximum is 18 months.",
      zh: "周四，布鲁克林家事法庭法官 Raymi Ramseur-Usher 在检方反对下，准许15岁的女孩由母亲接回康涅狄格州 Stamford 的家。她外出必须有母亲或监护人陪同，每天按时上学，由 Good Shepherd Services 远程监管，她与家人不得接触梁杰财的家属。她1月11日再回法庭。她自12月2日投案后被羁押，面临的三项都是轻罪：伤害未遂、恐吓、逃票。市府律师说这些罪名低估了她的作用。法官还驳回了市府为梁家申请保护令的请求，说此前没有骚扰的前科。13岁被告没有出庭，留在非封闭式拘留场所，在家事法庭面临谋杀指控，最高刑18个月。",
    },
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
        name: "每日经济新闻",
        url: "https://nbd.com.cn/articles/2026-12-18/4681450.html",
      },
    ],
    media: [
      {
        url: "https://www.nbcnews.com/news/us-news/15-year-old-suspect-jacky-liangs-fatal-beating-released-rcna615170",
        date: "2026-12-17",
        titleZh: "NBC News：15岁被告获释",
      },
    ],
  },
  {
    id: "funeral-service",
    date: "2026-12-18",
    category: "life",
    added: "2026-12-17T03:10:00-08:00",
    highlight: true,
    title: {
      en: "Hundreds line the street as Jacky is buried",
      zh: "数百人夹道送别，梁杰财安葬斯塔滕岛",
    },
    body: {
      en: "Jacky is buried at Moravian Cemetery on Staten Island on Friday, after a public funeral at the Wan Shou funeral home on 13th Avenue that drew hundreds and camera crews from around the world. Buddhist monks lead the procession, and his 11-year-old son walks beside the coffin. Governor Kathy Hochul and Mayor Zohran Mamdani speak. His cousin Jimmy Wu, who lived with him for years, breaks down as he talks about 11- to 13-hour shifts that ended with his feet in a bucket of ice, and the Cantonese rice-roll truck they meant to open together. “Today we’re standing right here not because of hatred. Because of love,” he says. As the hearse pulls away the crowd chants “we are Jacky.” The family, NPR reports, will travel to China to tell his 75-year-old mother.",
      zh: "12月18日，梁杰财出殡，安葬在斯塔滕岛的海滨墓园（Moravian Cemetery）。公祭在布鲁克林13大道的万寿殡仪馆举行，来了几百人，门外是各地赶来的摄像机。僧人诵经引路，他11岁的儿子走在灵柩旁。州长霍楚尔和市长马姆达尼讲话。和他同住多年的表弟吴继明说到那些11到13个小时的班，收工后只想把脚泡进一桶冰里，又说到两个人原本要一起开的肠粉车，讲到哽咽。「我们今天站在这里，不是因为恨，是因为爱，」他说。灵车开走时，人群喊起“我们都是Jacky”。据 NPR 报道，家属之后要去中国，把这件事告诉他75岁的母亲。",
    },
    sources: [
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/post/jacky-liang-funeral-brooklyn-family-city-leaders-gather-mourn-subway-attack-victim/20174423/",
      },
      {
        name: "NPR",
        url: "https://www.npr.org/2026/12/18/nx-s1-6081493/hundreds-of-mourners-remember-jacky-liang-at-his-funeral-in-brooklyn",
      },
      {
        name: "澎湃新闻·中国侨网",
        url: "https://www.thepaper.cn/newsDetail_forward_34717826",
      },
      {
        name: "星岛环球网",
        url: "https://m.stnn.cc/detail/6b23893f8f9d2b19dd83ec25.html",
      },
      {
        name: "CNN",
        url: "https://www.cnn.com/2026/12/11/us/jacky-liang-brooklyn-chef-remembered-hnk",
      },
    ],
    media: [
      {
        url: "https://abc7ny.com/post/jacky-liang-funeral-brooklyn-family-city-leaders-gather-mourn-subway-attack-victim/20174423/",
        date: "2026-12-18",
        titleZh: "ABC7：梁杰财葬礼，家属与市府官员送别",
      },
      {
        url: "https://www.cnn.com/2026/12/11/us/jacky-liang-brooklyn-chef-remembered-hnk",
        date: "2026-12-11",
        titleZh: "CNN：想接儿子来美国的厨师梁杰财",
      },
    ],
  },
  {
    id: "nypd-subway-200",
    date: "2026-12-17",
    category: "officials",
    added: "2026-12-17T03:05:00-08:00",
    title: {
      en: "200 new officers reach the subways next week, not in February",
      zh: "200名新警提前下周进地铁",
    },
    body: {
      en: "The NYPD is bringing 200 officers into the subway next week instead of early February, when they were due to finish 18 months of field training, taking the Transit Bureau past 2,500 officers. The department also puts more than 915 officers a day into the system through overtime and transfers, including 100 added in late November. The move was announced as the Detectives’ Endowment Association rallied for a City Council proposal to add 580 permanent subway posts. Mayor Mamdani rejected it, saying he is confident in the budgeted headcount of 35,000 officers, the number that delivered the fewest murders, shootings and shooting victims in the city’s history over the first 11 months of the year.",
      zh: "纽约市警局把200名新警的入岗时间从明年2月初提前到下周。他们原本要完成18个月的外勤训练才能进交通分局，提前后交通分局警力将超过2500人。市警局还说，每天另有超过915名警员通过加班或调派投入地铁系统，其中100人是11月底加的。这一宣布当天，市警探员工会（Detectives’ Endowment Association）集会支持市议会一项提案，要求为地铁永久增设580个警察岗位。市长马姆达尼拒绝该提案，说他对3.5万人的预算编制警力有信心，并称正是这个编制在今年前11个月交出了本市史上最少的凶杀、枪击案和枪击受害者数字。",
    },
    sources: [
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/post/jacky-liang-killing-sparks-calls-more-nypd-officers-subway-safety-measures/20168113/",
      },
      {
        name: "Gothamist",
        url: "https://gothamist.com/news/feds-launch-crackdown-on-violent-crime-in-nyc-subways-targeting-repeat-offenders",
      },
    ],
  },
  {
    id: "federal-subway-crackdown",
    date: "2026-12-16",
    category: "officials",
    added: "2026-12-17T03:00:00-08:00",
    highlight: true,
    title: {
      en: "Federal prosecutors will take subway violence to federal court",
      zh: "联邦检方介入：地铁暴力案转联邦法院",
    },
    body: {
      en: "Federal prosecutors in Manhattan will review violent crimes in the subway for possible federal charges, under an initiative the FBI calls Operation Safe Passage. The U.S. attorney for the Southern District, Jamie McDonald, Police Commissioner Jessica Tisch and the FBI’s New York chief, James Barnacle, announced it on 16 December and said the focus is repeat offenders. Tisch said two-thirds of the 840 people arrested for major subway crimes this year had been arrested at least three times before. The same day, prosecutors brought federal charges against two men with felony records, Daniel Evans, 35, and Alvin Suber, 34, in separate subway attacks. The announcement follows Jacky’s death.",
      zh: "12月16日，联邦官员宣布，曼哈顿的联邦检察官将审查地铁暴力犯罪，视情况提起联邦指控，FBI称之为「安全通行行动」（Operation Safe Passage）。南区联邦检察官麦克唐纳、市警局长蒂施和FBI纽约负责人巴纳克尔说，重点是惯犯。蒂施说，今年因地铁重大犯罪被捕的840人中，三分之二此前至少被捕过三次。同一天，检方对两名有重罪前科的男子分别提起联邦指控。这一宣布发生在梁杰财遇害之后。",
    },
    sources: [
      {
        name: "Gothamist",
        url: "https://gothamist.com/news/feds-launch-crackdown-on-violent-crime-in-nyc-subways-targeting-repeat-offenders",
      },
      {
        name: "CNN",
        url: "https://www.cnn.com/2026/12/16/us/nyc-subway-attacks-federal-charges",
      },
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/story/federal-charges-filed-violent-subway-cases-including-hammer-attack/20168985/",
      },
      {
        name: "Fox News",
        url: "https://www.foxnews.com/us/fbi-targets-violent-repeat-offenders-nyc-subway-system-new-federal-crackdown",
      },
    ],
    media: [
      {
        url: "https://www.cnn.com/2026/12/16/us/nyc-subway-attacks-federal-charges",
        date: "2026-12-16",
        titleZh: "CNN：纽约地铁袭击案嫌疑人被联邦起诉",
      },
    ],
  },
  {
    id: "fundraiser-paused",
    date: "2026-12-13",
    category: "community",
    added: "2026-12-17T02:55:00-08:00",
    title: {
      en: "The fundraiser pauses at $12.3 million, then reopens",
      zh: "善款暂停又恢复：1230万美元之后",
    },
    body: {
      en: "Donations to the GoFundMe for Jacky’s family were paused on the evening of 12 December at $12,329,702, Newsweek reported; GoFundMe said Jacky’s cousin Jimmy Wu, who runs it, had paused it himself. In an update Wu said he was tired, had never handled money like this, and wanted experienced people to help manage it legally and transparently. He said he had heard the calls to reopen and to set up a foundation in Jacky’s name for other victims, and asked for time to bury his cousin first. “Pausing donations does not mean we have stopped moving forward,” he wrote. Donations resumed; on 17 December the page showed $12,743,258 from 163,785 donors.",
      zh: "据《新闻周刊》报道，12月12日晚，为梁杰财家人设立的 GoFundMe 募捐暂停，页面显示金额为 12,329,702 美元；GoFundMe 证实是发起人、梁杰财的表弟吴继明（Jimmy Wu）自己暂停的。吴继明在更新中说，他累了，从没管过这么大一笔钱，希望有经验的人帮忙依法、透明地管理。他说听到了大家要求重新开放捐款、以及以 Jacky 之名设立基金会帮助其他受害者的建议，但请他先有时间安葬表弟。「暂停捐款不等于我们停止往前走，」他写道。捐款随后恢复。12月17日，页面显示已筹得 12,743,258 美元，共 163,785 人捐款。",
    },
    sources: [
      {
        name: "Newsweek",
        url: "https://www.newsweek.com/jacky-liang-gofundme-donations-paused-rallies-nationwide-12820267",
      },
      {
        name: "GoFundMe",
        url: "https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway",
      },
    ],
  },
  {
    id: "new-lawyers",
    date: "2026-12-15",
    category: "case",
    added: "2026-12-15T09:40:00-08:00",
    title: {
      en: "The family changes lawyers",
      zh: "家属更换律师",
    },
    body: {
      en: "The family has a new legal team. Hugh Mo’s firm, the Mo Firm, now represents them, and Mo confirmed to the World Journal on 14 December that he is working without a fee and that his firm is the family’s only pro bono counsel. The team that had spoken for them since the first week, brought in through The Asian American Foundation, has stepped aside. Mo said the family wanted a lawyer who had been a prosecutor and a deputy police commissioner, with years of criminal trials behind him, and a Chinese-American lawyer with the standing to speak for them in public. Born in Shanghai, he came to the United States at nine and grew up on the Lower East Side. He was an assistant district attorney in Manhattan, where he mentored a young colleague named Sonia Sotomayor, then in 1984 became the first Asian American deputy commissioner of the NYPD, in charge of departmental trials. He went into private practice in 1988 and founded his firm in 1994. He would not say why the earlier lawyers left. Jennifer Wu had not answered the paper’s questions by then.",
      zh: "家属换了律师。莫虎律师事务所现在代表梁家。莫虎12月14日向世界日报证实，他不收费，他的事务所是目前梁家唯一提供公益法律服务的团队。此前从第一周起代表家属发声的团队已经退出，那支团队是经亚裔美国人基金会（TAAF）牵线来的。莫虎说，家属需要一位有刑事案件经验的律师，当过检察官、当过警察局副局长、庭上打过很多年官司，也需要一位有声望、能代表家属对外发言的华裔律师。莫虎出生在上海，九岁来美，在曼哈顿下东城长大。他在曼哈顿地区检察官办公室做过助理检察官，带过一位年轻同事，那人后来成了最高法院大法官索托马约尔。1984年，他出任纽约市公安局副局长，主管警局内部纪律审判，是担任这一职务的第一位亚裔。1988年离开警界执业，1994年创办自己的事务所。他没有说前任律师为什么退出。到截稿时，吴珍妮还没有回复报社的询问。",
    },
    sources: [
      {
        name: "世界日报",
        url: "https://www.worldjournal.com/wj/story/121172/9940714",
      },
      {
        name: "The New York Sun",
        url: "https://www.nysun.com/article/liangs-family-enlists-heavyweight-new-york-prosecutor-to-win-justice-for-jacky",
      },
      {
        name: "AABANY",
        url: "https://blog.aabany.org/2025/01/16/hugh-h-mo-legal-trailblazer-and-community-advocate/",
      },
    ],
  },
  {
    id: "national-compact-violent-crime",
    date: "2026-12-10",
    category: "officials",
    added: "2026-12-12T01:30:00-08:00",
    highlight: true,
    title: {
      en: "Trump signs an order built on this case",
      zh: "特朗普签署行政令，把本案搬上全国议程",
    },
    body: {
      en: "President Trump signs an executive order establishing a “National Compact to Defeat Violent Crime”, and names Jacky in the speech at the FBI National Academy graduation. The order tells the attorney general to draft model state law within 45 days: 30 years to life, or life without parole, for serious violent felonies; pretrial detention for repeat felons; civil penalties for officials and judges judged too lenient; and trying minors as adults for serious violent crime. States that join get priority for federal grants and deployments. The order cannot change this case: the youngest defendant was 12, so New York law keeps him in Family Court, where the initial maximum is 18 months.",
      zh: "12月10日，特朗普在FBI国家学院毕业典礼上签署行政令，设立「击败暴力犯罪全国公约」，讲话中提到梁杰财。行政令要求司法部长在45天内起草示范州法：严重暴力重罪最低30年至终身、或终身不得假释；多次重罪者审前羁押；对「过度宽纵」的官员和法官施加民事处罚；未成年人犯严重暴力罪按成人起诉。加入公约的州可优先获得联邦拨款和警力部署。这份行政令不改变本案：最年幼的被告作案时12岁，纽约州法使其只能留在家事法院，初步最高刑18个月。",
    },
    sources: [
      {
        name: "White House fact sheet",
        url: "https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-establishes-the-national-compact-to-defeat-violent-crime/",
      },
      {
        name: "TIME",
        url: "https://time.com/article/2026/12/11/donald-trump-executive-order-compact-states-violent-crimes-youth-adults-jacky-liang/",
      },
      {
        name: "Stateline",
        url: "https://stateline.org/2026/12/11/trump-pushes-states-to-adopt-tougher-criminal-penalties-prosecute-more-minors-as-adults/",
      },
      {
        name: "New York Post",
        url: "https://nypost.com/2026/12/10/us-news/trump-rips-into-nys-juvenile-laws-after-killing-of-jacky-liang-calls-for-life-sentences/",
      },
    ],
    media: [
      {
        url: "https://nypost.com/2026/12/10/us-news/trump-rips-into-nys-juvenile-laws-after-killing-of-jacky-liang-calls-for-life-sentences/",
        date: "2026-12-10",
        titleZh: "《纽约邮报》：特朗普谈梁杰财案与纽约州少年法",
      },
    ],
  },
  {
    id: "video-before-attack",
    date: "2026-12-11",
    category: "case",
    added: "2026-12-11T10:40:00-08:00",
    title: {
      en: "The minutes before the attack, on video",
      zh: "事发前车厢内的画面",
    },
    body: {
      en: "A friend of the three teenagers recorded the two minutes before any of it started, and the New York Post published the video on 11 December. On the D train that night they laugh and shout about a sex act, at each other and at a passenger, and the two boys pin the girl against the doors. Then the youngest, 12 at the time, walks down the car to Jacky, who is sitting with his shift behind him, and knocks the cap off his head. Jacky hits back, pushes the girl into a seat, and when the doors open he runs out onto the platform. The boys go after him. The audio keeps running through the beating. “He’s dying,” a voice says behind the camera. “He’s cooked.” “We have to go.” It is the first time the public has seen how this began, and it sits against the 13-year-old’s lawyer’s claim that Jacky started it. All three are charged. None has been convicted.",
      zh: "视频是三名青少年的一个朋友拍的，拍的是事情闹起来之前的那两分钟，《纽约邮报》12月11日把它发了出来。那天晚上的 D 线车厢里，三个人大声说着下流话，冲彼此，也冲一个乘客，两个男孩把15岁的女孩挤在车门上。然后，当时12岁的男孩沿着车厢走到梁杰财面前，打掉了他头上的帽子。那天他刚下班，人坐着。梁杰财还手，把女孩推到座位上，车门一开就冲了出去。两个男孩追了下去。录音一直响到殴打开始：镜头后面有人说“他要死了”，有人接“他完了”，还有人喊“我们得走”。这是外界第一次看到事情是怎么开始的。此前13岁被告的律师说，是梁杰财先动的手。三个人都被起诉了，还没有人定罪。",
    },
    sources: [
      {
        name: "New York Post",
        url: "https://nypost.com/2026/12/11/us-news/repulsive-video-shows-vile-behavior-of-teens-charged-in-jacky-liang-murder-moments-before-horrific-attack/",
      },
    ],
    media: [
      {
        url: "https://www.youtube.com/watch?v=ZiAquhiTNGA",
        date: "2026-12-11",
        titleZh: "《纽约邮报》独家：施暴前车厢内的言行",
      },
      {
        url: "https://nypost.com/2026/12/11/us-news/repulsive-video-shows-vile-behavior-of-teens-charged-in-jacky-liang-murder-moments-before-horrific-attack/",
        date: "2026-12-11",
        titleZh: "《纽约邮报》独家：三名被告施暴前在车厢内的言行（含视频）",
      },
    ],
  },
  {
    id: "courtroom-video",
    date: "2026-12-10",
    category: "community",
    added: "2026-12-10T02:30:00-08:00",
    title: {
      en: "The courtroom video that became China’s top search",
      zh: "庭上的画面，在中国成为热搜第一",
    },
    body: {
      en: "By 9 and 10 December the footage from the 7 December Family Court hearing is the most-searched subject in China. On it the 13-year-old sits in the courtroom looking at his phone. The 15-year-old comes in smiling and waves to relatives in the gallery. After the hearing her mother takes a swing at a reporter outside. Both are charged. Neither has been convicted.",
      zh: "12月7日家事法院庭上的那段画面，到12月9日、10日成了中国搜索量第一的话题。画面里，13岁被告坐在庭上，低头看手机。15岁少女笑着走进法庭，向旁听席上的家人挥手。散庭后，她母亲在法院外对一名记者挥了拳。两人都被起诉，都还没有定罪。",
    },
    sources: [
      {
        name: "澎湃新闻",
        url: "https://www.thepaper.cn/newsDetail_forward_34659343",
      },
      {
        name: "上观新闻",
        url: "https://www.jfdaily.com/sgh/detail?id=4109185",
      },
      {
        name: "CBS New York",
        url: "https://www.cbsnews.com/newyork/news/nyc-subway-attack-family-court-hearing/",
      },
    ],
    media: [
      { url: "https://www.cbsnews.com/newyork/news/nyc-subway-attack-family-court-hearing/", date: "2026-12-10" },
    ],
  },
  {
    id: "federal-review",
    date: "2026-12-10",
    category: "officials",
    added: "2026-12-10T01:40:00-08:00",
    title: {
      en: "A federal review is requested, and a “Jacky’s Law” proposed",
      zh: "有人要求联邦介入，也有人提出“梁杰财法案”",
    },
    body: {
      en: "Rep. Nicole Malliotakis writes to the U.S. Attorney for the Eastern District of New York asking the Justice Department and the FBI to open an independent review, and to see whether federal hate-crime law, or federal law on violence against people on public transit, supports charges. In Chinatown, the Greater Chinatown Community Association and local Democratic leaders propose a “Jacky’s Law”: more officers on the system, and changes to bail and juvenile justice. One Republican congresswoman, Nancy Mace, calls for the death penalty for the 17-year-old; neither New York nor federal law allows that for a minor.",
      zh: "联邦众议员马利奥塔基斯（Nicole Malliotakis）致函纽约东区联邦检察官，要求司法部与联邦调查局展开独立调查，并研究能否依联邦仇恨犯罪法，或依联邦关于公共交通上针对个人暴力的法律提出指控。在华埠，大华埠民权联盟与当地民主党领袖提出“梁杰财法案”：增派警力，并改革保释与青少年司法制度。共和党众议员南希·梅斯则主张对17岁被告判处死刑，但纽约州和联邦法律都不允许对未成年人判死刑。",
    },
    sources: [
      {
        name: "新唐人",
        url: "https://www.ntdtv.com/gb/2026/12/10/a104157841.html",
      },
      {
        name: "世界日报",
        url: "https://www.worldjournal.com/wj/story/121381/9928842",
      },
      {
        name: "BRTV新闻",
        url: "https://c.m.163.com/news/a/LDPG0GN70514AM4I.html",
      },
    ],
  },
  {
    id: "prior-record",
    date: "2026-12-09",
    category: "case",
    added: "2026-12-09T14:20:00-08:00",
    title: {
      en: "What was already on the 17-year-old’s record",
      zh: "17岁被告此前的记录",
    },
    body: {
      en: "Law-enforcement sources told the New York Post on 9 December that the 17-year-old charged with Jacky’s murder had already amassed a record of more than half a dozen violent crimes before this attack; HK01, citing US reports, describes them as assault, robbery and illegal gun possession. Because he was a minor at the time, those cases went through Family Court and the files are sealed, so the details cannot be checked against court documents. ABC7 reported the same day that all three defendants had prior arrests. None of this is a finding in this case: he is charged, not convicted, and the presumption of innocence still applies.",
      zh: "12月9日，《纽约邮报》引述执法部门消息人士称，被控谋杀梁杰财的17岁被告在此案之前，已有六起以上暴力犯罪的记录；香港01引述美国媒体报道，这些案件涉及伤害、抢劫和非法持枪。由于他当时尚未成年，案件都走家事法院程序，档案已经封存，细节无法与法院文件核对。ABC7同日报道说，三名被告此前都曾被逮捕。需要说清楚：这些都不是本案的认定。他目前只是被起诉，并未定罪，仍适用无罪推定。",
    },
    sources: [
      {
        name: "New York Post",
        url: "https://nypost.com/2026/12/09/us-news/inside-the-violent-past-of-nyc-teen-accused-in-jacky-liangs-murder/",
      },
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/story/jacky-liang-killing-teen-suspects-have-history-nyc-arrests/20137308/",
      },
      {
        name: "HK01",
        url: "https://www.hk01.com/%E5%8D%B3%E6%99%82%E5%9C%8B%E9%9A%9B/60420159/%E6%A2%81%E5%82%91%E8%B2%A1%E6%A1%88-%E7%BE%8E%E5%AA%92-17%E6%AD%B2%E7%96%91%E7%8A%AF%E6%9B%BE2%E5%B9%B46%E5%BA%A6%E6%B6%89%E6%9A%B4%E5%8A%9B%E6%A1%88-%E6%B6%B5%E5%82%B7%E4%BA%BA%E6%90%B6%E5%8A%AB%E9%9D%9E%E6%B3%95%E6%8C%81%E6%A7%8D",
      },
    ],
    media: [
      {
        url: "https://nypost.com/2026/12/09/us-news/inside-the-violent-past-of-nyc-teen-accused-in-jacky-liangs-murder/",
        date: "2026-12-09",
      },
    ],
  },
  {
    id: "resting-place",
    date: "2026-12-09",
    category: "life",
    highlight: true,
    added: "2026-12-09T08:10:00-08:00",
    title: {
      en: "Where he is resting, and what the family asks",
      zh: "停灵之处，以及家属的请求",
    },
    body: {
      en: "Jacky is resting at the Wan Shou funeral home on 13th Avenue in Bay Ridge, Brooklyn. The family has asked for quiet rather than visitors, and through officials in Enping they have said please do not come to offer condolences in person. They also want his 75-year-old mother kept from the news as long as possible. CNN reported on 7 December, citing a family spokesperson, that the funeral is set for 18 December.",
      zh: "梁杰财的遗体停放在布碌仑湾脊区十三大道的万寿殡仪馆。家属希望安静，不被打扰，也通过老家恩平的部门说过：请大家不要前来慰问。他们还希望暂时瞒着他75岁的母亲。CNN 12月7日引述家属发言人说，葬礼定在12月18日。",
    },
    sources: [
      {
        name: "CNN",
        url: "https://www.cnn.com/2026/12/07/us/liang-jie-cai-death-what-we-know",
      },
      {
        name: "侨报",
        url: "https://www.qiaobaous.com/article/219783.html",
      },
      {
        name: "星岛日报",
        url: "https://www.singtaousa.com/2026/12/09/news/usa/liang-jiecai-funeral-fundraising/",
      },
      {
        name: "凤凰视频",
        url: "https://v.ifeng.com/c/8yiZhEPqazA",
      },
      {
        name: "南方+",
        url: "https://static.nfnews.com/content/202612/10/c13069238.html",
      },
      {
        name: "九派新闻",
        url: "https://www.sina.cn/news/detail/5373935618624426.html",
      },
    ],
    media: [
      {
        url: "https://www.singtaousa.com/2026/12/09/news/usa/liang-jiecai-funeral-fundraising/",
        date: "2026-12-09",
        titleZh: "《星岛日报》：梁杰财葬礼与筹款",
      },
    ],
  },
  {
    id: "national-jacky-liang-day",
    date: "2026-12-12",
    category: "community",
    highlight: true,
    added: "2026-12-13T03:35:00-08:00",
    title: {
      en: "National Jacky Liang Day: rallies in more than 100 cities",
      zh: "全美梁杰财纪念日：上百座城市同步集会",
    },
    body: {
      en: "Saturday is National Jacky Liang Day: by the organizers’ count, more than 100 cities hold rallies, vigils and memorials. In Brooklyn thousands fill the corner outside the station where Jacky was beaten, and a few hundred walk on to City Hall; in Bellevue, Washington, 100 local groups turn out; Seattle holds a second gathering for elders who cannot travel; in Harlem the Rev. Al Sharpton and Rep. Grace Meng join the crowd. Jimmy Wu thanks them with the image of chopsticks: one breaks, twenty held together do not.",
      zh: "周六是“全美梁杰财纪念日”。按主办方统计，上百座城市举行了集会、守夜和悼念。布鲁克林数千人聚在他被打的站外，几百人随后走到市政厅；华盛顿州贝尔维尤有100个本地团体参加；西雅图另办一场，方便走不动的长者；哈林区夏普顿牧师和国会议员孟昭文到场。吴继明用筷子向大家致谢：一根容易断，二十根绑在一起就断不了。",
    },
    sources: [
      {
        name: "NBC New York",
        url: "https://www.nbcnewyork.com/news/local/brooklyn-vigil-draws-thousands-demanding-justice-for-jacky-liang/6584340/",
      },
      {
        name: "FOX 13 Seattle",
        url: "https://www.fox13seattle.com/news/rally-bellevue-seattle-jacky-liang",
      },
      {
        name: "United Chinese Americans",
        url: "https://ucausa.org/national-rally",
      },
    ],
    media: [
      {
        url: "https://www.fox13seattle.com/news/rally-bellevue-seattle-jacky-liang",
        date: "2026-12-12",
        titleZh: "西雅图贝尔维尤：数千人上街，为梁杰财讨公道",
      },
      {
        url: "https://www.nbcnewyork.com/news/local/brooklyn-vigil-draws-thousands-demanding-justice-for-jacky-liang/6584340/",
        date: "2026-12-12",
        titleZh: "布鲁克林守夜：数千人到场，家属在遇袭站台诵经",
      },
    ],
  },
  {
    id: "platform-rite",
    date: "2026-12-12",
    category: "life",
    added: "2026-12-13T03:30:00-08:00",
    title: {
      en: "Monks, joss paper and his son, on the platform where he died",
      zh: "在遇袭的站台上诵经、烧纸，儿子被搀扶着到场",
    },
    body: {
      en: "While the vigil goes on outside, the family goes down to the platform. Jacky’s photograph, framed in black and white, leans against the wall with white chrysanthemums, oranges and incense in front of it, and monks in robes chant over it with a wooden fish and a small bell. His cousin Jimmy Wu crouches to burn a bundle of yellow joss paper, the paper clothes and money that Chinese custom sends with the dead. An aunt is helped down the stairs, her legs giving way, and another woman kneels at the place where Jacky fell and cries. His 11-year-old son is walked to the site between two people. Earlier that day a family representative had said the boy had not been told that his father was dead. Since 25 November people have left flowers, candles, drawings and photographs along the platform, with boxes of roast-meat rice and the takeaway menus of the two restaurants where he cooked.",
      zh: "站外的守夜还在继续，家人走进了站台。梁杰财的黑白遗照靠在墙边，前面摆着白菊花、橙子和香烛，法师披着袈裟，敲木鱼、打引磬，在遗照前诵经。表弟吴继明蹲下来，点着一叠黄色衣纸。按中国人的规矩，这是给逝者带去的衣裳和钱。一位阿姨双腿发软，被人搀着走下楼梯。另一位女亲属跪在他倒下的地方，哭得出不了声。11岁的儿子由两个人牵着走到悼念的地方。当天早些时候，家属还说孩子不知道父亲已经走了。从11月25日起，站台上一直有人放下鲜花、蜡烛、画像和照片，还有几盒烧味饭，和他做过事的两家餐馆的外卖餐牌。",
    },
    sources: [
      {
        name: "香港01",
        url: "https://www.hk01.com/%E5%8D%B3%E6%99%82%E4%B8%AD%E5%9C%8B/60421406/",
      },
      {
        name: "香港01",
        url: "https://global.hk01.com/%E5%8D%B3%E6%99%82%E4%B8%AD%E5%9C%8B/60421367/",
      },
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/post/family-jacky-liang-attends-candlelight-vigil-subway-station-where-he-was-attacked/20154075/",
      },
    ],
    media: [
      {
        url: "https://global.hk01.com/%E5%8D%B3%E6%99%82%E4%B8%AD%E5%9C%8B/60421367/",
        date: "2026-12-13",
        titleZh: "追思会影片：11岁儿子由两人搀扶到场，亲属跪地痛哭",
      },
      {
        url: "https://www.hk01.com/%E5%8D%B3%E6%99%82%E4%B8%AD%E5%9C%8B/60421406/",
        date: "2026-12-13",
        titleZh: "出事月台办佛教仪式：法师诵经，表弟焚衣纸送别",
      },
      {
        url: "https://abc7ny.com/post/family-jacky-liang-attends-candlelight-vigil-subway-station-where-he-was-attacked/20154075/",
        date: "2026-12-12",
        titleZh: "家属到遇袭的地铁站参加烛光守夜",
      },
    ],
  },
  {
    id: "arraignment",
    date: "2026-12-14",
    category: "case",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "The 17-year-old is arraigned on the murder charge; his case stays in adult court",
      zh: "17岁被告提审，案件留在成人法院",
    },
    body: {
      en: "In the Youth Part of Brooklyn Supreme Court on Monday, Naizaya Gaddist, 17, pleads not guilty to the upgraded murder charge through his lawyer, Andrew Friedman, and waives the public reading of the indictment. Judge Craig Walker turns down the defense request to move the case to Family Court. Gaddist stays in adult court, where a murder conviction can bring life in prison. District Attorney Eric Gonzalez calls the ruling a big victory for the family. He is held without bail and due back in court on 8 February 2027. In a Family Court hearing the same day, Robert Marinelli, the lawyer for the 15-year-old, argues that Jacky escalated the confrontation; the judge orders her to remain in custody.",
      zh: "周一，17岁的 Naizaya Gaddist 在布鲁克林最高法院青少年庭由律师 Andrew Friedman 代为出庭，对升级后的谋杀指控作无罪答辩，并放弃当庭宣读起诉书。法官 Craig Walker 驳回了辩方移交家事法庭的申请。Gaddist 留在成人法院受审，谋杀罪一旦成立，最高可判终身监禁。地区检察官冈萨雷斯称这是家属的一场大胜利。他不得保释，下次出庭为2027年2月8日。同一天的家事法庭上，15岁被告的律师 Robert Marinelli 称是梁杰财把冲突升级；法官裁定她继续羁押。",
    },
    sources: [
      {
        name: "CNN",
        url: "https://www.cnn.com/2026/12/14/us/jacky-liang-case-whats-next",
      },
      {
        name: "New York Post",
        url: "https://nypost.com/2026/12/14/us-news/jacky-liang-subway-murder-suspect-17-tries-passing-the-buck-to-younger-pal/",
      },
      {
        name: "NBC New York",
        url: "https://www.nbcnewyork.com/news/local/charges-in-chefs-nyc-subway-beating-death-upgraded-to-murder-as-outrage-mounts/6580631/",
      },
    ],
  },
  {
    id: "family-court-dec10",
    date: "2026-12-10",
    category: "case",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Family Court date for the 13- and 15-year-old",
      zh: "13岁与15岁被告的家事法庭开庭日",
    },
    body: {
      en: "The younger boy and the girl are due back in Brooklyn Family Court. Family Court proceedings are confidential under state law, so outcomes may not be made public right away.",
      zh: "两名较年幼的被告将重返布鲁克林家事法庭。根据州法律，家事法庭程序保密，因此结果可能不会立即公开。",
    },
    sources: [
      {
        name: "NBC New York",
        url: "https://www.nbcnewyork.com/news/local/charges-in-chefs-nyc-subway-beating-death-upgraded-to-murder-as-outrage-mounts/6580631/",
      },
      {
        name: "The Straits Times / AP",
        url: "https://www.straitstimes.com/world/united-states/17-year-old-boy-indicted-on-murder-charges-in-the-chinese-chefs-new-york-subway-beating-death",
      },
    ],
    media: [
      {
        url: "https://www.nbcnewyork.com/news/local/charges-in-chefs-nyc-subway-beating-death-upgraded-to-murder-as-outrage-mounts/6580631/",
        date: "2026-12-10",
      },
    ],
  },
  {
    id: "subway-security",
    date: "2026-12-08",
    category: "officials",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "More National Guard and police in the subway",
      zh: "地铁增派国民警卫队和警力",
    },
    body: {
      en: "Governor Kathy Hochul says the National Guard will expand to more than 200 subway stations through at least the holiday season. Mayor Mamdani says the NYPD has added 100 officers a day to the subway since Jacky’s death.",
      zh: "州长凯西·霍楚尔表示，国民警卫队的部署将扩大到200多个地铁站，至少持续到节日期间。曼达尼市长表示，自梁杰财遇害以来，纽约市警察局每天在地铁增派100名警员。",
    },
    sources: [
      {
        name: "BBC",
        url: "https://www.bbc.com/news/articles/cj5y175vxe9ko",
      },
    ],
  },
  {
    id: "house-moment-of-silence",
    date: "2026-12-08",
    category: "officials",
    highlight: true,
    added: "2026-12-08T21:00:00-08:00",
    title: {
      en: "U.S. House holds a moment of silence",
      zh: "美国众议院为梁杰财默哀",
    },
    body: {
      en: "Rep. Grace Meng, chair of the Congressional Asian Pacific American Caucus, leads a bipartisan moment of silence for Jacky on the House floor. The chairs of the Asian, Black and Hispanic caucuses issue a joint statement calling for justice and rejecting attempts to divide communities.",
      zh: "国会亚太裔美国人核心小组主席孟昭文在众议院议事厅主持跨党派默哀，悼念梁杰财。亚裔、非裔和拉丁裔国会核心小组主席发表联合声明，呼吁伸张正义，并反对分化各族裔社区。",
    },
    sources: [
      {
        name: "CAPAC",
        url: "https://capac.house.gov/press-release/chair-meng-leads-moment-silence-honoring-life-jacky-liang",
      },
      {
        name: "CNN",
        url: "https://www.cnn.com/2026/12/08/politics/video/liang-jie-cai-jacky-chef-subway-attack-silence-vrtc",
      },
    ],
    media: [
      {
        url: "https://www.youtube.com/watch?v=06-zzBf0354",
        date: "2026-12-08",
        titleZh: "C-SPAN：众议院为梁杰财默哀",
      },
    ],
  },
  {
    id: "fundraiser-8m",
    date: "2026-12-10",
    category: "community",
    added: "2026-12-10T02:10:00-08:00",
    title: {
      en: "The family fundraiser passes $11 million, the largest on GoFundMe this year",
      zh: "家属筹款突破1100万美元，成为GoFundMe今年最大的一笔",
    },
    body: {
      en: "The GoFundMe started by Jacky’s cousin, Jiming Wu, stands at $11,129,620 on the morning of 10 December, from more than 130,000 donations, against a goal raised to $12.1 million. Reporters call it the largest campaign on GoFundMe this year. The money is for his wife, his 11-year-old son and his 75-year-old mother: medical, travel and funeral costs, and living expenses. The total changes hourly; the fundraiser page has the current amount.",
      zh: "梁杰财的表弟吴集明发起的GoFundMe，12月10日上午显示为11,129,620美元，捐款超过13万笔，目标已上调至1210万美元；有记者称它已是GoFundMe今年规模最大的一笔筹款。善款用于他的妻子、11岁儿子和75岁母亲，支付医疗、旅行、葬礼和生活费用。金额每小时都在变，请以筹款页面为准。",
    },
    sources: [
      {
        name: "澎湃新闻／江门日报",
        url: "https://www.thepaper.cn/newsDetail_forward_34663110",
      },
      {
        name: "大纪元",
        url: "https://www.epochtimes.com/gb/26/12/9/n14904102.htm",
      },
      {
        name: "GoFundMe",
        url: GOFUNDME_URL,
      },
    ],
    media: [
      {
        url: "https://x.com/gofundme/status/2129928757917995429",
        date: "2026-12-07",
        titleZh:
          "梁杰财是布鲁克林一家粤菜馆的厨师长，为养家每天工作11小时。上月，他在下班回家途中在地铁上遭到袭击，脑部受到严重损伤。九天后，他去世了。",
      },
      {
        url: "https://x.com/JacksonWang852/status/2130219309796659244",
        date: "2026-12-08",
        titleZh: "愿他安息。没有人应该遭受这样的暴力。不要仇恨，不要报复。更多的爱与公义。",
      },
    ],
  },
  {
    id: "murder-indictment",
    date: "2026-12-07",
    category: "case",
    highlight: true,
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Grand jury indicts the 17-year-old for murder",
      zh: "大陪审团以谋杀罪起诉17岁被告",
    },
    body: {
      en: "A grand jury upgrades the charges against the 17-year-old to second-degree murder, first-degree manslaughter, second-degree attempted murder, first-degree assault and related offenses. He will be prosecuted in adult court, where second-degree murder carries a maximum of 25 years to life. An indictment is an accusation, not proof of guilt.",
      zh: "大陪审团将17岁被告的罪名升级为二级谋杀、一级过失杀人、二级谋杀未遂、一级袭击及相关罪名。他将在成人法院受审，二级谋杀罪最高可判25年至终身监禁。起诉只是指控，并不代表有罪。",
    },
    sources: [
      {
        name: "AP via PBS",
        url: "https://www.pbs.org/newshour/nation/deadly-new-york-subway-beating-sparks-a-protest-from-china",
      },
      {
        name: "NBC News",
        url: "https://www.nbcnews.com/news/us-news/charges-17-year-old-subway-attack-brooklyn-chef-upgraded-murder-rcna613351",
      },
    ],
    media: [
      {
        url: "https://www.pbs.org/newshour/nation/deadly-new-york-subway-beating-sparks-a-protest-from-china",
        date: "2026-12-07",
      },
    ],
  },
  {
    id: "family-court-dec7",
    date: "2026-12-07",
    category: "case",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Youngest suspect faces a murder petition in Family Court",
      zh: "最年幼的被告在家事法庭面临谋杀指控",
    },
    body: {
      en: "The boy, who was 12 at the time of the attack and turned 13 on December 3, is charged in Family Court with a top count of second-degree murder and enters a denial through his lawyer. The judge denies the city’s request to move him to a secure facility, so he stays in non-secure ACS custody. A first placement is capped at about 18 months, but ACS can ask each year to keep him until age 21. The hearing also disclosed two other open cases against him, one of them attempted murder in a separate assault. The 15-year-old girl’s charges are reduced to attempted assault, theft of services and menacing; police say she took part in the confrontation on the train but not the beating on the platform. The judge denies her lawyer’s request to release her to her mother. Both are due back on December 10. An indictment or petition is an accusation, not proof of guilt.",
      zh: "这名男孩案发时12岁，12月3日满13岁。他在家事法庭被控以二级谋杀为首的罪名，并通过律师否认指控。法官驳回市府将他转至封闭式羁押的请求，他继续由儿童服务局（ACS）非封闭式看管。首次安置上限约为18个月，但ACS可逐年申请，直至其年满21岁。庭审同时披露他另有两宗未结案件，其中一宗涉及另一起袭击中的谋杀未遂。15岁女孩的指控降为企图袭击、逃票（盗用服务）和恐吓；警方称她参与了列车上的冲突，但没有参与站台上的殴打。法官驳回律师要求将她交由母亲看管的申请。两人定于12月10日再出庭。起诉或呈请只是指控，并不代表有罪。",
    },
    sources: [
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/post/youngest-suspect-jacky-liang-killing-appear-family-court-outrage-grows/20127441/",
      },
      {
        name: "CBS New York",
        url: "https://www.cbsnews.com/newyork/news/nyc-subway-attack-family-court-hearing/",
      },
      {
        name: "TIME",
        url: "https://time.com/article/2026/12/08/jacky-liang-subway-killing-calls-for-harsh-punishment-trump-china-minors-crime-asian-violence/",
      },
      {
        name: "NBC News",
        url: "https://www.nbcnews.com/news/us-news/charges-17-year-old-subway-attack-brooklyn-chef-upgraded-murder-rcna613351",
      },
      {
        name: "Fox News",
        url: "https://www.foxnews.com/us/13-year-old-suspect-jacky-liang-brooklyn-subway-beating-2-other-open-cases",
      },
    ],
    media: [
      {
        url: "https://www.youtube.com/watch?v=KDlT455dMhI",
        date: "2026-12-07",
        titleZh: "家属律师谈布鲁克林地铁袭击案中起诉未成年人的法律难题",
      },
      {
        url: "https://www.foxnews.com/us/13-year-old-suspect-jacky-liang-brooklyn-subway-beating-2-other-open-cases",
        date: "2026-12-07",
        titleZh: "13岁被告另有两宗未结案件：康尼岛木板路袭击、殴打女同学",
      },
    ],
  },
  {
    id: "china-protest",
    date: "2026-12-07",
    category: "officials",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "China’s government lodges a protest",
      zh: "中国政府提出交涉",
    },
    body: {
      en: "Foreign Ministry spokesperson Mao Ning says China’s consulate in New York has filed a protest with U.S. authorities and will assist Jacky’s family, and asks that the case be handled fairly under the law.",
      zh: "外交部发言人毛宁表示，中国驻纽约总领馆已向美方提出交涉，并将为梁杰财的家属提供协助，希望此案依法得到公正处理。",
    },
    sources: [
      {
        name: "AP via PBS",
        url: "https://www.pbs.org/newshour/nation/deadly-new-york-subway-beating-sparks-a-protest-from-china",
      },
    ],
  },
  {
    id: "federal-review-request",
    date: "2026-12-07",
    category: "officials",
    added: "2026-12-08T21:00:00-08:00",
    title: {
      en: "Congresswoman asks for a federal investigation",
      zh: "国会议员要求联邦调查",
    },
    body: {
      en: "Rep. Nicole Malliotakis writes to U.S. Attorney Joseph Nocella Jr. asking federal prosecutors to examine whether federal charges, including hate-crime or mass-transit violence charges, are warranted. No federal investigation has been announced.",
      zh: "联邦众议员马利奥塔基斯（Nicole Malliotakis）致信联邦检察官诺塞拉（Joseph Nocella Jr.），要求联邦检方审查是否应以仇恨犯罪或公共交通暴力等联邦罪名起诉。联邦方面尚未宣布任何调查。",
    },
    sources: [
      {
        name: "Rep. Malliotakis",
        url: "https://malliotakis.house.gov/media/press-releases/malliotakis-calls-federal-charges-against-jie-cai-liangs-attackers-his-murder",
      },
      {
        name: "TIME",
        url: "https://time.com/article/2026/12/08/jacky-liang-subway-killing-calls-for-harsh-punishment-trump-china-minors-crime-asian-violence/",
      },
    ],
  },
  {
    id: "trump-remarks",
    date: "2026-12-07",
    category: "officials",
    added: "2026-12-08T21:00:00-08:00",
    title: {
      en: "Trump calls for a harsher penalty and offers federal help",
      zh: "特朗普呼吁加重惩罚并表示愿提供联邦协助",
    },
    body: {
      en: "President Trump says the youngest suspect “should pay a much bigger price.” On Truth Social he says his administration stands ready to help New York City fight crime. Mayor Mamdani does not respond publicly to the offer.",
      zh: "特朗普总统表示，年龄最小的嫌疑人“应付出大得多的代价”。他在Truth Social上称，联邦政府随时准备协助纽约市打击犯罪。马姆达尼市长未公开回应这一提议。",
    },
    sources: [
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/post/youngest-suspect-jacky-liang-killing-appear-family-court-outrage-grows/20127441/",
      },
      {
        name: "TIME",
        url: "https://time.com/article/2026/12/08/jacky-liang-subway-killing-calls-for-harsh-punishment-trump-china-minors-crime-asian-violence/",
      },
    ],
  },
  {
    id: "vigils",
    date: "2026-12-07",
    category: "community",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Vigils and memorials beyond New York",
      zh: "纽约以外的悼念活动",
    },
    body: {
      en: "People gather outside the Brooklyn courthouse with his photo. A candlelight vigil is held in Fort Lee, New Jersey, and a small street memorial is set up in Mountain View, California.",
      zh: "人们手捧他的照片聚集在布鲁克林法院外。新泽西州李堡举行了烛光悼念会，加州山景城也有人设立了街头纪念点。",
    },
    sources: [
      {
        name: "AP via PBS",
        url: "https://www.pbs.org/newshour/nation/deadly-new-york-subway-beating-sparks-a-protest-from-china",
      },
      {
        name: "ABC7 San Francisco",
        url: "https://abc7news.com/post/bay-area-memorial-mountain-view-honors-chef-jacky-liang-killed-brooklyn-new-york-city-subway-attack/20128665/",
      },
    ],
    media: [
      {
        url: "https://www.youtube.com/watch?v=FP-FRZzVeMw",
        date: "2026-12-07",
        titleZh: "华裔厨师遭殴打身亡，引发要求公义和地铁安全的抗议",
      },
      {
        url: "https://www.youtube.com/watch?v=ILgGqYWtW_w",
        date: "2026-12-07",
        titleZh: "梁杰财之死引发悲痛与愤怒",
      },
    ],
  },
  {
    id: "visas",
    date: "2026-12-06",
    category: "officials",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Visas approved for his family",
      zh: "家属签证获批",
    },
    body: {
      en: "Mayor Zohran Mamdani says he asked President Trump by phone to grant visas so Jacky’s relatives in China, including his son and mother, can come to New York, and that the President agreed. The next day the family, through its attorney, says: “We are grateful to the mayor and president and thank them for allowing Jacky’s family to be together.” Twelve relatives have been cleared to travel, from China, Taiwan and Venezuela, according to the President, and Taiwan’s foreign ministry says it helped its citizens with the paperwork. On 9 December his cousin said the visas were largely arranged and the family was waiting on passports. His 75-year-old mother, who has trouble walking and has no smartphone, had still not been told he was dead.",
      zh: "纽约市长佐兰·曼达尼表示，他致电特朗普总统，请求为梁杰财在中国的亲人（包括他的儿子和母亲）发放签证，让他们前来纽约，总统已经同意。次日，家属通过律师表示：“我们感谢市长和总统，让杰财的家人能够团聚。”已有12名亲属获准来美（据总统说，他们来自中国、台湾和委内瑞拉），台湾外交部表示已协助在台亲属办理相关手续。12月9日，他的表弟说签证已基本办妥，正在等护照。他75岁的母亲腿脚不好、家里没有智能手机，家人至今没有把死讯告诉她。",
    },
    sources: [
      {
        name: "Northwest Asian Weekly",
        url: "https://nwasianweekly.com/2026/12/trump-approves-visa-requests-for-family-of-jacky-liang-subway-assault-victim/",
      },
      {
        name: "FOX 5 New York",
        url: "https://www.fox5ny.com/news/murder-charges-expected-fatal-brooklyn-subway-beating-trump-grants-visas-victims-family",
      },
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/post/youngest-suspect-jacky-liang-killing-appear-family-court-outrage-grows/20127441/",
      },
      {
        name: "世界日报",
        url: "https://www.worldjournal.com/wj/story/121618/9931262",
      },
      {
        name: "TVBS",
        url: "https://news.tvbs.com.tw/world/4062832",
      },
      {
        name: "世界日报",
        url: "https://www.worldjournal.com/wj/story/121382/9922791",
      },
    ],
    media: [
      {
        url: "https://nwasianweekly.com/2026/12/trump-approves-visa-requests-for-family-of-jacky-liang-subway-assault-victim/",
        date: "2026-12-06",
      },
    ],
  },
  {
    id: "judge-petition",
    date: "2026-12-06",
    category: "community",
    highlight: true,
    added: "2026-12-08T21:00:00-08:00",
    title: {
      en: "Petition asks for a different judge",
      zh: "请愿要求更换主审法官",
    },
    body: {
      en: "A Change.org petition started by Lingfang Wang asks court leaders to review Justice Craig Walker’s handling of the case and assign another judge. It says it is asking for fair proceedings, not a set outcome. It is a public petition, not from the family. By 9 December more than 140,000 people had signed.",
      zh: "王凌芳在Change.org发起请愿，要求法院管理层独立审查沃克法官对本案的处理，并将案件改派其他法官。请愿书表示，诉求是公正的程序，而不是预设的判决结果。这是公众请愿，并非由家属发起。到12月9日，签名已超过14万人。",
    },
    sources: [
      {
        name: "Change.org",
        url: PETITION_URL,
      },
      {
        name: "Fox News",
        url: "https://www.foxnews.com/us/judge-faces-mounting-calls-step-reportedly-comforting-teen-suspect-fatal-jacky-liang-beating",
      },
    ],
    media: [
      {
        url: "https://www.foxnews.com/us/judge-faces-mounting-calls-step-reportedly-comforting-teen-suspect-fatal-jacky-liang-beating",
        date: "2026-12-06",
        titleZh: "Fox News：要求法官回避的呼声渐高",
      },
    ],
  },
  {
    id: "march",
    date: "2026-12-05",
    category: "community",
    highlight: true,
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Thousands march across the Brooklyn Bridge",
      zh: "数千人走过布鲁克林大桥",
    },
    body: {
      en: "A rally at Cadman Plaza becomes a march across the Brooklyn Bridge to City Hall, with a moment of silence for Jacky. His cousin’s statement: “We do not want hatred. We do not want revenge. We want love. We want justice. And we want every ordinary person to have the right to return home safely.” More than 50 people hold a vigil at San Francisco City Hall, and a cousin speaks at a rally in Chicago’s Chinatown.",
      zh: "集会从卡德曼广场出发，走过布鲁克林大桥到市政厅，并为梁杰财默哀。表弟的声明说：“我们不要仇恨，不要报复。我们要的是爱，是公义。我们希望每一个普通人都能平安回家。”同一天，50多人在旧金山市政厅台阶上守夜，芝加哥华埠的集会上也有表亲发言。",
    },
    sources: [
      {
        name: "PIX11",
        url: "https://pix11.com/news/local-news/thousands-march-across-brooklyn-bridge-in-memory-of-jacky-liang",
      },
      {
        name: "ABC7",
        url: "https://abc30.com/post/family-jacky-jie-cai-liang-joins-brooklyn-new-york-march-chef-dies-subway-attack/20125561/",
      },
      {
        name: "San Francisco Chronicle",
        url: "https://www.sfchronicle.com/sf/article/san-francisco-mourns-nyc-subway-attack-victim-22566564.php",
      },
      {
        name: "ABC7 Chicago",
        url: "https://abc7chicago.com/post/cousin-chef-jacky-jie-cai-liang-victim-deadly-new-york-city-subway-attack-speaks-chicagos-chinatown/20123155/",
      },
    ],
    media: [
      {
        url: "https://www.youtube.com/watch?v=em50awY6m4A",
        date: "2026-12-05",
        titleZh: "数千人走过布鲁克林大桥悼念梁杰财",
      },
      {
        url: "https://www.instagram.com/p/DgnqohzS9_O/",
        date: "2026-12-06",
        titleZh: "欧阳靖：每个人都应该能平安回家。#我们都是Jacky",
      },
      {
        url: "https://www.youtube.com/watch?v=P4TBIrWL4mk",
        date: "2026-12-05",
        titleZh: "数千人走过布鲁克林大桥，为地铁遇袭身亡者讨公道",
      },
    ],
  },
  {
    id: "homicide-ruling",
    date: "2026-12-05",
    category: "case",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Death ruled a homicide",
      zh: "死因裁定为他杀",
    },
    body: {
      en: "The New York City Medical Examiner rules the death a homicide caused by complications of blunt force injuries to the head. The District Attorney says there is not yet enough evidence for a hate-crime charge, and that investigators are still reviewing it.",
      zh: "纽约市首席法医裁定此案为他杀，死因是头部钝器伤引起的并发症。地区检察官表示，目前尚无足够证据提出仇恨犯罪指控，调查人员仍在审查。",
    },
    sources: [
      {
        name: "BBC",
        url: "https://www.bbc.com/news/articles/cj5y175vxe9ko",
      },
      {
        name: "ABC7",
        url: "https://abc30.com/post/family-jacky-jie-cai-liang-joins-brooklyn-new-york-march-chef-dies-subway-attack/20125561/",
      },
    ],
    media: [
      {
        url: "https://x.com/ABC7NY/status/2129004533250478283",
        date: "2026-12-05",
        titleZh: "ABC7记者专访布鲁克林地区检察官冈萨雷斯",
      },
    ],
  },
  {
    id: "passing",
    date: "2026-12-04",
    category: "life",
    highlight: true,
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Jacky passes away",
      zh: "梁杰财离世",
    },
    body: {
      en: "Nine days after the attack, with the machines doing the breathing for him, Jacky is declared brain dead. The family says yes to donating his organs. Their words: so that he can keep helping people, and give the gift of life.",
      zh: "遇袭九天后，一直靠机器维持呼吸的梁杰财被宣布脑死亡。家人同意捐献他的器官。用家属的话说，让他继续帮到别人，把生命交出去。",
    },
    sources: [
      {
        name: "CBS New York",
        url: "https://www.cbsnews.com/newyork/news/liang-jie-cai-brooklyn-subway-beating-victim-dies/",
      },
      {
        name: "GoFundMe",
        url: GOFUNDME_URL,
      },
    ],
    media: [
      {
        url: "https://www.cbsnews.com/newyork/news/liang-jie-cai-brooklyn-subway-beating-victim-dies/",
        date: "2026-12-04",
      },
    ],
  },
  {
    id: "first-indictment",
    date: "2026-12-04",
    category: "case",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "First indictment for attempted murder",
      zh: "首份起诉书：谋杀未遂",
    },
    body: {
      en: "The same day, a grand jury indicts the 17-year-old on a top count of second-degree attempted murder. The District Attorney says his office will seek a murder charge once the medical examiner’s report is complete.",
      zh: "同一天，大陪审团以二级谋杀未遂为首要罪名起诉17岁被告。地区检察官表示，法医报告完成后，检方将寻求谋杀罪指控。",
    },
    sources: [
      {
        name: "Brooklyn DA",
        url: "https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/",
      },
    ],
  },
  {
    id: "mayor-visit",
    date: "2026-12-04",
    category: "officials",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Mayor visits the family",
      zh: "市长探望家属",
    },
    body: {
      en: "Mayor Mamdani visits Jacky’s family at home to offer condolences on behalf of the city. “Many New Yorkers finish their shifts late at night and take the train home, just as Jacky did that day. They deserve to make that journey without fear.”",
      zh: "曼达尼市长到梁杰财家中探望，代表全市致以慰问。“许多纽约人深夜下班后搭地铁回家，就像梁杰财那天一样。他们应该能够毫无恐惧地踏上归途。”",
    },
    sources: [
      {
        name: "PIX11",
        url: "https://pix11.com/news/local-news/thousands-march-across-brooklyn-bridge-in-memory-of-jacky-liang",
      },
      {
        name: "6abc",
        url: "https://6abc.com/post/family-jacky-jie-cai-liang-joins-brooklyn-new-york-march-chef-dies-subway-attack/20125561/",
      },
    ],
  },
  {
    id: "flight-home",
    date: "2026-12-03",
    category: "life",
    added: "2026-12-09T08:30:00-08:00",
    title: {
      en: "The flight he never boarded",
      zh: "那张没坐上的机票",
    },
    body: {
      en: "Jacky was due to fly to China on 3 December, eight days after the attack, to see his mother, his wife and his 11-year-old son for a month or two. He bought the ticket in September and came into the restaurant on a day off to tell a colleague about it. He was going back to take his mother for leg massages. “If there is a person who loves you in the world, it must be her,” he wrote in March under a photograph of himself rubbing her legs. The flight left without him: he died on 4 December, a day after he was due to go.",
      zh: "杰财原定12月3日飞回中国，去看母亲、妻子和11岁的儿子，打算待一两个月。机票是9月买的，他休息日特意回餐馆，把这件事告诉同事。他回去是想带母亲去做腿部按摩。今年3月，他在一张给母亲揉腿的照片下写道：“如果世上有一个人爱你，那一定是她。”那趟航班没有等到他：12月4日，他去世了，比原定的出发日晚了一天。",
    },
    sources: [
      {
        name: "Gothamist",
        url: "https://gothamist.com/news/they-beat-him-to-death-for-nothing-colleagues-of-subway-attack-victim-recall-a-family-man",
      },
      {
        name: "世界日报",
        url: "https://www.worldjournal.com/wj/story/121382/9922791",
      },
      {
        name: "New York Post",
        url: "https://nypost.com/2026/12/08/us-news/nyc-chef-jacky-liang-was-planning-to-visit-family-in-china-days-after-he-was-killed-in-horiffic-subway-attack-coworker/",
      },
    ],
    media: [
      {
        url: "https://gothamist.com/news/they-beat-him-to-death-for-nothing-colleagues-of-subway-attack-victim-recall-a-family-man",
        date: "2026-12-08",
        titleZh: "“他们毫无理由地把他打死了”：同事回忆一个顾家的男人",
      },
    ],
  },
  {
    id: "second-arrest",
    date: "2026-12-01",
    category: "case",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "17-year-old arrested",
      zh: "17岁少年被捕",
    },
    body: {
      en: "Police take the 17-year-old into custody and charge him with attempted murder and assault. He is arraigned that night in Criminal Court.",
      zh: "警方拘捕17岁少年，控以谋杀未遂和袭击罪。当晚他在刑事法院接受提审。",
    },
    sources: [
      {
        name: "CBS New York",
        url: "https://www.cbsnews.com/newyork/news/fort-hamilton-parkway-brooklyn-subway-station-attack-nypd/",
      },
      {
        name: "BBC",
        url: "https://www.bbc.com/news/articles/cj5y175vxe9ko",
      },
    ],
  },
  {
    id: "girl-surrender",
    date: "2026-12-02",
    category: "case",
    added: "2026-12-08T21:00:00-08:00",
    title: {
      en: "15-year-old surrenders",
      zh: "15岁少女自首",
    },
    body: {
      en: "A 15-year-old girl surrenders to police. She is first charged with attempted murder, gang assault and assault. Officials later say she was involved on the train but not in the beating on the platform; those charges are later reduced (see December 7).",
      zh: "一名15岁女孩向警方自首。她最初被控谋杀未遂、结伙袭击和袭击罪。官员后来称她参与了列车上的冲突，但没有参与站台上的殴打；这些指控随后被降级（见12月7日）。",
    },
    sources: [
      {
        name: "New York Post",
        url: "https://nypost.com/2026/12/03/us-news/nyc-judge-reassures-teen-charged-with-attempted-murder-in-brutal-subway-beatdown/",
      },
      {
        name: "ABC7 New York",
        url: "https://abc7ny.com/post/youngest-suspect-jacky-liang-killing-appear-family-court-outrage-grows/20127441/",
      },
    ],
    media: [
      {
        url: "https://www.youtube.com/watch?v=D7l3ruiGcCI",
        date: "2026-12-03",
        titleZh: "15岁被告的母亲称女儿无辜，称是受害者先推倒她",
      },
    ],
  },
  {
    id: "judge-just-charges",
    date: "2026-12-02",
    category: "case",
    highlight: true,
    added: "2026-12-08T21:00:00-08:00",
    title: {
      en: "Judge’s “just charges” remark to the 17-year-old",
      zh: "法官称“只是指控”引发争议",
    },
    body: {
      en: "At a Youth Part appearance, Supreme Court Justice Craig Walker sends the 17-year-old to juvenile detention and tells him the allegations are “very serious charges but again, they are just charges.” He urges him to use the programs in detention and says, “I have high hopes for you.” The remarks later draw wide public criticism. Defendants are presumed innocent.",
      zh: "在青少年法庭出庭时，州最高法院法官克雷格·沃克下令将17岁被告羁押于少年拘留所，并对他说，这些“是非常严重的指控，但它们只是指控”，还说自己“对他寄予厚望”。这番话后来引发广泛批评。被告在定罪前应被推定无罪。",
    },
    sources: [
      {
        name: "New York Post",
        url: "https://nypost.com/2026/12/03/us-news/nyc-judge-reassures-teen-charged-with-attempted-murder-in-brutal-subway-beatdown/",
      },
      {
        name: "Fox News",
        url: "https://www.foxnews.com/us/judge-faces-mounting-calls-step-reportedly-comforting-teen-suspect-fatal-jacky-liang-beating",
      },
    ],
    media: [
      {
        url: "https://nypost.com/2026/12/03/us-news/nyc-judge-reassures-teen-charged-with-attempted-murder-in-brutal-subway-beatdown/",
        date: "2026-12-03",
        titleZh: "《纽约邮报》：法官庭上对17岁被告说“只是指控”",
      },
    ],
  },
  {
    id: "first-arrest",
    date: "2026-11-27",
    category: "case",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "12-year-old arrested",
      zh: "12岁男孩被捕",
    },
    body: {
      en: "Police arrest a 12-year-old boy and charge him with attempted murder and assault. None of the minors has been named.",
      zh: "警方逮捕一名12岁男孩，控以谋杀未遂和袭击罪。所有涉案未成年人均未公开姓名。",
    },
    sources: [
      {
        name: "CBS New York",
        url: "https://www.cbsnews.com/newyork/news/fort-hamilton-parkway-brooklyn-subway-station-attack-nypd/",
      },
    ],
  },
  {
    id: "attack",
    date: "2026-11-25",
    category: "life",
    highlight: true,
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Attacked on the way home",
      zh: "下班途中遇袭",
    },
    body: {
      en: "The night before Thanksgiving, a little after 9:30, Jacky is on the D train home from his shift at a Cantonese restaurant in Brooklyn. A group of teenagers turns on him. It carries on at Fort Hamilton Parkway, out on the platform, where the beating leaves him badly hurt in the head. He has emergency brain surgery that night and is put on life support at Maimonides Medical Center.",
      zh: "感恩节前夜，九点半刚过，梁杰财坐上 D 线回家，他刚在布鲁克林一家粤菜馆忙完晚班。几个青少年缠上了他。车厢里的事一直延续到汉密尔顿堡公园道站的站台，他在那里被打倒，头伤得最重。当晚他做了紧急开颅手术，之后靠迈蒙尼德医疗中心的呼吸机维持生命。",
    },
    sources: [
      {
        name: "BBC",
        url: "https://www.bbc.com/news/articles/cj5y175vxe9ko",
      },
      {
        name: "AP via PBS",
        url: "https://www.pbs.org/newshour/nation/deadly-new-york-subway-beating-sparks-a-protest-from-china",
      },
    ],
    media: [
      {
        url: "https://www.bbc.com/news/videos/cwy7r14edlv7o",
        date: "2026-12-08",
        titleZh: "纽约地铁致命袭击事件经过",
      },
    ],
  },
  {
    id: "arrival",
    date: "2022",
    category: "life",
    added: "2026-12-08T12:00:00-08:00",
    title: {
      en: "Moves to New York",
      zh: "来到纽约",
    },
    body: {
      en: "Jacky leaves Enping in Guangdong for a kitchen in New York, and sends the money home. The shifts run past eleven hours. In whatever time is left he studies English.",
      zh: "梁杰财从广东恩平出来，到纽约的厨房里做事，钱寄回家。一天十一个多小时。剩下的时间，他学英语。",
    },
    sources: [
      {
        name: "BBC",
        url: "https://www.bbc.com/news/articles/cj5y175vxe9ko",
      },
    ],
    media: [
      {
        url: "https://www.youtube.com/shorts/MrsRZ0f9q7w",
        date: "2026-12-01",
        titleZh: "梁杰财的表弟发声：他一直在自学，准备成为美国公民",
      },
    ],
  },
];
