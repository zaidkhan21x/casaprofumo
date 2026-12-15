"""Builds the DATA json (products + embedded photos) for counter.html.
Inputs: NTG products.json and a folder of downloaded photos (<handle60>-<n>.jpg). Sample data only."""
import json,re,html,base64,sys,os,collections
feed,imgdir,out=sys.argv[1:4]
P=json.load(open(feed))['products']
def txt(h): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',h or ''))).strip()
def find(s):
    m=[p for p in P if re.search(s,p['title'],re.I)]; assert m,s; return m[0]
IMGS={}
def key(p,n):
    k=f"{p['handle'][:60]}-{n}"; f=os.path.join(imgdir,k+'.jpg')
    if not os.path.exists(f): return None
    IMGS[k]='data:image/jpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode(); return k
def item(rx,brand,name,conc,size,g,maxn=1,kind=None):
    p=find(rx); v=p['variants'][0]
    imgs=[k for k in (key(p,i) for i in range(maxn)) if k]
    d=txt(p['body_html']); d=re.sub(r'Out of stock\. Currently unavailable for purchase\.?','',d).strip()
    return dict(id=p['handle'][:40],brand=brand,name=name,conc=conc,size=size,g=g,price=v['price'],cmp=v['compare_at_price'],desc=d[:520],img=imgs,title=p['title'])
F=[item(*a) for a in [
 ('Sauvage Parfum','Dior','Sauvage','Parfum','100 ml / 3.4 oz','Men'),
 ('^CHANEL BLEU DE CHANEL Eau de Toilette','Chanel','Bleu de Chanel','Eau de Toilette','100 ml / 3.4 oz','Men'),
 ('Coco Mademoiselle Eau de Parfum for Women 3.4 oz$','Chanel','Coco Mademoiselle','Eau de Parfum','3.4 oz','Women'),
 ('Layton Exclusif','Parfums de Marly','Layton Exclusif','Eau de Parfum','125 ml / 4.2 oz','Men'),
 ('Parfums de Marly Delina Eau de Parfum 75','Parfums de Marly','Delina','Eau de Parfum','75 ml / 2.5 oz','Women'),
 ('Lost Cherry','Tom Ford','Lost Cherry','Eau de Parfum','100 ml / 3.4 oz','Unisex'),
 ('Greenley','Parfums de Marly','Greenley','Eau de Parfum','125 ml / 4.2 oz','Men'),
 ('Gucci Bloom by Gucci','Gucci','Bloom','Eau de Parfum','100 ml / 3.3 oz','Women'),
 ('N°5','Chanel','N°5','Eau de Parfum','100 ml / 3.4 oz','Women'),
 ('Stronger With You Eau De Toilette','Emporio Armani','Stronger With You','Eau de Toilette','3.4 oz','Men'),
 ('Althaïr','Parfums de Marly','Althaïr','Eau de Parfum','125 ml / 4.2 oz','Men'),
 ('Haltane','Parfums de Marly','Haltane','Eau de Parfum','125 ml / 4.2 oz','Men'),
 ('Kalan','Parfums de Marly','Kalan','Eau de Parfum','125 ml / 4.2 oz','Men'),
 ('Delina La Rosée','Parfums de Marly','Delina La Rosée','Eau de Parfum','75 ml / 2.5 oz','Women'),
 ('J’adore','Dior','J’adore','Eau de Parfum','100 ml / 3.4 oz','Women'),
 ('Ombré Leather','Tom Ford','Ombré Leather','Eau de Parfum','100 ml / 3.4 oz','Unisex'),
]]
# PDP fragrance gets one photo only (NTG has one); keep as is
B=[item(*a) for a in [
 ('CBJ76','Coach x Peanuts','Teri Shoulder & Crossbody Bag','','', '',5),
 ('CAL51','Coach','Teri Shoulder Bag','','','',4),
 ('White/Chalk','Coach','Teri Shoulder Bag','','','',3),
 ('CB290','Coach','CB290 2-Way Shoulder Bag','','','',3),
 ('Mini Wallet on a Chain','Coach','Mini Wallet on a Chain','','','',3),
 ('CW778','Coach','Long Zip Around Wallet','','','',3),
]]
for b,l in zip(B,['Snoopy print · CBJ76','Signature canvas · Powder Pink · CAL51','Signature canvas · White/Chalk','Cherry Pink · canvas & leather','Signature leather · 1941 Red','Signature canvas · Powder Pink · CW778']): b['line']=l
S=[item(*a) for a in [
 ('^CeraVe','CeraVe','Moisturizing Cream','','','',1),('La Mer Cr','La Mer','Crème de la Mer','','','',1),('Drunk Elephant','Drunk Elephant','Lala Retro Whipped Cream','','','',1),('^Rhode','Rhode','Barrier Restore Cream','','','',1),
 ('^Cetaphil','Cetaphil','Moisturizing Cream','','','',1),("Kiehl",'Kiehl’s Since 1851','Ultra Facial Cream','','','',1),('Clinique Moisture','Clinique','Moisture Surge 100H Hydrator','','','',1),('Estée Lauder Advanced','Estée Lauder','Advanced Night Repair Serum','','','',1),('Neutrogena Hydro','Neutrogena','Hydro Boost Water Gel','','','',1),('Glow Recipe','Glow Recipe','Watermelon Glow Niacinamide Dew Drops','','','',1)]]
# the first fragrance PDP (Layton) uses its single NTG photo
# house counts from the real, de-duplicated, non-held fragrance titles
held=re.compile(r'Tester|Vintage|Fragrance Mist',re.I)
frag=[p for p in P if p['product_type'] in ('Fragrance','Perfume','Eau de Parfum',"Men's Cologne",'Eau de Toilette')]
frag=[p for p in frag if not held.search(p['title'])]
drop=['BLEU DE CHANEL Blue for Men','Jean Paul Gaultier Le Male Le Parfum 125ML 4.2.OZ']
frag=[p for p in frag if not any(d in p['title'] for d in drop)]
H=collections.Counter()
for p in frag:
    t=p['title']
    for rx,n in [(r'Emporio Armani','Emporio Armani'),(r'Giorgio Armani','Giorgio Armani'),(r'Parfums de Marly|Delina La','Parfums de Marly'),(r'Jean Paul Gaultier|JEAN PAUL GAULTIER','Jean Paul Gaultier'),(r'CHANEL','Chanel'),(r'Creed','Creed'),(r'Dior','Dior'),(r'Gucci','Gucci'),(r'Tom Ford','Tom Ford'),(r'Valentino','Valentino'),(r'Versace','Versace'),(r'Viktor','Viktor & Rolf'),(r'Azzaro','Azzaro'),(r'Burberry','Burberry'),(r'Mugler','Mugler')]:
        if re.search(rx,t): H[n]+=1;break
    else: print('NO HOUSE',t[:60])
houses=sorted(H.items(),key=lambda x:(-x[1],x[0]))
print('fragrances',len(frag),sum(H.values()),houses)
json.dump(dict(frag=F,bag=B,skin=S,houses=houses,imgs=IMGS),open(out,'w'),ensure_ascii=False)
print('products',len(F),len(B),len(S),'images',len(IMGS),'MB',round(os.path.getsize(out)/1e6,2))
