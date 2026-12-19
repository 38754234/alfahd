const SERVICES = [
    { id: 1, cat: "واجهات", name: "تصميم واجهة تطبيق جوال", desc: "عشر شاشات رئيسية بتصميم متسق، مع ملف Figma منظم وجاهز للتسليم.", price: 2500, days: 7, rate: 4.9, pop: 310, ico: "▯", tint: "#F6E3BF" },
    { id: 2, cat: "واجهات", name: "تصميم صفحة هبوط (Landing Page)", desc: "صفحة تسويقية بنسخة جوال وأخرى للحاسب، مبنية على هدف واضح للزائر.", price: 1200, days: 4, rate: 4.8, pop: 280, ico: "▤", tint: "#D8ECE8" },
    { id: 3, cat: "واجهات", name: "تصميم لوحة تحكم (Dashboard)", desc: "جداول ورسوم بيانية وفلاتر بتسلسل بصري واضح يسهّل قراءة البيانات.", price: 3000, days: 10, rate: 4.8, pop: 150, ico: "◔", tint: "#E6DCF2" },
    { id: 4, cat: "واجهات", name: "تصميم واجهة متجر إلكتروني", desc: "صفحات الرئيسية والمنتج والسلة والدفع بتجربة شراء سلسة.", price: 2800, days: 9, rate: 4.7, pop: 200, ico: "▦", tint: "#DCE4F4" },
    { id: 5, cat: "واجهات", name: "إعادة تصميم واجهة قائمة", desc: "تحديث شكل موقعك أو تطبيقك الحالي مع الحفاظ على ما يعمل جيداً.", price: 1800, days: 7, rate: 4.7, pop: 170, ico: "↻", tint: "#F6D9D3" },
    { id: 6, cat: "تجربة المستخدم", name: "نموذج تفاعلي (Prototype)", desc: "نموذج قابل للنقر يحاكي تجربة المستخدم قبل بدء التنفيذ.", price: 900, days: 4, rate: 4.7, pop: 240, ico: "◉", tint: "#E6DCF2" },
    { id: 7, cat: "تجربة المستخدم", name: "مراجعة تجربة المستخدم (UX Audit)", desc: "تقرير بمشاكل الاستخدام الحالية وتوصيات مرتبة حسب الأولوية.", price: 750, days: 3, rate: 4.8, pop: 260, ico: "✓", tint: "#F6E3BF" },
    { id: 8, cat: "تجربة المستخدم", name: "تدفقات المستخدم وخرائط الرحلة", desc: "رسم مسار المستخدم من الدخول حتى إتمام الهدف، وتحديد نقاط التعثر.", price: 950, days: 4, rate: 4.6, pop: 120, ico: "⇄", tint: "#D8ECE8" },
    { id: 9, cat: "أنظمة وأصول", name: "نظام تصميم (Design System)", desc: "ألوان وخطوط ومكونات قابلة لإعادة الاستخدام، مع دليل استخدام مختصر.", price: 3500, days: 10, rate: 4.9, pop: 190, ico: "❖", tint: "#DCE4F4" },
    { id: 10, cat: "أنظمة وأصول", name: "تصميم أيقونات الواجهة", desc: "مجموعة من 40 أيقونة بأسلوب موحد، بصيغ SVG وFigma.", price: 700, days: 4, rate: 4.7, pop: 110, ico: "✦", tint: "#F6D9D3" },
    { id: 11, cat: "أنظمة وأصول", name: "تصميم حركات وتفاعلات الواجهة", desc: "انتقالات وتفاعلات مصممة ومشروحة لكل حالة في الواجهة.", price: 1100, days: 5, rate: 4.6, pop: 130, ico: "➚", tint: "#F6E3BF" }
];
const CATS = ["الكل", ...new Set(SERVICES.map(s => s.cat))];
const st = { cat: "الكل", q: "", sort: "pop", cart: [], view: "cart", disc: 0, order: null };
const $ = id => document.getElementById(id);
const fmt = n => n.toLocaleString("ar-SA") + " ر.س";
const num = n => n.toLocaleString("ar-SA");

function renderCats() { $("cats").innerHTML = CATS.map(c => `<button class="chip" aria-pressed="${c===st.cat}" data-c="${c}">${c}</button>`).join("") }

function renderGrid() {
    let l = SERVICES.filter(s => (st.cat === "الكل" || s.cat === st.cat) && (s.name + s.desc + s.cat).includes(st.q.trim()));
    const k = { pop: (a, b) => b.pop - a.pop, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rate: (a, b) => b.rate - a.rate }[st.sort];
    l.sort(k);
    $("result").textContent = num(l.length) + " خدمة";
    $("grid").innerHTML = l.length ? l.map(s => `<article class="card"><div class="thumb" style="--tint:${s.tint};color:#10201F" aria-hidden="true"><span class="ic">${s.ico}</span></div><div class="cbody"><div class="meta"><span>${s.cat}</span><span class="star">★ ${num(s.rate)}</span><span>${num(s.days)} يوم</span></div><h3>${s.name}</h3><p>${s.desc}</p><div class="foot"><span class="price">${fmt(s.price)}</span><button class="btn" data-add="${s.id}">أضف إلى السلة</button></div></div></article>`).join("") : `<div class="empty">لا توجد خدمة مطابقة. جرّب كلمة أخرى أو اختر «الكل».</div>`;
}
const totals = () => { const sub = st.cart.reduce((a, i) => a + SERVICES.find(s => s.id === i.id).price * i.q, 0); const d = Math.round(sub * st.disc); const vat = Math.round((sub - d) * .15); return { sub, d, vat, tot: sub - d + vat } };

function renderCartBtn() { $("cnt").textContent = num(st.cart.reduce((a, i) => a + i.q, 0)) }

function renderCart() {
    const a = $("cart");
    const head = t => `<h2>${t}<button class="x" data-close aria-label="إغلاق">×</button></h2>`;
    if (st.view === "done") { a.innerHTML = head("تم الحجز") + `<div class="done"><div class="ck">✓</div><h3>شكراً ${st.order.name}</h3><p>رقم طلبك <strong>${st.order.no}</strong>.<br>سيتواصل معك مقدم الخدمة على ${st.order.phone} قبل موعد ${st.order.date}.</p><button class="btn" data-close>العودة للمتجر</button></div>`; return }
    if (st.view === "checkout") {
        const t = totals();
        a.innerHTML = head("إتمام الحجز") + `<div class="f"><label for="nm">الاسم الكامل</label><input id="nm" autocomplete="name"><label for="ph">رقم الجوال</label><input id="ph" inputmode="tel" placeholder="05xxxxxxxx" autocomplete="tel"><label for="dt">تاريخ التنفيذ المفضل</label><input id="dt" type="date"><label for="pm">طريقة الدفع</label><select id="pm"><option>بطاقة مدى / فيزا</option><option>Apple Pay</option><option>الدفع بعد التنفيذ</option></select><label for="nt">ملاحظات للمنفذ (اختياري)</label><textarea id="nt" rows="2"></textarea><div class="err" id="err" role="alert"></div></div><div class="sum"><div class="row tot"><span>الإجمالي</span><span>${fmt(t.tot)}</span></div><div style="display:flex;gap:8px;margin-top:12px"><button class="btn alt" data-view="cart">رجوع</button><button class="btn gold" style="flex:1" id="place">تأكيد الحجز</button></div></div>`;
        const d = new Date();
        d.setDate(d.getDate() + 1);
        $("dt").min = d.toISOString().slice(0, 10);
        return
    }
    if (!st.cart.length) { a.innerHTML = head("السلة") + `<div class="empty" style="text-align:center;color:var(--muted);padding:40px 0">سلتك فارغة. أضف خدمة من القائمة لتبدأ الحجز.</div>`; return }
    const t = totals();
    a.innerHTML = head("السلة") + st.cart.map(i => { const s = SERVICES.find(x => x.id === i.id); return `<div class="item"><div class="t">${s.name}<small>${fmt(s.price)} للخدمة</small></div><div class="qty"><button data-dec="${s.id}" aria-label="إنقاص">−</button><span>${num(i.q)}</span><button data-inc="${s.id}" aria-label="زيادة">+</button></div></div>` }).join("") +
        `<div class="sum"><div class="promo"><input id="pc" placeholder="كود الخصم (جرّب: FAHD10)" aria-label="كود الخصم"><button class="btn alt" id="applyPc">تطبيق</button></div><div class="row"><span>المجموع</span><span>${fmt(t.sub)}</span></div>${t.d?`<div class="row"><span>الخصم</span><span>−${fmt(t.d)}</span></div>`:""}<div class="row"><span>ضريبة القيمة المضافة (15%)</span><span>${fmt(t.vat)}</span></div><div class="row tot"><span>الإجمالي</span><span>${fmt(t.tot)}</span></div><button class="btn gold" style="width:100%;margin-top:12px" data-view="checkout">متابعة الحجز</button></div>`;
}
function open(v){if(v)st.view=v;renderCart();$("cart").classList.add("on");$("scrim").classList.add("on")}
function close(){$("cart").classList.remove("on");$("scrim").classList.remove("on");if(st.view==="done")st.view="cart"}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),1800)}

document.addEventListener("click",e=>{
  const t=e.target.closest("button");if(!t)return;
  if(t.dataset.c){st.cat=t.dataset.c;renderCats();renderGrid()}
  else if(t.dataset.add){const id=+t.dataset.add;const i=st.cart.find(x=>x.id===id);i?i.q++:st.cart.push({id,q:1});renderCartBtn();toast("أُضيفت الخدمة إلى السلة")}
  else if(t.dataset.inc){st.cart.find(x=>x.id==t.dataset.inc).q++;renderCartBtn();renderCart()}
  else if(t.dataset.dec){const i=st.cart.find(x=>x.id==t.dataset.dec);i.q--;if(!i.q)st.cart=st.cart.filter(x=>x!==i);renderCartBtn();renderCart()}
  else if(t.dataset.view){st.view=t.dataset.view;renderCart()}
  else if(t.hasAttribute("data-close"))close();
  else if(t.id==="applyPc"){if($("pc").value.trim().toUpperCase()==="FAHD10"){st.disc=.1;renderCart();toast("تم تطبيق خصم 10%")}else toast("الكود غير صحيح")}
  else if(t.id==="place"){
    const n=$("nm").value.trim(),p=$("ph").value.trim(),d=$("dt").value;
    if(n.length<3)return $("err").textContent="اكتب اسمك الكامل.";
    if(!/^(05\d{8}|\+?9665\d{8})$/.test(p.replace(/\s/g,"")))return $("err").textContent="اكتب رقم جوال سعودي صحيح، مثل 0501234567.";
    if(!d)return $("err").textContent="اختر تاريخ التنفيذ.";
    st.order={name:n.split(" ")[0],phone:p,date:d,no:"MH-"+Math.floor(10000+Math.random()*90000)};
    st.cart=[];st.disc=0;st.view="done";renderCartBtn();renderCart();
  }
});
$("openCart").onclick=()=>open("cart");
$("scrim").onclick=close;
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
$("q").addEventListener("input",e=>{st.q=e.target.value;renderGrid()});
$("sort").addEventListener("change",e=>{st.sort=e.target.value;renderGrid()});
$("theme").onclick=()=>{const r=document.documentElement;const dark=r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;r.dataset.theme=dark?"light":"dark"};
renderCats();renderGrid();renderCartBtn();

/* بطاقات تميل مع المؤشر */
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(!calm){const g=$("grid");let cur=null;
g.addEventListener("pointermove",e=>{if(e.pointerType=="touch")return;const c=e.target.closest(".card");if(cur&&cur!==c)rest(cur);if(!c)return;cur=c;const r=c.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.classList.add("hot");c.style.setProperty("--ry",(x*-14)+"deg");c.style.setProperty("--rx",(y*12)+"deg")});
g.addEventListener("pointerleave",()=>{if(cur)rest(cur);cur=null});
function rest(c){c.classList.remove("hot");c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}}

/* مجسم ثلاثي الأبعاد في الواجهة */
try{
const cv=$("gl");const R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,50);C.position.z=7;
const grp=new THREE.Group();S.add(grp);
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.25,.4,180,28),new THREE.MeshPhysicalMaterial({roughness:.18,metalness:.35,clearcoat:1}));grp.add(knot);
const cage=new THREE.Mesh(new THREE.IcosahedronGeometry(2.35,1),new THREE.MeshBasicMaterial({wireframe:true,transparent:true,opacity:.28}));grp.add(cage);
const orbs=[];for(let i=0;i<7;i++){const m=new THREE.Mesh(i%2?new THREE.OctahedronGeometry(.2):new THREE.SphereGeometry(.16,20,20),new THREE.MeshStandardMaterial({roughness:.3,metalness:.2}));m.userData={a:i*0.9,r:2.7+(i%3)*.35,s:.3+i*.05,y:(i-3)*.35};orbs.push(m);grp.add(m)}
S.add(new THREE.AmbientLight(0xffffff,.55));const p1=new THREE.PointLight(0xffffff,1.1);p1.position.set(4,4,6);S.add(p1);const p2=new THREE.PointLight(0xffffff,.8);p2.position.set(-5,-3,3);S.add(p2);
function paint(){const cs=getComputedStyle(document.documentElement);const b=new THREE.Color(cs.getPropertyValue("--brand").trim()),a=new THREE.Color(cs.getPropertyValue("--accent").trim());knot.material.color=b;cage.material.color=a;p2.color=a;orbs.forEach((o,i)=>o.material.color=i%2?a:b)}
paint();new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});matchMedia("(prefers-color-scheme:dark)").addEventListener("change",paint);
function fit(){const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
new ResizeObserver(fit).observe(cv);fit();
let mx=0,my=0,vis=true,t0=0;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
new IntersectionObserver(en=>{vis=en[0].isIntersecting;if(vis)requestAnimationFrame(loop)}).observe(cv);
function loop(t){if(!vis)return;const s=t/1000;if(!calm){knot.rotation.x=s*.35;knot.rotation.y=s*.5;cage.rotation.y=-s*.12;cage.rotation.x=s*.08;orbs.forEach(o=>{const d=o.userData,k=s*d.s+d.a;o.position.set(Math.cos(k)*d.r,d.y+Math.sin(k*1.7)*.25,Math.sin(k)*d.r)});grp.rotation.y+=(mx*1.1-grp.rotation.y)*.05;grp.rotation.x+=(my*.8-grp.rotation.x)*.05}R.render(S,C);if(!calm)requestAnimationFrame(loop)}
requestAnimationFrame(loop);
}catch(e){const st=document.querySelector(".stage");if(st)st.style.display="none"}

document.getElementById("grid").addEventListener("pointermove",e=>{const c=e.target.closest(".card");if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--mx",(e.clientX-r.left)+"px");c.style.setProperty("--my",(e.clientY-r.top)+"px")});
document.addEventListener("click",e=>{if(e.target.closest("[data-add]")){const b=document.getElementById("openCart");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump")}});