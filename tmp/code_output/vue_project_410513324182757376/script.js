// 多语言数据
const langData={zh:{title:'让数字驱动未来',sub:'企业数字化转型的可靠伙伴',product:'🚀 产品服务',case:'🏆 客户案例',team:'👥 核心团队',contact:'📬 联系我们'},en:{title:'Drive the Future with Data',sub:'Your Trusted Digital Transformation Partner',product:'🚀 Products & Services',case:'🏆 Client Cases',team:'👥 Our Team',contact:'📬 Contact Us'}}
function switchLang(lang){const d=langData[lang]||langData.zh;document.getElementById('lang_title').textContent=d.title;document.getElementById('lang_sub').textContent=d.sub;document.getElementById('lang_product').textContent=d.product;document.getElementById('lang_case').textContent=d.case;document.getElementById('lang_team').textContent=d.team;document.getElementById('lang_contact').textContent=d.contact}
// 轮播图
let slideIdx=0;const slides=[{bg:'linear-gradient(135deg,#1a3a5c,#0d1f33)',title:'让数字驱动未来',sub:'企业数字化转型的可靠伙伴'},{bg:'linear-gradient(135deg,#0f3443,#34a0a4)',title:'云端赋能 · 智慧升级',sub:'为每一家企业的数字化旅程保驾护航'},{bg:'linear-gradient(135deg,#4a0e4e,#742365)',title:'AI 驱动 · 无限可能',sub:'前沿技术助力业务持续增长'}]
function updateSlide(i){const s=slides[i];const el=document.querySelector('.hero-slide');el.style.background=s.bg;el.querySelector('h1').textContent=s.title;el.querySelector('p').textContent=s.sub;document.querySelectorAll('.dot').forEach((d,j)=>d.classList.toggle('active',j===i))}
function nextSlide(){slideIdx=(slideIdx+1)%slides.length;updateSlide(slideIdx)}
// 自动轮播 + 点击切换
setInterval(nextSlide,5000);document.querySelectorAll('.dot').forEach((dot,i)=>{dot.addEventListener('click',()=>{slideIdx=i;updateSlide(i)})})
// 移动端菜单
function toggleMobileMenu(){document.querySelector('.nav-links').classList.toggle('mobile-open')}
// 点击导航链接关闭菜单
document.querySelectorAll('.nav-links a').forEach(a=>{a.addEventListener('click',()=>{document.querySelector('.nav-links').classList.remove('mobile-open')})})
console.log('✅ 云创科技官网已加载')