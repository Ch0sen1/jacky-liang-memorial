// Content data. Edit freely; `npm run check` validates types and translations.
import { GOFUNDME_URL, PETITION_URL } from "../config";
import type { Entry } from "./types";

/** Timeline entries. Order does not matter; the page sorts newest first. */
export const ENTRIES: Entry[] = [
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
      en: "President Trump signs an executive order establishing the “National Compact to Defeat Violent Crime”, and cites Jacky Liang in the speech at the FBI National Academy graduation in Quantico.\n\nThe order directs Attorney General Todd Blanche to draft model state legislation within 45 days: minimum terms of 30 years to life, or life without parole, for serious violent felonies; pretrial detention for repeat felons; gang enforcement; civil penalties against state and local officials or judges judged too lenient; and prosecuting minors who commit serious violent crimes as adults. States that join the compact get priority for federal grants, law enforcement deployments and training.\n\nIn the remarks Trump called the 13-year-old charged in the case “a sick, sick kid”, said he did not care “if he’s 12 years old or 100 years old”, and called the 18-month Family Court maximum “a disgrace”. He said he had called President Xi Jinping and that about 14 or 15 relatives were coming from China for the funeral.\n\nThe order does not change this case. The youngest defendant was 12 at the time of the attack, so New York law keeps him in Family Court, where the initial maximum is 18 months in a juvenile facility. Stateline notes the compact arrives while violent crime nationwide is falling at a record pace.",
      zh: "12月10日，特朗普在弗吉尼亚州匡蒂科的FBI国家学院毕业典礼上签署行政令，设立「National Compact to Defeat Violent Crime」（击败暴力犯罪全国公约），讲话中引用了梁杰财案。\n\n行政令要求司法部长布兰奇（Todd Blanche）在45天内起草示范州法：严重暴力重罪最低30年至终身、或终身不得假释；多次重罪者审前羁押；清除帮派；对「过度宽纵」的州和地方官员、法官施加民事处罚；未成年人实施严重暴力犯罪按成人起诉。加入公约的州可优先获得联邦拨款、联邦警力部署与培训。\n\n讲话中，特朗普称本案13岁被告是「a sick, sick kid」（病态的孩子），说自己「不在乎他12岁还是100岁」，并称家事法院18个月的上限是「disgrace」（耻辱）。他说自己致电习近平，约十四五位家属将来美参加葬礼。\n\n这份行政令不改变本案：最年幼的被告作案时12岁，纽约州法使其只能留在家事法院审理，初步最高刑为少年机构18个月。Stateline指出，全美暴力犯罪正以创纪录的速度下降，这份公约正是在此时推出。",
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
      en: "The New York Post publishes footage recorded on the D train on the night of 25 November, in the minutes before Jacky was attacked. It was shot by a friend of the three teenagers. On the video the three laugh and shout crude sexual taunts at each other and at a passenger, and two of them scuffle; the two boys press the girl against the doors. Then the youngest — 12 at the time — walks down the car to Jacky, who is seated after his shift, and knocks the cap off his head. Jacky hits back, pushes the girl into a seat and, as the doors open, runs out onto the platform. The boys follow him, and the recording carries on through the beating: once Jacky is on the ground a voice says “He’s dying,” another answers “He’s cooked,” and someone says “We have to go.” It is the first public look at how the confrontation began — the 13-year-old’s lawyer had said Jacky started it. All three are charged, and none has been convicted.",
      zh: "《纽约邮报》公布了一段D线车厢内的视频，拍摄者是三名青少年的一名朋友，时间是11月25日晚事发前的几分钟。画面中三人一路大声说着粗俗的性玩笑，也取笑一名乘客，两名男孩互相扭打，把15岁少女按在车门上。随后当时12岁的男孩走到下班后坐着的梁杰财面前，打掉了他头上的帽子。梁杰财还手，把少女推到座位上，趁车门打开跑向站台；两名男孩追了出去。录像一直拍到殴打过程：梁杰财倒地后，镜头后有人说“他要死了”，另一人回答“他完了，被打昏了”，随后有人喊“我们得走”。这是外界第一次看到冲突是怎么开始的——此前13岁被告的律师称是梁杰财先挑起冲突。三人目前均被起诉、尚未定罪。",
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
      en: "Footage from the 7 December Family Court hearing spreads across Chinese social media on 9 and 10 December and becomes the country’s most-searched topic: the 13-year-old sits in the courtroom looking at his phone, and the 15-year-old walks in smiling and waves to relatives in the gallery. Outside afterwards, her mother swings at a reporter. Both are charged, not convicted.",
      zh: "12月7日家事法院庭上的画面，9日至10日在中国社交平台迅速传播，冲上当天热搜第一：13岁被告在庭上看着手机，15岁少女走进法庭时面带微笑、向旁听席上的家人挥手；散庭后，她的母亲在庭外对一名记者挥拳。两人目前都是被起诉、尚未定罪。",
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
      en: "Rep. Nicole Malliotakis writes to the U.S. Attorney for the Eastern District of New York asking the Justice Department and the FBI to open an independent review, and to see whether federal hate-crime law — or federal law on violence against people on public transit — supports charges. In Chinatown, the Greater Chinatown Community Association and local Democratic leaders propose a “Jacky’s Law”: more officers on the system, and changes to bail and juvenile justice. One Republican congresswoman, Nancy Mace, calls for the death penalty for the 17-year-old; neither New York nor federal law allows that for a minor.",
      zh: "联邦众议员马利奥塔基斯（Nicole Malliotakis）致函纽约东区联邦检察官，要求司法部与联邦调查局展开独立调查，并研究能否依联邦仇恨犯罪法，或依联邦关于公共交通上针对个人暴力的法律提出指控。在华埠，大华埠民权联盟与当地民主党领袖提出“梁杰财法案”：增派警力，并改革保释与青少年司法制度。共和党众议员南希·梅斯则主张对17岁被告判处死刑——纽约州和联邦法律都不允许对未成年人判处死刑。",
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
      zh: "12月9日，《纽约邮报》引述执法部门消息人士称，被控谋杀梁杰财的17岁被告在此案之前，已有六起以上暴力犯罪的记录；香港01引述美国媒体报道，这些案件涉及伤害、抢劫和非法持枪。由于他当时尚未成年，案件都走家事法院程序，档案已经封存，细节无法与法院文件核对。ABC7同日报道说，三名被告此前都曾被逮捕。需要说清楚：这些都不是本案的认定——他目前是被起诉，并未定罪，仍然适用无罪推定。",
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
      en: "Jacky is at the Wan Shou funeral home on 13th Avenue, in the Bay Ridge part of Brooklyn. The funeral will be held after his relatives arrive, and no date has been announced. It will be the family’s own service — no outside speakers — and the family has asked for a quiet memorial without visitors. Through officials in his home town of Enping they have asked more than once that people not come to offer condolences in person, and that his 75-year-old mother be kept from the news for as long as those around her can manage it. A community leader helping the family, Hu Sicong, told Southern Plus on 10 December that the funeral would be on 18 December; neither the funeral home nor the family has confirmed that date yet.",
      zh: "梁杰财的遗体停放在布碌仑湾脊区十三大道的万寿殡仪馆。葬礼要等亲属抵美之后再办，日期尚未公布。悼念会由家属自己办，不设外部嘉宾登台，家属希望安静、不被打扰地悼念。家属通过老家恩平当地的部门多次表示：希望外界不要前去慰问；也希望暂时瞒着他75岁的母亲，能瞒多久算多久。协助家属的恩平侨领胡思聪12月10日对南方+说，葬礼将在12月18日举行；殡仪馆和家属目前都还没有正式确认这个日期。",
    },
    sources: [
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
      en: "Saturday is National Jacky Liang Day. Rallies, vigils and memorials are held across the United States and Canada, and organizers put the list at more than 100 cities. In Brooklyn, thousands gather on the corner between Sunset Park and Borough Park, outside the Fort Hamilton Parkway station where Jacky was beaten, for a candlelight vigil; hundreds then march to City Hall in Manhattan. In Bellevue, Washington, demonstrators meet at Downtown Park — organizers say 100 local organizations took part — and a second rally is held in Seattle’s Chinatown–International District for elders who could not travel. In Harlem, the Rev. Al Sharpton and the National Action Network are joined by Rep. Grace Meng; about 100 physicians in white coats rally at Princeton, New Jersey. Signs read “We are Jacky,” “Stop Asian Hate” and “Nobody’s safe until everybody’s safe.” His cousin Jimmy Wu thanks the crowds and borrows an image from the tables Jacky worked at: one chopstick breaks easily, twenty held together do not.",
      zh: "12月12日（周六）是“全美梁杰财纪念日”。美国、加拿大上百座城市举行集会、守夜和悼念活动，主办方公布的城市已超过100个。在布鲁克林，数千人聚集在梁杰财遇袭的汉密尔顿堡公园道站外、日落公园与波罗园交界一带，举行烛光守夜；随后数百人步行前往曼哈顿市政厅。华盛顿州贝尔维尤的集会在市中心公园举行，主办方称有100个本地团体参加；西雅图华埠国际区另办一场，方便走不动的长者参与。哈林区由夏普顿牧师与全国行动网络发起，国会议员孟昭文等到场；新泽西普林斯顿有约100名身穿白大褂的华裔医师集会。标语写着“我们都是Jacky”“停止仇恨亚裔”“没有人安全，我们就不安全”。表弟吴继明向人群致谢，用餐馆桌上的筷子比喻团结：一根筷子容易折断，二十根绑在一起就折不断。",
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
      en: "While the vigil goes on outside, the family goes down to the platform at Fort Hamilton Parkway. Jacky’s photograph, framed in black and white, is propped against the wall with white chrysanthemums, oranges and incense, and monks in robes chant over it with a wooden fish and a small bell. His cousin Jimmy Wu crouches to burn a bundle of yellow joss paper — the paper clothes and money burned for the dead in Chinese custom — while a woman relative, her legs giving way, is helped down the stairs and another kneels at the place where Jacky fell and cries. His 11-year-old son is led to the site between two people; earlier that day a family representative had said the boy had not yet been told of his father’s death. Since 25 November people have left flowers, candles, drawings and photographs on the platform, along with boxes of roast-meat rice and the takeaway menus of the two restaurants where he cooked.",
      zh: "站外的烛光守夜还在继续，家属走进了汉密尔顿堡公园道站的站台。梁杰财的黑白遗照靠在墙边，前面摆着白菊花、橙子和香烛；身穿袈裟的法师手持木鱼和引磬，在遗照前诵经。表弟吴继明蹲在祭品前，点着一叠黄色衣纸——按中国习俗，为逝者烧纸衣和纸钱。一位女性长辈双腿发软，被人搀扶着走下楼梯；另一名女亲属跪在他倒下的地方失声痛哭。他11岁的儿子由两人搀扶着走到悼念现场；就在当天早些时候，家属代表还说孩子尚未被告知父亲去世的消息。自11月25日以来，站台上陆续有人留下鲜花、蜡烛、画像和照片，还有几盒烧味饭，以及他生前掌勺的两家餐馆的外卖餐牌。",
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
      en: "Arraignment and retention hearing for the 17-year-old",
      zh: "17岁被告的提审及保留聆讯",
    },
    body: {
      en: "The 17-year-old is scheduled to be arraigned on the upgraded murder indictment in the Youth Part of Brooklyn Supreme Court. Under New York’s Raise the Age law, a judge also holds a retention hearing to decide whether the case stays in adult court or moves to Family Court. Prosecutors say they will argue to keep it in adult court.",
      zh: "17岁被告定于在布鲁克林最高法院青少年庭，就升级后的谋杀罪起诉书接受提审。根据纽约州《提高刑责年龄法》（Raise the Age），法官还将举行保留聆讯，决定此案留在成人法院审理，还是移交家事法庭。检方表示将争取把案件留在成人法院。",
    },
    sources: [
      {
        name: "Brooklyn DA",
        url: "https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/",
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
      en: "The family fundraiser passes $11 million — the biggest on GoFundMe this year",
      zh: "家属筹款突破1100万美元，成为GoFundMe今年最大的一笔",
    },
    body: {
      en: "The GoFundMe started by Jacky’s cousin, Jiming Wu, stands at $11,129,620 on the morning of 10 December, from more than 130,000 donations, against a goal raised to $12.1 million. Reporters call it the largest campaign on GoFundMe this year. The money is for his wife, his 11-year-old son and his 75-year-old mother — medical, travel and funeral costs, and living expenses. The total changes hourly; the fundraiser page has the current amount.",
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
      en: "Mayor Zohran Mamdani says he asked President Trump by phone to grant visas so Jacky’s relatives in China, including his son and mother, can come to New York, and that the President agreed. The next day the family, through its attorney, says: “We are grateful to the mayor and president and thank them for allowing Jacky’s family to be together.” Twelve relatives have been cleared to travel — from China, Taiwan and Venezuela, according to the President — and Taiwan’s foreign ministry says it helped its citizens with the paperwork. On 9 December his cousin said the visas were largely arranged and the family was waiting on passports. His 75-year-old mother, who has trouble walking and has no smartphone, had still not been told he was dead.",
      zh: "纽约市长佐兰·曼达尼表示，他致电特朗普总统，请求为梁杰财在中国的亲人（包括他的儿子和母亲）发放签证，让他们前来纽约，总统已经同意。次日，家属通过律师表示：“我们感谢市长和总统，让杰财的家人能够团聚。”已有12名亲属获准来美——据总统说，他们来自中国、台湾和委内瑞拉——台湾外交部表示已协助在台亲属办理相关手续。12月9日，他的表弟说签证已基本办妥，正在等护照。他75岁的母亲腿脚不好、家里没有智能手机，家人至今没有把死讯告诉她。",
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
      en: "A rally at Cadman Plaza becomes a march across the Brooklyn Bridge to City Hall, with a moment of silence for Jacky. His cousin’s statement reads: “We do not want hatred. We do not want revenge. We want love. We want justice. And we want every ordinary person to have the right to return home safely.” The same day, more than 50 people hold a candlelight vigil on the steps of San Francisco City Hall, and a cousin speaks at a rally in Chicago’s Chinatown.",
      zh: "集会从卡德曼广场开始，人们走过布鲁克林大桥前往市政厅，并为梁杰财默哀。他的表弟在声明中说：“我们不要仇恨，不要报复。我们要的是爱，是公义。我们希望每一个普通人都能平安回家。”同一天，50多人在旧金山市政厅台阶上举行烛光悼念；芝加哥华埠的集会上，梁杰财的一位表亲发言呼吁伸张正义。",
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
      en: "After nine days on life support, Jacky is declared brain dead. His family decides to donate his organs “so that he can continue helping others and give the gift of life.”",
      zh: "在依靠生命维持系统九天后，梁杰财被宣布脑死亡。家人决定捐献他的器官，“让他继续帮助他人，传递生命”。",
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
      en: "Jacky was due to fly to China on 3 December, eight days after the attack, to see his mother, his wife and his 11-year-old son for a month or two. He bought the ticket in September and came into the restaurant on a day off to tell a colleague about it. He was going back to take his mother for leg massages — “If there is a person who loves you in the world, it must be her,” he wrote in March under a photograph of himself rubbing her legs. The flight left without him: he died on 4 December, a day after he was due to go.",
      zh: "杰财原定12月3日飞回中国，去看母亲、妻子和11岁的儿子，打算待一两个月。机票是9月买的，他休息日特意回餐馆，把这件事告诉同事。他回去是想带母亲去做腿部按摩——今年3月，他在一张给母亲揉腿的照片下写道：“如果世上有一个人爱你，那一定是她。”那趟航班没有等到他：12月4日，他去世了，比原定的出发日晚了一天。",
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
      en: "At a Youth Part appearance, Supreme Court Justice Craig Walker sends the 17-year-old to juvenile detention. He tells him the allegations are “very serious charges but again, they are just charges,” urges him to use the programs in detention, says “I have high hopes for you,” and tells him to keep “a very open mind” with the stress of the case. The remarks later draw wide public criticism. Defendants are presumed innocent.",
      zh: "在青少年法庭（Youth Part）出庭时，州最高法院法官克雷格·沃克下令将17岁被告羁押于少年拘留所。他对被告说，这些“是非常严重的指控，但它们只是指控”，劝他利用拘留所内的课程，还说“我对你寄予厚望”，要他在压力之下“保持非常开放的心态”。这番话后来引发广泛批评。被告在定罪前应被推定无罪。",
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
      en: "Around 9:30 pm, the night before Thanksgiving, Jacky is coming home from his shift at a Cantonese restaurant when he is confronted by teenagers on a D train in Brooklyn. The confrontation continues onto the Fort Hamilton Parkway platform, where he is beaten and badly injured in the head. He has emergency brain surgery and is kept on life support at Maimonides Medical Center.",
      zh: "感恩节前夜晚上约九点半，梁杰财从粤菜馆下班回家，在布鲁克林的D线地铁上与几名青少年发生冲突。冲突延续到汉密尔顿堡公园道站的站台，他在那里遭到殴打，头部受重伤。他接受了紧急开颅手术，并在迈蒙尼德医疗中心依靠生命维持系统维生。",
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
      en: "Jacky leaves Enping, Guangdong, to work as a chef in New York and support his family. He works more than eleven hours a day and studies English in his free time.",
      zh: "梁杰财离开广东恩平，来到纽约当厨师养家。他每天工作超过十一个小时，业余时间学习英语。",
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
