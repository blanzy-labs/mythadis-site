#!/usr/bin/env python3
"""Regenerate the original Mythadis typographic cards from the owned insignia.
Requires Pillow and Liberation Sans/DejaVu Mono; no network, stock assets or AI-generated logos.
Run from repo root. Video is optional and requires ffmpeg.
"""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import subprocess
P=Path('public'); B=P/'brand'; B.mkdir(exist_ok=True)
logo=Image.open(P/'labs/mythadis-mission.webp').convert('RGBA')
paper='#F3E5BD'; ink='#15110E'; red='#B93A2B'; gold='#E2B547'; teal='#356E70'; green='#B9F1B1'; dark='#172B22'
fonts={'headline':'/usr/share/fonts/truetype/liberation/LiberationSans-BoldItalic.ttf','bold':'/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf','regular':'/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf','mono':'/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'}
def f(style,sz):return ImageFont.truetype(fonts[style],sz)
def fit(d,t,style,sz,maxw):
 while d.textlength(t,font=f(style,sz)) > maxw and sz>14: sz-=1
 return f(style,sz)
def draw_logo(im,x,y,s):
 a=logo.resize((s,s),Image.Resampling.LANCZOS);im.paste(a,(x,y),a)
def card(path,category,lines,sub,screen,screen_label,*,w=1200,h=630,accent=red,foot='MYTHADIS.COM',side='HOS',screen2=None):
 im=Image.new('RGB',(w,h),paper); d=ImageDraw.Draw(im)
 # A restrained print frame and a three-colour mission stripe.
 d.rectangle((15,15,w-16,h-16),outline=ink,width=5)
 d.rectangle((34,34,w-35,115),fill=ink)
 draw_logo(im,48,44,62)
 d.text((126,52),'MYTHADIS LABS',font=f('headline',43),fill=paper)
 d.text((w-52,64),category,font=fit(d,category,'mono',17,w//2-122),fill=gold,anchor='ra')
 left=60; panel_w=int(w*.36); panel_x=w-panel_w-56
 d.text((left,145),side,font=f('mono',22),fill=ink)
 y=192
 available=panel_x-left-29
 headline_size=min(89,int(h*.132))
 for i,line in enumerate(lines):
  font=fit(d,line,'headline',headline_size,available)
  d.text((left,y),line,font=font,fill=accent if i==len(lines)-1 else ink)
  y+=headline_size+3
 # Line-wrap with a consistent font; no rasterized fake metrics.
 sy=max(y+18,h-175)
 words=sub.split(); paragraphs=[]; line=''
 for word in words:
  candidate=(line+' '+word).strip()
  if d.textlength(candidate,font=f('regular',26))>available:paragraphs.append(line);line=word
  else:line=candidate
 if line:paragraphs.append(line)
 for i,line in enumerate(paragraphs): d.text((left,sy+i*31),line,font=f('regular',26),fill=ink)
 x=panel_x; top=146; bottom=h-77
 d.rounded_rectangle((x+8,top+8,w-47,bottom+8),radius=18,fill='#A18451')
 d.rounded_rectangle((x,top,w-56,bottom),radius=18,fill='#282A25',outline=ink,width=5)
 d.text((x+19,top+18),screen_label,font=fit(d,screen_label,'mono',15,panel_w-38),fill=paper)
 d.rounded_rectangle((x+18,top+52,w-74,bottom-43),radius=13,fill=dark,outline='#47584A',width=3)
 screen_font=fit(d,screen,'headline',100,panel_w-65)
 center=(x+w-56)//2
 cy=(top+52+bottom-43)//2
 d.text((center,cy-12 if screen2 else cy),screen,font=screen_font,fill=green,anchor='mm')
 if screen2:d.text((center,cy+screen_font.size//2+17),screen2,font=fit(d,screen2,'regular',21,panel_w-72),fill=green,anchor='mm')
 for i,color in enumerate((green,gold,red)):d.ellipse((w-123+17*i,bottom-28,w-114+17*i,bottom-19),fill=color)
 d.rectangle((34,h-52,w-35,h-35),fill=ink)
 for a,b,c in [(34,272,gold),(272,440,red),(440,615,teal)]:d.rectangle((a,h-52,b,h-35),fill=c)
 d.text((w-47,h-44),foot,font=f('mono',12),fill=paper,anchor='rm')
 # palette keeps distribution small and crisp; raster PNG is compatible with social crawlers.
 im.quantize(colors=160,method=Image.Quantize.MEDIANCUT).save(path,optimize=True)
card(P/'mythadis-social-card.png','HOUSEHOLD INTELLIGENCE',['YOUR HOME','SHOULD UNDERSTAND','YOUR WORLD.'],'Building the Home Operating System.','HOS','RESEARCH & DEVELOPMENT',side='HOME OPERATING SYSTEM',screen2='Observe. Understand. Assist.')
card(B/'hos-social.png','HOME OPERATING SYSTEM',['A HOME THAT','UNDERSTANDS.'],'A vision for a more aware, more useful home.','HOS','RESEARCH & DEVELOPMENT',side='HOS',screen2='Observe. Understand. Assist.')
card(B/'wire-social.png','THE WIRE',['KNOW MORE.','MAKE BETTER','DECISIONS.'],'Consumer technology, news and practical guidance.','THE WIRE','NEWSROOM',side='PUBLIC EDITORIAL')
card(B/'before-you-buy-social.png','BEFORE YOU BUY',['KNOW','BEFORE','YOU BUY.'],'Retailer. Product. Privacy. Support.','KNOW FIRST','CONSUMER DESK',side='THE WIRE')
# Reusable 16:9 title cards for silent video and future Wire productions.
card(B/'wire-intro.png','THE WIRE',['KNOW MORE.','MAKE BETTER','DECISIONS.'],'News and practical guidance from Mythadis Labs.','THE WIRE','NEWSROOM',side='PUBLIC EDITORIAL',w=1280,h=720)
card(B/'wire-outro.png','MYTHADIS LABS',['KEEP','EXPLORING.'],'Read the sources. Explore our household intelligence work.','THE WIRE','MYTHADIS.COM/WIRE',side='KNOW MORE',w=1280,h=720)
card(B/'introduction-01.png','HOUSEHOLD INTELLIGENCE',['YOUR HOME','SHOULD UNDERSTAND','YOUR WORLD.'],'We are building a Home Operating System.','HOS','RESEARCH & DEVELOPMENT',side='MYTHADIS LABS',w=1280,h=720)
card(B/'introduction-02.png','HOS',['OBSERVE.','UNDERSTAND.','ASSIST.'],'Our vision: more awareness and better decisions.','HOS','PLANNED CAPABILITIES',side='HOME OPERATING SYSTEM',w=1280,h=720)
card(B/'introduction-03.png','BEFORE YOU BUY',['KNOW','BEFORE','YOU BUY.'],'Practical shopping guides available to read today.','KNOW FIRST','THE WIRE / CONSUMER DESK',side='CONSUMER INTELLIGENCE',w=1280,h=720)
card(B/'introduction-04.png','THE LAB',['BUILD.','TEST.','LEARN.'],'Follow the research. We prove what we claim.','THE LAB','HOS RESEARCH',side='ENGINEERING JOURNAL',w=1280,h=720)
# A silent accessible text-led 20-second brand introduction. No third-party footage or music.
inputs=[]
for name in ['introduction-01','introduction-02','introduction-03','introduction-04']:
 inputs+=['-loop','1','-t','5','-i',str(B/(name+'.png'))]
filters=';'.join(f'[{i}:v]format=yuv420p,fps=24,fade=t=in:st=0:d=0.25,fade=t=out:st=4.75:d=0.25[v{i}]' for i in range(4))+';[v0][v1][v2][v3]concat=n=4:v=1:a=0[v]'
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*inputs,'-filter_complex_threads','1','-filter_complex',filters,'-map','[v]','-c:v','libx264','-preset','fast','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart',str(B/'mythadis-intro.mp4')],check=True)
