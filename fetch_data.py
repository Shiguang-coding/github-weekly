#!/usr/bin/env python3
"""抓取 GitHub Trending weekly 前 10，写入 data.json。供 GitHub Actions 每周自动运行。"""
import json, re, urllib.request, datetime
req=urllib.request.Request("https://github.com/trending?since=weekly",headers={"User-Agent":"Mozilla/5.0"})
html=urllib.request.urlopen(req,timeout=30).read().decode("utf-8","ignore")
articles=re.findall(r'<article class="Box-row">(.*?)</article>',html,re.S)
projects=[]
for i,a in enumerate(articles[:10],1):
    m=re.search(r'<h2[^>]*>.*?href="/([\w.-]+/[\w.-]+)"',a,re.S)
    if not m: continue
    repo=m.group(1)
    desc=re.search(r'<p class="col-9[^"]*">(.*?)</p>',a,re.S)
    desc=re.sub(r"<[^>]+>","",desc.group(1)).strip() if desc else ""
    gain=re.search(r'([\d,]+) stars this week',a)
    lang=re.search(r'itemprop="programmingLanguage">([^<]+)<',a)
    total=re.search(r'href="/'+re.escape(repo)+r'/stargazers"[^>]*>.*?</svg>\s*([\d,]+)',a,re.S)
    projects.append({"rank":i,"repo":repo,"name":repo.split("/")[1],"desc":desc,
      "gain":int(gain.group(1).replace(",","")) if gain else 0,
      "total":int(total.group(1).replace(",","")) if total else 0,
      "lang":lang.group(1).strip() if lang else ""})
today=datetime.date.today(); start=today-datetime.timedelta(days=7)
out={"updated":today.isoformat(),"range":f"{start.month}月{start.day}日 – {today.month}月{today.day}日","projects":projects}
open("data.json","w",encoding="utf-8").write(json.dumps(out,ensure_ascii=False,indent=2))
try: hist=json.load(open("history.json",encoding="utf-8"))
except Exception: hist=[]
hist=[h for h in hist if h.get("updated")!=out["updated"]]
json.dump([out]+hist,open("history.json","w",encoding="utf-8"),ensure_ascii=False,indent=2)
print(f"updated {len(projects)} projects")