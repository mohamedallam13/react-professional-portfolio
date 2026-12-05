from PIL import Image, ImageDraw, ImageFont
import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src','images','projects')
P='/usr/share/fonts/truetype/sand-box/google/Poppins/Poppins-%s.ttf'
M='/usr/share/fonts/truetype/dejavu/DejaVuSansMono%s.ttf'
S=2
BG=(0x11,0x11,0x16); SURF=(0x1b,0x1b,0x23); LINE=(0x34,0x34,0x3f); INK=(0xf5,0xf4,0xf7)
MUTED=(0xbf,0xbe,0xc8); ACC=(0xf0,0xa2,0xc3); WARM=(0xff,0xd0,0xa7); DEEP=(0x14,0x14,0x1a); GREEN=(0xb8,0xe6,0xc1)
def F(w,s): return ImageFont.truetype(P%w,int(s*S))
def FM(s,b=''): return ImageFont.truetype(M%b,int(s*S))
class C:
    def __init__(s):
        s.im=Image.new('RGB',(1280*S,720*S),BG); s.d=ImageDraw.Draw(s.im)
    def rr(s,box,r=14,fill=None,outline=None,w=1):
        x0,y0,x1,y1=[v*S for v in box]; s.d.rounded_rectangle((x0,y0,x1,y1),r*S,fill=fill,outline=outline,width=int(w*S))
    def t(s,xy,text,font,fill=INK,anchor='la'): s.d.text((xy[0]*S,xy[1]*S),text,font=font,fill=fill,anchor=anchor)
    def line(s,pts,fill=LINE,w=2): s.d.line([(x*S,y*S) for x,y in pts],fill=fill,width=int(w*S),joint='curve')
    def arrow(s,a,b,fill=LINE,w=2,head=9):
        import math
        s.line([a,b],fill,w); ang=math.atan2(b[1]-a[1],b[0]-a[0])
        p=[b,(b[0]-head*math.cos(ang-.45),b[1]-head*math.sin(ang-.45)),(b[0]-head*math.cos(ang+.45),b[1]-head*math.sin(ang+.45))]
        s.d.polygon([(x*S,y*S) for x,y in p],fill=fill)
    def save(s,name):
        im=s.im.resize((1280,720),Image.LANCZOS); im.save(os.path.join(OUT,name),optimize=True); print(name,im.size,os.path.getsize(os.path.join(OUT,name)))
def frame(c,title,tag,caption):
    c.rr((56,40,1224,680),18,fill=SURF,outline=LINE)
    c.t((80,62),title,F('SemiBold',22)); c.t((1200,70),tag,F('Medium',13),MUTED,'ra')
    c.line([(56,100),(1224,100)]); c.t((80,646),caption,F('Regular',13),MUTED)
def panel(c,box,title):
    c.rr(box,12,fill=DEEP,outline=LINE); c.t((box[0]+18,box[1]+16),title,F('Medium',14),MUTED)

# 1 ---------------------------------------------------------------- process mining
c=C(); frame(c,'Process Mining Agent Evals','Python · pm4py · MCP','Illustrative example on a synthetic order-to-cash event log.')
panel(c,(80,124,684,628),'Process map the agent works from')
nodes=[('Create order',(112,200)),('Check credit',(282,200)),('Approve',(452,200)),('Ship',(452,340)),('Invoice',(282,340)),('Payment',(112,340))]
W,H=130,46
box={}
for n,(x,y) in nodes:
    box[n]=(x,y,x+W,y+H); c.rr(box[n],10,fill=SURF,outline=LINE,w=1.5); c.t((x+W/2,y+H/2),n,F('Medium',14),INK,'mm')
def mid(n,side):
    x0,y0,x1,y1=box[n]; return {'r':(x1,(y0+y1)/2),'l':(x0,(y0+y1)/2),'t':((x0+x1)/2,y0),'b':((x0+x1)/2,y1)}[side]
c.arrow(mid('Create order','r'),mid('Check credit','l'),MUTED)
c.arrow(mid('Check credit','r'),mid('Approve','l'),ACC,4)
c.arrow(mid('Approve','b'),mid('Ship','t'),MUTED)
c.arrow(mid('Ship','l'),mid('Invoice','r'),MUTED)
c.arrow(mid('Invoice','l'),mid('Payment','r'),MUTED)
# rework loop on Approve
x0,y0,x1,y1=box['Approve']
c.line([(x1-30,y0),(x1-30,y0-34),(x1-100,y0-34),(x1-100,y0-4)],WARM,3); c.arrow((x1-100,y0-14),(x1-100,y0-1),WARM,3,8)
c.t((x1-65,y0-52),'rework loop',F('Medium',12),WARM,'mm')
c.t((228,176),'bottleneck',F('Medium',12),ACC,'mm')
# out-of-order marker
c.t((282,404),'invoice before shipping',F('Medium',12),WARM,'mm')
c.rr((200,392,364,416),12,outline=WARM,w=1)
# legend
c.rr((112,500,132,512),4,fill=ACC); c.t((142,497),'bottleneck',F('Regular',13),MUTED)
c.rr((252,500,272,512),4,fill=WARM); c.t((282,497),'rework / out-of-order step',F('Regular',13),MUTED)
c.t((112,545),'The agent reads structured tool results, not raw CSV files.',F('Regular',14),MUTED)
panel(c,(708,124,1200,628),'Agent run and evaluation')
lines=[('$ run --scenario order-to-cash',INK),('',INK),('tool call  process map',GREEN),('tool call  bottlenecks',GREEN),('tool call  rework loops',GREEN),('tool call  conformance check',GREEN),('',INK),('findings',ACC),('  bottleneck  Check credit → Approve',INK),('  rework      Approve repeated',INK),('  order       Invoice before Ship',INK),('',INK),('compare with ground truth',ACC),('  planted problems  vs  findings',MUTED),('',INK),('injected text in data  ignored',WARM)]
y=170
for txt,col in lines:
    c.t((732,y),txt,FM(14),col); y+=26
c.save('process-mining.png')

# 2 ---------------------------------------------------------------- accounts audit
c=C(); frame(c,'Accounts Audit and Control','Google Apps Script · Gemini','Schematic mock-up with placeholder labels. No real data.')
panel(c,(80,124,560,628),'Sources reconciled')
srcs=['Identity','Collaboration','Workforce','Membership','Usage']
y=166
for s in srcs:
    c.rr((104,y,300,y+44),10,fill=SURF,outline=LINE); c.t((122,y+22),s,F('Medium',14),INK,'lm'); c.arrow((300,y+22),(344,y+22),MUTED,2,7); y+=62
c.rr((344,166,536,466),12,fill=SURF,outline=ACC,w=1.5)
c.t((440,184),'Findings',F('SemiBold',15),ACC,'ma')
rows=['account-001 mismatch','account-002 inactive','account-003 stale','account-004 mismatch']
yy=222
for r in rows:
    c.rr((356,yy,524,yy+36),8,fill=DEEP,outline=LINE); c.t((366,yy+18),r,FM(11.5),MUTED,'lm'); yy+=48
c.t((104,590),'placeholder rows · sample labels',F('Regular',12),MUTED)
panel(c,(584,124,1200,628),'Ask the audit agent')
c.rr((830,166,1176,226),12,fill=SURF,outline=LINE); c.t((848,196),'Which paid accounts are stale?',F('Regular',14),INK,'lm')
c.t((608,252),'Agent',F('Medium',12),MUTED)
for i,lab in enumerate(['read-only tool call','read-only tool call','read-only tool call']):
    x=608+i*172; c.rr((x,278,x+160,308),15,outline=GREEN,w=1.3); c.t((x+80,293),lab,F('Medium',12),GREEN,'mm')
c.rr((608,326,1000,420),12,fill=SURF,outline=LINE)
c.t((626,346),'Answer built from tool results:',F('Regular',13),MUTED)
yy=372
for w in [340,280]:
    c.rr((626,yy,626+w,yy+10),5,fill=LINE); yy+=20
c.rr((608,456,1176,508),10,outline=LINE); c.t((626,482),'Bounded loop: a fixed number of tool calls per question',F('Regular',13),MUTED,'lm')
c.rr((608,524,1176,576),10,outline=ACC,w=1.3); c.t((626,550),'Role checked on the server for every question',F('Medium',13),ACC,'lm')
c.save('hellofresh-audit.png')

# 3 ---------------------------------------------------------------- reconciliation
c=C(); frame(c,'Payment-to-Cash Reconciliation','Event-driven · idempotent','Flow diagram. No customer or bank data shown.')
steps=[('Bank feed','event-driven'),('Ingest','idempotent'),('Matching','receipt to transfer'),('Settlement','daily statement')]
bw,bh,gap=216,120,60
x=104
pos=[]
for i,(a,b) in enumerate(steps):
    hi=(i==2)
    c.rr((x,200,x+bw,200+bh),14,fill=SURF if not hi else (0x2a,0x1f,0x29),outline=ACC if hi else LINE,w=2 if hi else 1.5)
    c.t((x+bw/2,236),a,F('SemiBold',20),INK,'mm'); c.t((x+bw/2,276),b,F('Regular',14),MUTED,'mm')
    pos.append((x,x+bw))
    if i<3: c.arrow((x+bw+6,260),(x+bw+gap-6,260),ACC if i==1 else MUTED,3,10)
    x+=bw+gap
mx0,mx1=pos[2]
c.t(((mx0+mx1)/2,352),'92% auto-match',F('Bold',24),ACC,'mm')
c.rr((mx0,400,mx1,452),12,outline=WARM,w=1.5); c.t(((mx0+mx1)/2,426),'Remainder: unmatched',F('Medium',14),WARM,'mm')
c.arrow(((mx0+mx1)/2,372),((mx0+mx1)/2,398),WARM,2,8)
c.rr((pos[3][0],400,pos[3][1],452),12,outline=LINE,w=1.5); c.t(((pos[3][0]+pos[3][1])/2,426),'Statement settled',F('Medium',14),INK,'mm')
c.arrow(((pos[3][0]+pos[3][1])/2,324),((pos[3][0]+pos[3][1])/2,398),MUTED,2,8)
c.rr((104,512,1176,576),12,fill=DEEP,outline=LINE)
c.t((128,544),'Least-privilege database access  ·  built for two businesses',F('Medium',15),MUTED,'lm')
c.save('reconciliation.png')
