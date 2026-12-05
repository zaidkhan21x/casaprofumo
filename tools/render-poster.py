import numpy as np
from PIL import Image
P=np.array([26,18,32])/255; S=np.array([238,232,240])/255; C=np.array([240,162,59])/255
def h(x,y): return np.modf(np.sin(x*127.1+y*311.7)*43758.5453)[0]%1.0
def n(x,y):
    ix,iy=np.floor(x),np.floor(y); fx,fy=x-ix,y-iy
    ux,uy=fx*fx*(3-2*fx),fy*fy*(3-2*fy)
    a=h(ix,iy);b=h(ix+1,iy);c=h(ix,iy+1);d=h(ix+1,iy+1)
    return (a+(b-a)*ux)*(1-uy)+(c+(d-c)*ux)*uy
def fbm(x,y):
    v=0;a=.5
    for i in range(5):
        v=v+a*n(x,y); x,y=1.6*x-1.2*y,1.2*x+1.6*y; a*=.5
    return v
def render(W,H,t=3.0,mouse=(.62,.5),spray=0.0,nozzle=(.68,.78)):
    yy,xx=np.mgrid[0:H,0:W].astype(np.float64)
    u=xx/W; v=1-yy/H; ar=W/H
    px=u*ar; py=v.copy()
    mx,my=mouse[0]*ar,mouse[1]
    dx,dy=px-mx,py-my; dm=np.sqrt(dx*dx+dy*dy); s=np.exp(-dm*3.2)*.55
    px,py=px-dy*s,py+dx*s
    nx,ny=nozzle[0]*ar,nozzle[1]
    tt=t*.035
    qx=fbm(px*1.3,py*1.3+tt); qy=fbm(px*1.3+5.2-tt,py*1.3+1.3-tt)
    rx=fbm(px*1.5+3*qx+1.7+tt*1.4,py*1.5+3*qy+9.2+tt*1.4); ry=fbm(px*1.5+3*qx+8.3-tt*1.2,py*1.5+3*qy+2.8-tt*1.2)
    f=fbm(px*1.15+2.6*rx,py*1.15+2.6*ry-tt*2)
    silk=np.clip((f-.5)/.45,0,1); silk=silk*silk*(3-2*silk)+f**3*.55
    vx,vy=(u-.62)*1.15,(v-.5); vl=np.sqrt(vx*vx+vy*vy); vig=np.clip((1.35-vl)/1.2,0,1); vig=vig*vig*(3-2*vig)
    ddx,ddy=px-nx,py-ny
    plume=np.exp(-((ddx*1.1)**2+(ddy*1.8)**2)*5)*spray*(.55+.9*fbm(px*4,py*4-t*.5))
    glow=np.exp(-dm*2.4)
    cone=np.clip(1-np.abs(u-nozzle[0])*ar/(.12+(1-v)*.6)/.6,0,1); cone=cone*cone*(3-2*cone)
    sp=np.clip((v+.2)/1.1,0,1); spot=cone*(.3+.9*f)*(sp*sp*(3-2*sp))
    k=np.clip(silk*.38*vig+spot*.2+glow*.08+plume*.5,0,.85)[...,None]
    col=P*(1-k)+S*k + C*(plume*.16+glow*.025)[...,None]
    rng=np.random.default_rng(1); col+= (rng.random((H,W,1))-.5)*.02
    return Image.fromarray((np.clip(col,0,1)*255).astype(np.uint8))
if __name__=='__main__':
    import sys
    im=render(960,540,t=5.0,nozzle=(.68,.78))
    im.resize((1920,1080),Image.BICUBIC).save('/home/claude/gen/hero-poster.jpg',quality=86,optimize=True,progressive=True)
    im2=render(960,540,t=8.0,mouse=(.7,.55),spray=1.0,nozzle=(.72,.62))
    im2.save('/home/claude/gen/hero-spray.jpg',quality=88)
    print('ok')
