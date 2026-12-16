import cv2, numpy as np, sys
im=cv2.imread('/tmp/bg/notext.png')
H,W=im.shape[:2]; k=W/1654
g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
dark=(g<110).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(dark,8)
boxes={'str':(648,352,838,478),'agi':(648,482,795,592),'pre':(636,596,848,768),'tou':(636,762,838,885)}
mask=np.zeros((H,W),np.uint8)
for name,(x0,y0,x1,y1) in boxes.items():
    X0,Y0,X1,Y1=[int(v*k) for v in (x0,y0,x1,y1)]
    for i in range(1,n):
        x,y,w,h,a=st[i]
        if x>=X0 and y>=Y0 and x+w<=X1 and y+h<=Y1 and a<int(sys.argv[1]) :
            mask[lab==i]=255
X0,Y0,X1,Y1=[int(v*k) for v in (84,736.5,402,773)]
sub=dark[Y0:Y1,X0:X1]; mask[Y0:Y1,X0:X1][sub>0]=255
mask=cv2.dilate(mask,np.ones((5,5),np.uint8))
out=cv2.inpaint(im,mask,4,cv2.INPAINT_TELEA)
cv2.imwrite('/tmp/bg/ret.png',out)
cv2.imwrite('/tmp/bg/ret_c.png',out[int(330*k):int(900*k),int(60*k):int(960*k)][::3,::3])
