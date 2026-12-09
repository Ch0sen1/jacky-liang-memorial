"""Marches, rallies and vigils for Jacky, with reported crowd sizes.

Only crowd numbers that a news outlet or the police actually reported go in `crowd`.
Leave it as None when no number was reported; the page then shows "Not reported".
The headline total adds up the reported numbers only, so it is a floor, not an estimate.
"""

AS_OF = "2026-12-08"

# date, place (en, zh), what (en, zh), crowd (int or None), crowd label (en, zh), sources
HELD = [
    dict(date="2026-12-05", place=("Brooklyn Bridge, New York", "纽约布鲁克林大桥"),
         what=("Rally at Cadman Plaza, march to City Hall", "卡德曼广场集会，游行至市政厅"),
         crowd=10000, label=("About 10,000 (NYPD estimate)", "约1万人（纽约警方估计）"),
         src=[("Fox News", "https://www.foxnews.com/us/thousands-march-brooklyn-bridge-chant-where-mamdani-after-chefs-brutal-death"),
              ("Wikipedia / World Journal", "https://en.wikipedia.org/wiki/Killing_of_Jacky_Jie_Cai_Liang")]),
    dict(date="2026-12-05", place=("San Francisco City Hall", "旧金山市政厅"),
         what=("Candlelight vigil", "烛光悼念"),
         crowd=75, label=("50 to 100 reported", "据报50至100人"),
         src=[("SF Chronicle", "https://www.sfchronicle.com/sf/article/san-francisco-mourns-nyc-subway-attack-victim-22566564.php"),
              ("AsAmNews", "https://sanfrancisco.asamnews.com/2026/12/06/new-york-and-san-francisco-gather-to-honor-brooklyn-chef-and-call-for-safer-communities/")]),
    dict(date="2026-12-05", place=("Chinatown, Chicago", "芝加哥华埠"),
         what=("Rally", "集会"), crowd=None, label=None,
         src=[("CBS Chicago", "https://www.cbsnews.com/chicago/news/rally-chicago-chinatown-immigrant-chef-dies-nyc-subway-beating/")]),
    dict(date="2026-12-06", place=("Mountain View, California", "加州山景城"),
         what=("Street memorial", "街头纪念点"), crowd=None, label=None,
         src=[("ABC7 San Francisco", "https://abc7news.com/post/bay-area-memorial-mountain-view-honors-chef-jacky-liang-killed-brooklyn-new-york-city-subway-attack/20128665/")]),
    dict(date="2026-12-07", place=("Family Court, Brooklyn", "布鲁克林家事法庭"),
         what=("Demonstration outside the hearing", "庭外示威"), crowd=None, label=None,
         src=[("amNY", "https://www.amny.com/news/jacky-liang-teens-charges-upgraded-brooklyn-subway/"),
              ("PBS", "https://pbs.org/newshour/show/beating-death-of-chinese-immigrant-chef-sparks-protests-for-justice-and-safer-nyc-subways")]),
    dict(date="2026-12-07", place=("Fort Lee, New Jersey", "新泽西州李堡"),
         what=("Candlelight vigil", "烛光悼念"), crowd=None, label=None,
         src=[("Reuters", "https://x.com/Reuters/status/2130243488121848056"),
              ("The Guardian", "https://www.theguardian.com/us-news/2026/dec/08/new-york-chef-subway-killing-no-hate-crime-evidence")]),
]

# "National Jacky Liang Day", Saturday Dec 12, called by United Chinese Americans (UCA).
UPCOMING = dict(
    date="2026-12-12",
    name=("National Jacky Liang Day", "全美梁杰财纪念日"),
    cities=[
        ("New York", "纽约"), ("Boston", "波士顿"), ("New Jersey", "新泽西"), ("Philadelphia", "费城"),
        ("Washington, D.C.", "华盛顿"), ("Pittsburgh", "匹兹堡"), ("North Carolina", "北卡罗来纳"), ("Miami", "迈阿密"),
        ("Iowa City", "爱荷华市"), ("Chicago", "芝加哥"), ("St. Louis", "圣路易斯"), ("Dallas", "达拉斯"),
        ("Houston", "休斯敦"), ("Austin", "奥斯汀"), ("Salt Lake City", "盐湖城"), ("Seattle", "西雅图"),
        ("Portland", "波特兰"), ("San Francisco", "旧金山"), ("Silicon Valley", "硅谷"), ("Los Angeles", "洛杉矶"),
        ("San Diego", "圣地亚哥"),
    ],
    src=[("AP", "https://apnews.com/article/jacky-liang-new-york-subway-asian-american-c902a8190b87fc07cb9d7acd4c040b0c"),
         ("World Journal", "https://www.worldjournal.com/wj/story/121469/9928229"),
         ("KSDK", "https://yahoo.com/news/us/articles/st-louis-asian-pacific-american-010210228.html")],
)
