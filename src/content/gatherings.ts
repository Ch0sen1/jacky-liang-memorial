/**
 * Where people are gathering for Jacky: National Jacky Liang Day on Saturday, Dec 12, 2026,
 * plus the follow-on vigils on Dec 13, 15 and 19.
 *
 * Every row comes from the organizer's own listing — United Chinese Americans' rally
 * directory (ucausa.org/national-rally), the Bay Area Luma page, the DC Eventbrite page or
 * AAPI New Jersey's Mobilize page — or from Sing Tao's report of the Brooklyn vigil.
 * A city with no announced venue or time is `pending` and links to the directory, which is
 * where the update appears. Do not invent a venue or a time to fill a row.
 */

import type { Localized } from "../i18n/types";

export const UCA_DIRECTORY_URL = "https://ucausa.org/national-rally";
export const UCA_PHONE = "304-362-9935";
export const UCA_EMAIL = "info@ucausa.org";

/** Days that have a gathering. Used for the date label and for formatting the time. */
export type GatheringDay = "2026-12-10" | "2026-12-12" | "2026-12-13" | "2026-12-15" | "2026-12-19";

/** Time zone of the start time. Shown as ET / PT ... in English, spelled out in Chinese. */
export type TimeZoneAbbr = "ET" | "CT" | "MT" | "PT";

export type GatheringRegion = "ny" | "northeast" | "south" | "midwest" | "west";

export interface Gathering {
  /** Stable kebab-case id. */
  id: string;
  city: Localized;
  /** Venue as the organizer published it. Absent while details are pending. */
  venue?: Localized;
  /** Local start, 24h "HH:MM". Absent when the organizer has not announced a time. */
  start?: string;
  /** Local end, 24h "HH:MM". */
  end?: string;
  tz?: TimeZoneAbbr;
  day: GatheringDay;
  region: GatheringRegion;
  /** The city's own listing: registration page when there is one, directory otherwise. */
  url: string;
  /** Organizer, rain date, transit note — one short line. */
  note?: Localized;
}

export const REGIONS: readonly GatheringRegion[] = ["ny", "northeast", "south", "midwest", "west"];

const DIRECTORY = UCA_DIRECTORY_URL;
/** Bay Area cities share one Luma registration page that lists all six locations. */
const BAY_AREA = "https://luma.com/Liang1212SV";

export const GATHERINGS: readonly Gathering[] = [
  // --- New York -------------------------------------------------------------------------
  {
    id: "jackson-heights",
    city: { en: "Jackson Heights, Queens", zh: "皇后区杰克逊高地" },
    venue: {
      en: "Diversity Plaza, 37th Rd between Broadway and 74th St",
      zh: "多元文化广场（Diversity Plaza），37路、百老汇大道与74街之间",
    },
    start: "18:00",
    tz: "ET",
    day: "2026-12-10",
    region: "ny",
    url: "https://www.worldjournal.com/wj/story/121382/9931054",
    note: {
      en: "Candlelight vigil by Restore Roosevelt Avenue; bring a candle.",
      zh: "Restore Roosevelt Avenue 主办的烛光守夜，请自带蜡烛。",
    },
  },
  {
    id: "city-hall-park",
    city: { en: "Manhattan, City Hall Park", zh: "曼哈顿市政厅公园" },
    venue: {
      en: "West side of City Hall Park, along Broadway",
      zh: "市政厅公园西侧，百老汇大道沿线人行道",
    },
    start: "12:00",
    end: "15:00",
    tz: "ET",
    day: "2026-12-12",
    region: "ny",
    url: "https://www.worldjournal.com/wj/story/121382/9931054",
    note: {
      en: "“Speak for justice, against violence” — International Culture Exchange Center.",
      zh: "国际文化交流中心主办，主题「为正义发声、反对暴力」。",
    },
  },
  {
    id: "flushing-prayer",
    city: { en: "Flushing, Queens", zh: "皇后区法拉盛" },
    venue: { en: "Flushing Library, 41-17 Main St", zh: "法拉盛图书馆门前，41-17 Main St" },
    start: "13:00",
    end: "15:00",
    tz: "ET",
    day: "2026-12-12",
    region: "ny",
    url: "https://www.worldjournal.com/wj/story/121382/9931054",
    note: {
      en: "Public prayer for community safety, with Chinese Christian groups.",
      zh: "社区安全公开祈祷会，由基督教华人同工会与角声佈道团等合办。",
    },
  },
  {
    id: "mineola",
    city: { en: "Mineola, Long Island", zh: "长岛米尼奥拉" },
    venue: {
      en: "Theodore Roosevelt Executive & Legislative Building, 1550 Franklin Ave",
      zh: "西奥多·罗斯福行政立法大楼，1550 Franklin Ave",
    },
    start: "12:00",
    tz: "ET",
    day: "2026-12-12",
    region: "ny",
    url: "https://www.worldjournal.com/wj/story/121382/9931054",
    note: {
      en: "Called by Nassau County Executive Bruce Blakeman; open to all.",
      zh: "纳苏郡郡长布莱克曼（Bruce Blakeman）发起，向所有人开放。",
    },
  },
  {
    id: "great-neck",
    city: { en: "Great Neck, Long Island", zh: "长岛大颈" },
    venue: { en: "Firefighters Park, 30 Grace Ave", zh: "消防员公园（Firefighters Park），30 Grace Ave" },
    start: "16:30",
    end: "18:00",
    tz: "ET",
    day: "2026-12-12",
    region: "ny",
    url: "https://www.worldjournal.com/wj/story/121382/9931054",
    note: {
      en: "Candlelight vigil with the Chinese associations of Great Neck, Manhasset, Port Washington, Roslyn and nearby towns.",
      zh: "烛光守夜，由大颈、曼哈塞、华盛顿港、罗斯林等地华人社团合办。",
    },
  },
  {
    id: "memorial-run",
    city: { en: "New York, New Jersey and Connecticut", zh: "纽约、新泽西、康涅狄格" },
    venue: {
      en: "Eight start points; 4.2 miles, run or walk",
      zh: "8 个集合点，4.2 英里，可跑可走",
    },
    start: "08:00",
    tz: "ET",
    day: "2026-12-12",
    region: "ny",
    url: "https://jackyliang42.org/",
    note: {
      en: "Misty Mountain Runners; most starts at 8 am, one mile for every year of his life.",
      zh: "岚山跑团发起，多数集合点上午 8 时出发，每一年生命跑一英里。",
    },
  },
  {
    id: "new-york",
    city: { en: "New York City (Brooklyn)", zh: "纽约（布鲁克林）" },
    venue: {
      en: "Fort Hamilton Pkwy & 44th St, at the attack site",
      zh: "Fort Hamilton Parkway 与 44 街交界，案发车站",
    },
    start: "16:00",
    end: "17:00",
    tz: "ET",
    day: "2026-12-12",
    region: "ny",
    url: "https://www.singtaousa.com/2026/12/08/news/usa/nationwide-gatherings-jacky-liang/",
    note: {
      en: "Candlelight memorial called by State Senator Steve Chan (陳學理).",
      zh: "州参议员陈学理（Steve Chan）发起的烛光追思会。",
    },
  },
  {
    id: "albany",
    city: { en: "Albany, NY", zh: "纽约州奥尔巴尼" },
    day: "2026-12-12",
    region: "ny",
    url: DIRECTORY,
  },
  // --- Northeast ------------------------------------------------------------------------
  {
    id: "boston",
    city: { en: "Boston", zh: "波士顿" },
    venue: { en: "Chinatown Gate, Beach St & Hudson St", zh: "华埠牌楼，Beach 街与 Hudson 街" },
    start: "15:00",
    tz: "ET",
    day: "2026-12-12",
    region: "northeast",
    url: DIRECTORY,
    note: {
      en: "New England Chinese American Alliance and Greater Boston organizations.",
      zh: "新英格兰华人联盟及大波士顿地区社团。",
    },
  },
  {
    id: "livingston",
    city: { en: "Livingston, NJ", zh: "新泽西州李文斯顿" },
    venue: { en: "Livingston Town Hall, 357 S. Livingston Ave.", zh: "李文斯顿镇政府，357 S. Livingston Ave." },
    start: "15:30",
    end: "17:00",
    tz: "ET",
    day: "2026-12-12",
    region: "northeast",
    url: DIRECTORY,
    note: { en: "Livingston Chinese Association, with the township.", zh: "李文斯顿华人协会，镇政府支持。" },
  },
  {
    id: "princeton",
    city: { en: "Princeton, NJ", zh: "新泽西州普林斯顿" },
    venue: { en: "Monument Park, Route 27 & Nassau St", zh: "Monument Park，27 号公路与 Nassau 街" },
    start: "13:00",
    end: "14:00",
    tz: "ET",
    day: "2026-12-12",
    region: "northeast",
    url: DIRECTORY,
  },
  {
    id: "cherry-hill",
    city: { en: "Cherry Hill, NJ", zh: "新泽西州樱桃山" },
    venue: { en: "Marlton Plaza, 2005 E. Marlton Pike", zh: "Marlton Plaza（家和超市广场），2005 E. Marlton Pike" },
    start: "17:30",
    end: "19:00",
    tz: "ET",
    day: "2026-12-19",
    region: "northeast",
    url: DIRECTORY,
    note: { en: "Rain date Sunday, Dec 20.", zh: "雨天顺延至 12 月 20 日（周日）。" },
  },
  {
    id: "montclair",
    city: { en: "Montclair, NJ", zh: "新泽西州蒙特克莱" },
    start: "19:30",
    end: "21:00",
    tz: "ET",
    day: "2026-12-15",
    region: "northeast",
    url: "https://www.mobilize.us/aapinewjersey/event/1084396/",
    note: {
      en: "Vigil and bystander-intervention training hosted by AAPI New Jersey. Free; the address is sent after you RSVP.",
      zh: "AAPI New Jersey 主办的守夜与旁观者干预培训，免费，报名后发送具体地址。",
    },
  },
  {
    id: "philadelphia",
    city: { en: "Philadelphia", zh: "费城" },
    day: "2026-12-12",
    region: "northeast",
    url: DIRECTORY,
  },
  {
    id: "pittsburgh",
    city: { en: "Pittsburgh", zh: "匹兹堡" },
    day: "2026-12-12",
    region: "northeast",
    url: DIRECTORY,
  },
  // --- South ----------------------------------------------------------------------------
  {
    id: "washington-dc",
    city: { en: "Washington, D.C.", zh: "华盛顿特区" },
    venue: { en: "Lincoln Memorial, 2 Lincoln Memorial Cir NW", zh: "林肯纪念堂，2 Lincoln Memorial Cir NW" },
    start: "13:00",
    end: "16:00",
    tz: "ET",
    day: "2026-12-12",
    region: "south",
    url: "https://www.eventbrite.com/e/national-jacky-liang-day-dc-rally-tickets-2006154348661",
    note: { en: "Free, open to the public; registration on Eventbrite.", zh: "免费公开活动，可在 Eventbrite 报名。" },
  },
  {
    id: "atlanta",
    city: { en: "Atlanta (Doraville), GA", zh: "亚特兰大（多拉维尔）" },
    venue: { en: "Asian Square, 5150 Buford Hwy NE", zh: "亚洲广场，5150 Buford Hwy NE" },
    start: "14:00",
    end: "16:00",
    tz: "ET",
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
    note: {
      en: "Memorial vigil with Atlanta Chinese American organizations.",
      zh: "与亚特兰大华人社团共同举行的追思守夜。",
    },
  },
  {
    id: "raleigh",
    city: { en: "Raleigh–Durham, NC", zh: "北卡罗来纳州罗利–达勒姆" },
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
  },
  {
    id: "charlotte",
    city: { en: "Charlotte, NC", zh: "北卡罗来纳州夏洛特" },
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
  },
  {
    id: "columbia",
    city: { en: "Columbia, SC", zh: "南卡罗来纳州哥伦比亚" },
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
  },
  {
    id: "miami",
    city: { en: "Miami", zh: "迈阿密" },
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
  },
  {
    id: "orlando",
    city: { en: "Orlando", zh: "奥兰多" },
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
  },
  {
    id: "memphis",
    city: { en: "Memphis", zh: "孟菲斯" },
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
  },
  {
    id: "houston",
    city: { en: "Houston", zh: "休斯敦" },
    venue: {
      en: "Post Oak Blvd & Westheimer Rd, near the Galleria",
      zh: "Post Oak Blvd 与 Westheimer Rd，Galleria 附近",
    },
    start: "13:00",
    end: "16:00",
    tz: "CT",
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
  },
  {
    id: "dallas",
    city: { en: "Dallas–Fort Worth (Plano)", zh: "达拉斯–沃斯堡（普莱诺）" },
    venue: { en: "Z Tao Marketplace Plaza, 2049 Coit Rd Unit 300", zh: "Z Tao Marketplace Plaza，2049 Coit Rd 300 号" },
    start: "14:00",
    end: "15:00",
    tz: "CT",
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
  },
  {
    id: "austin",
    city: { en: "Austin", zh: "奥斯汀" },
    venue: { en: "Wooldridge Square, 900 Guadalupe St", zh: "Wooldridge Square，900 Guadalupe St" },
    tz: "CT",
    day: "2026-12-12",
    region: "south",
    url: DIRECTORY,
    note: { en: "Time on the local poster.", zh: "具体时间见当地海报。" },
  },
  // --- Midwest --------------------------------------------------------------------------
  {
    id: "chicago",
    city: { en: "Chicago", zh: "芝加哥" },
    venue: {
      en: "Allen Lee Plaza, 2301 S. Wentworth Ave, then a march to Chinatown Square",
      zh: "Allen Lee Plaza，2301 S. Wentworth Ave，随后游行至华埠广场",
    },
    start: "13:00",
    tz: "CT",
    day: "2026-12-12",
    region: "midwest",
    url: DIRECTORY,
    note: { en: "Peace rally and march, led by CAAGC.", zh: "由大芝加哥华联会（CAAGC）发起的和平集会与游行。" },
  },
  {
    id: "iowa-city",
    city: { en: "Iowa City", zh: "爱荷华市" },
    venue: { en: "Ped Mall, downtown", zh: "市中心 Ped Mall" },
    tz: "CT",
    day: "2026-12-12",
    region: "midwest",
    url: DIRECTORY,
    note: { en: "Time on the local poster.", zh: "具体时间见当地海报。" },
  },
  {
    id: "st-paul",
    city: { en: "St. Paul, MN", zh: "明尼苏达州圣保罗" },
    day: "2026-12-12",
    region: "midwest",
    url: DIRECTORY,
  },
  {
    id: "twin-cities",
    city: { en: "Twin Cities, MN", zh: "明尼苏达州双城" },
    day: "2026-12-12",
    region: "midwest",
    url: DIRECTORY,
  },
  {
    id: "madison",
    city: { en: "Madison, WI", zh: "威斯康星州麦迪逊" },
    day: "2026-12-12",
    region: "midwest",
    url: DIRECTORY,
  },
  {
    id: "grand-rapids",
    city: { en: "Grand Rapids, MI", zh: "密歇根州大急流城" },
    day: "2026-12-12",
    region: "midwest",
    url: DIRECTORY,
  },
  {
    id: "cleveland",
    city: { en: "Cleveland", zh: "克利夫兰" },
    day: "2026-12-12",
    region: "midwest",
    url: DIRECTORY,
  },
  {
    id: "columbus",
    city: { en: "Columbus", zh: "哥伦布" },
    day: "2026-12-12",
    region: "midwest",
    url: DIRECTORY,
  },
  {
    id: "cincinnati",
    city: { en: "Cincinnati", zh: "辛辛那提" },
    day: "2026-12-12",
    region: "midwest",
    url: DIRECTORY,
  },
  // --- West -----------------------------------------------------------------------------
  {
    id: "san-francisco",
    city: { en: "San Francisco", zh: "旧金山" },
    venue: { en: "843 Stockton St, Chinatown", zh: "华埠 843 Stockton St" },
    start: "10:00",
    tz: "PT",
    day: "2026-12-12",
    region: "west",
    url: BAY_AREA,
    note: { en: "Chinese Consolidated Benevolent Association of America.", zh: "驻美中华总会馆。" },
  },
  {
    id: "cupertino",
    city: { en: "Cupertino", zh: "库比蒂诺" },
    venue: { en: "Cupertino Library, 10800 Torre Ave.", zh: "库比蒂诺图书馆，10800 Torre Ave." },
    start: "10:00",
    tz: "PT",
    day: "2026-12-12",
    region: "west",
    url: BAY_AREA,
    note: { en: "One of six Bay Area gatherings on the shared Luma page.", zh: "湾区六场活动共用同一 Luma 报名页。" },
  },
  {
    id: "oakland",
    city: { en: "Oakland", zh: "奥克兰" },
    venue: { en: "Pacific Renaissance Plaza, 388 9th St, Chinatown", zh: "华埠太平洋文艺复兴广场，388 9th St" },
    start: "12:00",
    tz: "PT",
    day: "2026-12-12",
    region: "west",
    url: BAY_AREA,
  },
  {
    id: "san-jose",
    city: { en: "San José", zh: "圣何塞" },
    venue: { en: "San José City Hall, 200 E. Santa Clara St", zh: "圣何塞市政厅，200 E. Santa Clara St" },
    start: "12:00",
    tz: "PT",
    day: "2026-12-12",
    region: "west",
    url: BAY_AREA,
    note: { en: "Organized by SVCA.", zh: "由硅谷华人协会（SVCA）组织。" },
  },
  {
    id: "fremont",
    city: { en: "Fremont", zh: "弗里蒙特" },
    venue: { en: "Paseo Padre Pkwy & Walnut Ave", zh: "Paseo Padre Pkwy 与 Walnut Ave" },
    start: "15:30",
    end: "16:30",
    tz: "PT",
    day: "2026-12-12",
    region: "west",
    url: BAY_AREA,
  },
  {
    id: "dublin",
    city: { en: "Dublin, CA", zh: "加州都柏林" },
    venue: { en: "Emerald Glen Park, 4201 Central Pkwy", zh: "Emerald Glen Park，4201 Central Pkwy" },
    start: "15:00",
    tz: "PT",
    day: "2026-12-13",
    region: "west",
    url: BAY_AREA,
    note: {
      en: "Sunday gathering, the day after National Jacky Liang Day.",
      zh: "周日场次，为全美梁杰财纪念日的次日。",
    },
  },
  {
    id: "los-angeles",
    city: { en: "Los Angeles", zh: "洛杉矶" },
    venue: { en: "City Hall / Grand Park, 200 N. Spring St", zh: "市政厅／大公园，200 N. Spring St" },
    start: "11:00",
    tz: "PT",
    day: "2026-12-12",
    region: "west",
    url: DIRECTORY,
    note: {
      en: "Free shuttles from Monterey Park, San Gabriel and Chinatown, 10am–1pm.",
      zh: "上午10点至下午1点，蒙特雷公园、圣盖博与华埠有免费接驳车。",
    },
  },
  {
    id: "san-diego",
    city: { en: "San Diego", zh: "圣地亚哥" },
    day: "2026-12-12",
    region: "west",
    url: DIRECTORY,
  },
  {
    id: "seattle",
    city: { en: "Seattle", zh: "西雅图" },
    day: "2026-12-12",
    region: "west",
    url: DIRECTORY,
  },
  {
    id: "portland",
    city: { en: "Portland, OR", zh: "俄勒冈州波特兰" },
    day: "2026-12-12",
    region: "west",
    url: DIRECTORY,
  },
  {
    id: "salt-lake-city",
    city: { en: "Salt Lake City", zh: "盐湖城" },
    day: "2026-12-12",
    region: "west",
    url: DIRECTORY,
  },
  {
    id: "denver",
    city: { en: "Denver", zh: "丹佛" },
    day: "2026-12-12",
    region: "west",
    url: DIRECTORY,
  },
];

/** Cities whose venue and time have been announced. */
export const isConfirmed = (g: Gathering): boolean => g.venue !== undefined;
