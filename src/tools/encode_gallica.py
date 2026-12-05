# Whole folios of Paris, BnF grec 74 from Gallica's own PDF (ark:/12148/btv1b105494556), which
# the owner downloaded by hand on 2026-12-03 (Gallica refuses scripted access). Not on Commons,
# so they get their own metadata here: `source: "gallica"` makes the credit line link to
# Gallica and print the "Source gallica.bnf.fr / BnF" mention Gallica's terms of reuse ask for.
#
# The pages are used WHOLE, text and margins included, exactly as Gallica serves them: the
# owner ruled on 2026-11-02 that no image in Biblicon may be a crop we made ourselves.
#
#   pdfimages -j Grec_74__btv1b105494556.pdf -p p      # PDF page N = folio (N-29)/2 recto,
#   cp p-<N>-*.jpg src/tools/raw/gallica_gr74/fol<F>.jpg # (N-30)/2 verso: page 81 is fol. 26r
#   python3 src/tools/encode_gallica.py 34v 37r ...
#
# Each record also takes a `focus`: the painting's height on the page, in percent, added by hand
# after encoding. The 226x180 card thumbnail is a CSS cover-crop that otherwise centres on the
# page's text; `focus` only moves that window onto the painting. The file stays whole, and the
# drawer and lightbox show the full page.
#
# The folio numbers were read off the pencil foliation in each recto's top right corner.
import json,os,sys,hashlib
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))
REPO=os.path.abspath(D+'/../..')+'/'
meta=json.load(open(REPO+'src/data/image_meta.json'))
keys=json.load(open(REPO+'src/data/pick_keys.json'))
ARK='https://gallica.bnf.fr/ark:/12148/btv1b105494556'
for fol in sys.argv[1:]:
    src=D+'/raw/gallica_gr74/fol%s.jpg'%fol
    if not os.path.exists(src):
        sys.exit('missing '+src)
    t='GALLICA:Grec 74 fol %s'%fol
    k=hashlib.md5(t.encode()).hexdigest()[:12]
    im=Image.open(src).convert('RGB')
    w,h=im.size
    im=im.resize((660,round(h*660/w)),Image.LANCZOS)
    out=REPO+'src/img/%s.webp'%k
    im.save(out,'WEBP',quality=82,method=6)
    old=meta.get(t,{})
    meta[t]={'source':'gallica','url':ARK,'page':ARK,'w':w,'h':h,
        'license':'Public domain','artist':'Byzantine illuminator','date':'11th century',
        'credit':'Source gallica.bnf.fr / BnF',
        'desc':'Paris, Bibliothèque nationale de France, grec 74 (Gospels), fol. %s'%fol}
    if old.get('focus'): meta[t]['focus']=old['focus']   # set by hand; keep it on a re-run
    keys[t]=k
    print(fol,k,os.path.getsize(out)//1024,'KB')
json.dump(meta,open(REPO+'src/data/image_meta.json','w'),indent=1,ensure_ascii=False)
json.dump(keys,open(REPO+'src/data/pick_keys.json','w'),indent=1,ensure_ascii=False)
