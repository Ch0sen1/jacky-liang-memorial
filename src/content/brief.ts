import type { Localized } from "../i18n/types";

export interface BriefFact {
  label: Localized;
  text: Localized;
}

/** The five lines a reader needs before anything else on the page. */
export const BRIEF_FACTS: readonly BriefFact[] = [
  {
    label: { en: "Who", zh: "他是谁" },
    text: {
      en: "Jie Cai “Jacky” Liang, 42, a chef in Brooklyn, from Enping in Guangdong.",
      zh: "梁杰财（Jacky），42岁，布鲁克林厨师，广东恩平人。",
    },
  },
  {
    label: { en: "What happened", zh: "发生了什么" },
    text: {
      en: "Three teenagers beat him on a D train at Fort Hamilton Parkway on the night of 25 November. He died on 4 December.",
      zh: "11月25日晚，在Fort Hamilton Parkway站的D车上被三名少年殴打；12月4日去世。",
    },
  },
  {
    label: { en: "The charges", zh: "案子现在" },
    text: {
      en: "Three arrested. The 17-year-old is charged as an adult; the 13- and 15-year-old are in Family Court. All deny the charges.",
      zh: "三人被捕。17岁按成人程序受审，13岁和15岁在家庭法院；目前均不认罪。",
    },
  },
  {
    label: { en: "Next dates", zh: "接下来的日子" },
    text: {
      en: "14 December: the 17-year-old’s arraignment and retention hearing. 18 December: the funeral, reported by a community leader, not yet confirmed by the family.",
      zh: "12月14日：17岁被告提审及保留聆讯。12月18日：葬礼，据侨领说法，家属尚未确认。",
    },
  },
  {
    label: { en: "The money", zh: "善款" },
    text: {
      en: "$11.1 million raised for his wife, son and mother; the goal is $12.1 million.",
      zh: "为他的妻子、儿子和母亲筹到1100万美元，目标1210万。",
    },
  },
];
