const {STYLES}=require('../styles.js');
const MODEL=process.env.IMAGE_MODEL||'gemini-nano-banana-3';
const part=d=>{const m=/^data:(image\/(jpeg|png|webp));base64,(.+)$/.exec(d||'');return m&&{inlineData:{mimeType:m[1],data:m[3]}}};
async function gen(parts){
  const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':process.env.GEMINI_API_KEY},body:JSON.stringify({contents:[{parts}],generationConfig:{responseModalities:['TEXT','IMAGE']}})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw Object.assign(new Error(r.status===429?'The image service is busy or out of quota. Try again in a minute.':j.error?.message||'Image service error'),{status:r.status});
  const img=j.candidates?.[0]?.content?.parts?.find(p=>p.inlineData)?.inlineData;
  if(!img)throw new Error('No image came back. Try a clear, front-facing photo.');
  return img;
}
module.exports=async(req,res)=>{
  try{
    if(!process.env.GEMINI_API_KEY)throw new Error('Add GEMINI_API_KEY in your hosting settings, then redeploy.');
    const q=req.method==='GET'?req.query:req.body||{},s=STYLES.find(x=>x.id===q.id);
    if(!s)return res.status(404).json({error:'Unknown hairstyle'});
    const what=`${s.name}: ${s.desc} ${s.length} length, ${s.texture} texture`;
    if(req.method==='GET'){
      const i=await gen([{text:`Photorealistic barbershop lookbook portrait of one fictional adult showing this haircut: ${what}. Head and shoulders, three-quarter view, charcoal studio background, hair clearly visible. No text.`}]);
      res.setHeader('Content-Type',i.mimeType);
      res.setHeader('Cache-Control','public, max-age=31536000, s-maxage=31536000');
      return res.end(Buffer.from(i.data,'base64'));
    }
    if(process.env.ACCESS_CODE&&q.code!==process.env.ACCESS_CODE)return res.status(401).json({error:'Wrong or missing access code.'});
    const photo=part(q.photo),ref=part(q.ref);
    if(!photo)return res.status(400).json({error:'Upload a JPG, PNG or WebP photo.'});
    const color=q.color&&q.color!=='keep'?`Make the hair ${String(q.color).slice(0,30)}.`:"Keep the person's own hair color.";
    const i=await gen([{text:`Edit the FIRST photo. Change ONLY the hair on the head to this haircut: ${what}. ${ref?'Copy the cut, length, shape and texture shown in the SECOND image, and nothing else from it.':''} ${color} Keep the face identical: identity, facial structure, eyes, nose, lips, facial hair, skin tone and expression. Keep pose, clothing, background, framing and lighting unchanged. Photorealistic, natural hairline.`},photo,...(ref?[ref]:[])]);
    res.status(200).json({image:`data:${i.mimeType};base64,${i.data}`});
  }catch(e){res.status(e.status===429?429:500).json({error:e.message})}
};
module.exports.config={maxDuration:60};
