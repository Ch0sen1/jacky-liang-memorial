// The family's lawyers: who they are and where they trained. Shown under "The case".
// On 14 December 2026 the family changed counsel; the Mo Firm (Hugh Mo) took over from
// the Groombridge Wu team below, who are kept here as the team that held the case before.
import type { Localized } from "../i18n/types";
import type { Source } from "./types";

export interface Ranking {
  /** "college" = U.S. News national universities; "law" = law schools; "ip" = IP law specialty. */
  kind: "college" | "law" | "ip";
  rank: number;
}

export interface School {
  level: "undergrad" | "law";
  name: Localized;
  detail: Localized;
  rankings: Ranking[];
}

export interface Lawyer {
  id: string;
  name: string;
  /** Chinese name, only when a source gives one. */
  nameZh?: string;
  photo: string;
  title: Localized;
  /** What they have done for the family, in one line. */
  onCase: Localized;
  schools: School[];
  years: { value: string; estimated: boolean };
  cases: Localized;
  casesNote: Localized;
}

export const LAWYERS: Lawyer[] = [
  {
    id: "jennifer-wu",
    name: "Jennifer H. Wu",
    photo: "/media/lawyers/jennifer-wu.jpg",
    title: { en: "Founding partner · patent trials and appeals", zh: "创始合伙人 · 专利庭审与上诉" },
    onCase: {
      en: "Led the team and spoke for the family until 14 December",
      zh: "牵头人，代表家属发言；12月14日卸任",
    },
    schools: [
      {
        level: "undergrad",
        name: { en: "Harvard University", zh: "哈佛大学" },
        detail: { en: "A.B., biochemical sciences", zh: "生物化学学士" },
        rankings: [{ kind: "college", rank: 3 }],
      },
      {
        level: "law",
        name: { en: "NYU School of Law", zh: "纽约大学法学院" },
        detail: { en: "J.D., 2004", zh: "法律博士，2004年" },
        rankings: [
          { kind: "law", rank: 7 },
          { kind: "ip", rank: 3 },
        ],
      },
    ],
    years: { value: "22", estimated: false },
    cases: { en: "12+", zh: "12+" },
    casesNote: {
      en: "clients in anti-Asian violence cases, pro bono",
      zh: "位反亚裔暴力案当事人（无偿）",
    },
  },
  {
    id: "chih-wei-wu",
    name: "Chih-wei Wu",
    nameZh: "吴治玮",
    photo: "/media/lawyers/chih-wei-wu.jpg",
    title: { en: "Associate · patent litigation", zh: "律师 · 专利诉讼" },
    onCase: {
      en: "Explains the sentencing limits and the push for reform",
      zh: "向媒体解读量刑上限与修法诉求",
    },
    schools: [
      {
        level: "undergrad",
        name: { en: "University of Chicago", zh: "芝加哥大学" },
        detail: { en: "B.S., biological chemistry", zh: "生物化学学士" },
        rankings: [{ kind: "college", rank: 9 }],
      },
      {
        level: "law",
        name: { en: "George Washington University Law School", zh: "乔治·华盛顿大学法学院" },
        detail: { en: "J.D. with honors", zh: "法律博士，荣誉毕业" },
        rankings: [
          { kind: "law", rank: 26 },
          { kind: "ip", rank: 5 },
        ],
      },
    ],
    years: { value: "5", estimated: true },
    cases: { en: "Not public", zh: "未公开" },
    casesNote: { en: "the firm does not publish case counts", zh: "律所未公布代理案件数" },
  },
  {
    id: "aileen-huang",
    name: "Aileen Huang",
    photo: "/media/lawyers/aileen-huang.jpg",
    title: {
      en: "Associate · pharmaceutical and software patent litigation",
      zh: "律师 · 医药与软件专利诉讼",
    },
    onCase: { en: "Attended the December 7 Family Court hearing", zh: "12月7日出席家事法庭聆讯" },
    schools: [
      {
        level: "undergrad",
        name: { en: "Princeton University", zh: "普林斯顿大学" },
        detail: { en: "A.B., chemistry, summa cum laude", zh: "化学学士，最高荣誉" },
        rankings: [{ kind: "college", rank: 2 }],
      },
      {
        level: "law",
        name: { en: "Columbia Law School", zh: "哥伦比亚大学法学院" },
        detail: {
          en: "J.D.; then clerk to Judge Raymond T. Chen, Federal Circuit",
          zh: "法律博士；后任联邦巡回上诉法院陈法官助理",
        },
        rankings: [
          { kind: "law", rank: 9 },
          { kind: "ip", rank: 7 },
        ],
      },
    ],
    years: { value: "5", estimated: true },
    cases: { en: "Not public", zh: "未公开" },
    casesNote: { en: "the firm does not publish case counts", zh: "律所未公布代理案件数" },
  },
];

export const LAWYER_SOURCES: Source[] = [
  { name: "Groombridge Wu: Jennifer H. Wu", url: "https://www.groombridgewu.com/our-team/jennifer-h-wu/" },
  { name: "Groombridge Wu: Chih-wei Wu", url: "https://www.groombridgewu.com/our-team/chih-wei-wu/" },
  { name: "Groombridge Wu: Aileen Huang", url: "https://www.groombridgewu.com/our-team/aileen-huang/" },
  { name: "NYU Law", url: "https://www.law.nyu.edu/news/Jennifer-wu-patent-litigation-anti-asian-violence" },
  {
    name: "VOA 中文",
    url: "https://www.voachinese.com/a/exclusive-interview-jie-cai-liang-lawyer-20261208/8232596.html",
  },
  { name: "U.S. News", url: "https://www.usnews.com/best-graduate-schools/top-law-schools/law-rankings" },
];
