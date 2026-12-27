import re,sys
src,slug,title=sys.argv[1:4]; ch=[]; 
for l in open(src,encoding='utf-8'):
    l=l.strip()
    if l.startswith('=='): ch.append((l,[]))
    elif l: ch[-1][1].append(l)
seg=[x for _,s in ch for x in s]; w=lambda s:len(re.findall(r'\w+',s)); n=sum(map(w,seg))
open(f'01-SCRIPT-{slug}.txt','w',encoding='utf-8').write(title+'\n\n'+'\n\n'.join(h+'\n'+'\n'.join(s) for h,s in ch)+f'\n\n({n} chữ, khoảng {n/190:.1f} phút đọc)\n')
open(f'02-VOICE-{slug}.txt','w',encoding='utf-8').write(' |\n'.join(seg))
open(f'02-VOICE-TRON-{slug}.txt','w',encoding='utf-8').write('\n\n'.join('\n'.join(s) for _,s in ch)+'\n')
r=lambda f:open(f,encoding='utf-8').read(); a=r(f'02-VOICE-{slug}.txt').replace(' |','').split(); print('khop',a==r(f'02-VOICE-TRON-{slug}.txt').split(),'doan',len(seg),'chu',n,'phut',round(n/190,1))
cau=[c for s in seg for c in re.split(r'(?<=[.?!])\s+',s)]; d=[c for c in cau if w(c)>18]; print('cau',len(cau),'dai>18:',len(d),d); print('doan>32:',[i for i,s in enumerate(seg,1) if w(s)>32],'so:',[s for s in seg if re.search(r'\d',s)])
i=0
for h,s in ch: print(f'{h[3:]}: {i+1}-{i+len(s)} | {sum(map(w,s))} chu {sum(map(w,s))/n:.0%}'); i+=len(s)
for i,s in enumerate(seg,1):
    if re.search('đứng sau|đứng trước|Giặc chỉ|nút|Bầu nước|bầu nước|ăn trước|gươm|dùi|voi|hô tên|người đánh trống|gõ',s): print(i,s[:80])
