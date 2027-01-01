(function(g){
const S=[],add=(name,length,texture,tags,desc)=>S.push({id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,length,texture,tags:tags.split(','),desc,n:S.length});
`Wolf Cut|medium|wavy|wolf cut,layered|Shaggy layers with volume on top and wispy ends
Long Wolf Cut|long|wavy|wolf cut,long,layered|Face-framing layers through long lengths
Curly Wolf Cut|medium|curly|wolf cut,curly|Rounded curly crown with a longer nape
Modern Mullet|medium|wavy|mullet|Short textured sides with length at the back
Curly Mullet|medium|curly|mullet,curly|Defined curls on top and down the neck
Shag Mullet|medium|straight|mullet,shag|Choppy layers and a soft tail
Curtains|medium|straight|curtains,middle part|Centre-parted fringe sweeping to both cheekbones
Wavy Curtains|medium|wavy|curtains,middle part|Loose waves parted in the middle
Textured Fringe|short|straight|textured fringe|Choppy forward fringe with matte texture
French Crop|short|straight|textured fringe,short|Blunt short fringe with tight sides
Buzz Cut|short|straight|buzz cut,short|One clipper length all over
Induction Buzz|short|straight|buzz cut,short|The closest clipper buzz
Crew Cut|short|straight|short,classic|Tapered sides, slightly longer front
Ivy League|short|straight|short,classic|Neat side part on a longer crew cut
Slick Back|medium|straight|slick back|Swept back from the hairline with shine
Undercut Slick Back|medium|straight|slick back,undercut|Disconnected sides, long top combed back
Middle Part|medium|straight|middle part|Clean centre part to the ears
Bro Flow|medium|wavy|bro flow|Ear-to-collar length pushed back loosely
Long Flow|long|wavy|bro flow,long|Shoulder-length swept-back hair
Quiff|short|straight|short,classic|Lifted front brushed up and back
Pompadour|medium|straight|classic|Tall smooth volume at the front
Edgar Cut|short|straight|short,textured fringe|Straight sharp fringe line with faded sides
Curly Top|short|curly|curly|Defined curls on top, tidy sides
Afro|medium|coily|curly,afro|Full rounded natural coils
360 Waves|short|coily|short,waves|Close crop brushed into ripple waves
Twists|short|coily|curly,braids and locs|Two-strand twists over the top
Box Braids|long|coily|long,braids and locs|Individual square-parted braids
Cornrows|medium|coily|braids and locs|Braids close to the scalp running back
Locs|long|coily|long,braids and locs|Rope-like locs past the shoulders
Man Bun|long|straight|long|Long hair tied at the crown
Pixie Cut|short|straight|short,pixie|Cropped, soft and face-baring
Hime Cut|long|straight|long|Blunt cheek-length sections over long hair
Butterfly Cut|long|wavy|long,layered|Airy short layers over long lengths
Italian Bob|medium|wavy|bob|Full, bouncy chin-length bob`.split('\n').forEach(l=>add(...l.split('|')));
for(const f of['Low Taper Fade','Mid Taper Fade','High Taper Fade','Burst Fade','Drop Fade','Skin Fade','Temple Fade','Shadow Fade','Low Drop Fade','High Skin Fade'])
for(const[t,len,tx,d]of[['','short','straight','a short natural top'],['Textured Fringe','short','straight','a choppy forward fringe'],['Curly Top','short','curly','defined curls'],['Slick Back','medium','straight','a swept-back top'],['Quiff','short','straight','a lifted quiff'],['Comb Over','short','straight','a side-swept top'],['French Crop','short','straight','a blunt crop'],['Middle Part','medium','wavy','a centre-parted top'],['Buzz Cut','short','straight','a buzzed top'],['Twists','short','coily','short twists'],['Waves','short','coily','brushed waves'],['Pompadour','medium','straight','a tall pompadour']])
add(t?f+' with '+t:f,len,tx,'fade,short'+(t?','+t.toLowerCase():''),f+' on the sides with '+d+'.');
for(const[c,len,tag]of[['Bob','medium','bob'],['Lob','medium','bob'],['Pixie','short','pixie'],['Shag','medium','layered'],['Long Layers','long','layered'],['Blunt Cut','long','long'],['Bixie','short','pixie'],['Midi Cut','medium','layered']])
for(const[x,tx,d]of[['Curtain Bangs','wavy','soft curtain bangs'],['Full Fringe','straight','a full straight fringe'],['Side Part','straight','a deep side part'],['Beach Waves','wavy','loose beach waves'],['Natural Curls','curly','natural curls'],['Sleek Finish','straight','a glass-smooth finish']])
add(c+' with '+x,len,tx,tag+','+x.toLowerCase(),c+' styled with '+d+'.');
g.STYLES=S})(typeof module!=='undefined'?module.exports:window);
