import pymupdf as f, json, re, collections
books=['sl-handbook','sl-world-guide','sl-stonewalkers','sl-first-step','sl-welcome','mb-handbook','mb-world-guide','mb-legacy']
res={}
for s in books:
    d=f.open('src/'+s+'.pdf')
    # offset from footers
    offs=collections.Counter()
    for i in range(10,min(d.page_count,120)):
        p=d[i]; H=p.rect.height
        for b in p.get_text('words'):
            if b[1]>H*0.93 and re.fullmatch(r'\d{1,3}',b[4]): offs[i+1-int(b[4])]+=1
    off=offs.most_common(1)[0][0] if offs else 0
    ents=[]; cur=None
    for i in range(1,8):
        t=d[i].get_text()
        if 'Contents' not in t and 'CONTENTS' not in t and not ents: continue
        lines=[l.strip() for l in t.split('\n') if l.strip()]
        buf=''
        for l in lines:
            m=re.match(r'^(.*?)[\s\.]*\.\s*\.?\s*(\d{1,3})$',l) or re.match(r'^(.*?)\s+\.{2,}\s*(\d{1,3})$',l)
            if m and '.' in l:
                title=(buf+' '+m.group(1)).strip().rstrip('. '); buf=''
                ents.append([2,title,int(m.group(2))])
            elif re.match(r'^(Chapter|Part|Appendix|Introduction|Tracking|The Next|Glossary|Character Sheet)',l) and not re.search(r'\d$',l):
                ents.append([1,l,None]); buf=''
            elif l in('Contents','CONTENTS') or re.fullmatch(r'\d+',l): pass
            else:
                buf=(buf+' '+l).strip() if len(buf)<60 else l
    for j,e in enumerate(ents):
        if e[2] is None:
            nx=[x[2] for x in ents[j+1:] if x[2]]; e[2]=nx[0] if nx else 0
    res[s]={'off':off,'toc':ents}
    print(s,'off',off,len(ents))
json.dump(res,open('contents.json','w'),ensure_ascii=False,indent=0)
