/* Đăng video từ trang quản trị lên YouTube của Minova. Chạy hẳn trên trình duyệt, chỉ cần Client ID, không dùng Client secret.
   Chưa có Client ID thì chạy thử, không gửi gì. */
window.YTUP=(()=>{
const SCOPE='https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly',GSI='https://accounts.google.com/gsi/client',API='https://www.googleapis.com/';
let tai=null,tok=null,cl=null,clId='',xhr=null,huy=false;
const ready=id=>/^[\w-]+\.apps\.googleusercontent\.com$/.test(String(id||'').trim());
/* Nạp sẵn công cụ đăng nhập Google, để lúc bấm nút là mở được cửa sổ ngay */
function preload(id){if(!ready(id))return Promise.resolve(false);
 return tai||(tai=new Promise((ok,no)=>{const s=document.createElement('script');s.src=GSI;s.async=true;s.onload=()=>ok(true);s.onerror=()=>{tai=null;no(Error('Không tải được trang đăng nhập Google, thử lại'))};document.head.appendChild(s)}))}
function xin(id){return new Promise((ok,no)=>{
 if(!cl||clId!==id){clId=id;cl=google.accounts.oauth2.initTokenClient({client_id:id,scope:SCOPE,callback:()=>{},error_callback:()=>{}})}
 cl.callback=r=>{if(r.error)return no(Error(r.error==='access_denied'?'Chưa được cho phép đăng lên YouTube':'Google báo lỗi: '+r.error));
  if(!google.accounts.oauth2.hasGrantedAllScopes(r,...SCOPE.split(' ')))return no(Error('Cần tick đủ quyền YouTube trong cửa sổ Google'));
  tok={id,t:r.access_token,het:Date.now()+(+r.expires_in-120)*1000};ok(tok.t)};
 cl.error_callback=e=>no(Error(e&&e.type==='popup_failed_to_open'?'Trình duyệt chặn cửa sổ Google. Cho phép cửa sổ bật lên rồi bấm Thử lại':'Cửa sổ Google đã đóng, chưa đăng nhập'));
 cl.requestAccessToken({prompt:''})})}
async function token(id){id=String(id).trim();if(tok&&tok.id===id&&tok.het>Date.now())return tok.t;if(!(window.google&&google.accounts))await preload(id);return xin(id)}
const loi=(st,b)=>{let r='';try{r=JSON.parse(b).error.errors[0].reason}catch(e){}if(st===401){tok=null;return'Phiên Google đã hết hạn, bấm Thử lại'}
 return({quotaExceeded:'Hôm nay đã hết lượt đăng YouTube, mai thử lại',uploadLimitExceeded:'Kênh đã hết lượt đăng video hôm nay',youtubeSignupRequired:'Tài khoản Google này chưa có kênh YouTube',accessNotConfigured:'Chưa bật YouTube Data API trong Google Cloud',forbidden:'Tài khoản này không có quyền đăng lên kênh'})[r]||'YouTube báo lỗi '+st+(r?' ('+r+')':'')};
async function channel(id){const t=await token(id),r=await fetch(API+'youtube/v3/channels?part=snippet&mine=true',{headers:{Authorization:'Bearer '+t}}),b=await r.text();if(!r.ok)throw Error(loi(r.status,b));
 const c=(JSON.parse(b).items||[])[0];if(!c)throw Error('Tài khoản Google này chưa có kênh YouTube');return{ten:c.snippet.title}}
/* Gửi từ byte thứ tu tới hết file. Trả về video đã đăng, hoặc null khi đứt mạng giữa chừng */
const gui=(u,f,tu,pg)=>new Promise((ok,no)=>{const x=xhr=new XMLHttpRequest();x.open('PUT',u);if(tu)x.setRequestHeader('Content-Range',`bytes ${tu}-${f.size-1}/${f.size}`);
 x.upload.onprogress=e=>pg(Math.min(f.size,tu+e.loaded),f.size);x.onload=()=>x.status<300?ok(JSON.parse(x.responseText)):x.status>=500?ok(null):no(Error(loi(x.status,x.responseText)));
 x.onerror=()=>ok(null);x.onabort=()=>no(Error('Đã hủy'));x.send(tu?f.slice(tu):f)});
/* Hỏi YouTube đã nhận tới đâu, để gửi tiếp chứ không gửi lại từ đầu */
const hoi=(u,f)=>new Promise(ok=>{const x=new XMLHttpRequest();x.open('PUT',u);x.setRequestHeader('Content-Range','bytes */'+f.size);
 x.onload=()=>{if(x.status<300)return ok({v:JSON.parse(x.responseText)});if(x.status!==308)return ok({});const m=/-(\d+)$/.exec(x.getResponseHeader('Range')||'');ok({tu:m?+m[1]+1:0})};x.onerror=()=>ok(null);x.send()});
const nghi=ms=>new Promise(r=>setTimeout(r,ms));
async function upload(id,f,{title,desc,priv='unlisted'},pg=()=>{}){huy=false;xhr=null;
 if(!ready(id)){for(let i=1;i<=10;i++){await nghi(150);if(huy)throw Error('Đã hủy');pg(f.size*i/10,f.size)}return{demo:true}}
 const t=await token(id);if(huy)throw Error('Đã hủy');
 const r=await fetch(API+'upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',{method:'POST',headers:{Authorization:'Bearer '+t,'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Length':f.size,'X-Upload-Content-Type':f.type||'video/*'},
  body:JSON.stringify({snippet:{title:String(title).replace(/[<>]/g,'').slice(0,100),description:String(desc||'').replace(/[<>]/g,'').slice(0,4000),categoryId:'26'},status:{privacyStatus:priv,selfDeclaredMadeForKids:false}})});
 if(!r.ok)throw Error(loi(r.status,await r.text()));const u=r.headers.get('Location');if(!u)throw Error('YouTube không trả địa chỉ tải lên, thử lại');
 let v=null,tu=0;for(let lan=0;;lan++){v=await gui(u,f,tu,pg);if(v)break;if(lan>=5)throw Error('Mạng yếu, video chưa đăng được');
  await nghi(2000*(lan+1));if(huy)throw Error('Đã hủy');const h=await hoi(u,f);if(h){if(h.v){v=h.v;break}if(h.tu==null)throw Error('YouTube đã ngắt lượt tải này, bấm Thử lại');tu=h.tu}}
 return{link:'https://youtu.be/'+v.id,priv:(v.status||{}).privacyStatus}}
return{ready,preload,channel,upload,cancel(){huy=true;if(xhr)xhr.abort()}}})();
