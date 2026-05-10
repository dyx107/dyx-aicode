export const PRODUCTS = [
  { id: 'p1', name: '极简无线蓝牙耳机', desc: 'HiFi音质，降噪通话，续航30小时', price: 199, oldPrice: 299, img: 'https://picsum.photos/seed/p1/400/300', cat: '数码', rating: 4.8, reviews: 2356, tags: ['热销', '新品'] },
  { id: 'p2', name: '轻薄商务双肩包', desc: '防泼水大容量，电脑收纳仓', price: 159, oldPrice: null, img: 'https://picsum.photos/seed/p2/400/300', cat: '服饰', rating: 4.6, reviews: 1820, tags: ['热销'] },
  { id: 'p3', name: '水润修护精华液', desc: '玻尿酸保湿，提亮肤色', price: 129, oldPrice: 189, img: 'https://picsum.photos/seed/p3/400/300', cat: '美妆', rating: 4.7, reviews: 3120, tags: ['热销', '降价'] },
  { id: 'p4', name: '有机坚果混合装', desc: '每日坚果，五种坚果营养搭配', price: 68, oldPrice: 98, img: 'https://picsum.photos/seed/p4/400/300', cat: '食品', rating: 4.9, reviews: 5680, tags: ['热销', '限时折扣'] },
  { id: 'p5', name: '降噪头戴式耳机', desc: '主动降噪，Hi-Res认证，舒适佩戴', price: 459, oldPrice: 599, img: 'https://picsum.photos/seed/p5/400/300', cat: '数码', rating: 4.5, reviews: 876, tags: ['新品'] },
  { id: 'p6', name: '纯棉休闲T恤', desc: '新疆长绒棉，透气亲肤', price: 79, oldPrice: null, img: 'https://picsum.photos/seed/p6/400/300', cat: '服饰', rating: 4.4, reviews: 4320, tags: [] },
  { id: 'p7', name: '防晒霜SPF50+', desc: '清爽不油腻，户外必备', price: 89, oldPrice: 129, img: 'https://picsum.photos/seed/p7/400/300', cat: '美妆', rating: 4.6, reviews: 2100, tags: ['热销'] },
  { id: 'p8', name: '手工曲奇礼盒', desc: '黄油曲奇，入口即化，精美礼盒', price: 48, oldPrice: null, img: 'https://picsum.photos/seed/p8/400/300', cat: '食品', rating: 4.8, reviews: 3450, tags: ['新品'] },
  { id: 'p9', name: '智能运动手环', desc: '心率血氧监测，防水游泳', price: 139, oldPrice: 199, img: 'https://picsum.photos/seed/p9/400/300', cat: '数码', rating: 4.3, reviews: 1560, tags: ['降价'] },
  { id: 'p10', name: '轻薄羽绒服', desc: '90%白鸭绒，蓬松保暖', price: 299, oldPrice: 459, img: 'https://picsum.photos/seed/p10/400/300', cat: '服饰', rating: 4.7, reviews: 980, tags: ['限时折扣'] },
  { id: 'p11', name: '口红套装礼盒', desc: '六色热门色号，丝绒质地', price: 149, oldPrice: 229, img: 'https://picsum.photos/seed/p11/400/300', cat: '美妆', rating: 4.9, reviews: 4210, tags: ['热销', '新品'] },
  { id: 'p12', name: '黑巧克力礼盒', desc: '70%可可，纯脂巧克力', price: 58, oldPrice: null, img: 'https://picsum.photos/seed/p12/400/300', cat: '食品', rating: 4.5, reviews: 2100, tags: [] },
]

export const COUPONS = [
  { id: 'c2', name: '满减券', icon: '💰', value: 20, cond: '满99可用', exp: '2025-08-31' },
  { id: 'c3', name: '大额券', icon: '🌟', value: 100, cond: '满599可用', exp: '2025-07-31' },
  { id: 'c4', name: '数码专享券', icon: '💻', value: 50, cond: '满299可用（数码类）', exp: '2025-09-30' },
  { id: 'c5', name: '美妆券', icon: '💄', value: 30, cond: '满199可用（美妆类）', exp: '2025-08-15' },
  { id: 'c6', name: '食品券', icon: '🍪', value: 15, cond: '满69可用（食品类）', exp: '2025-07-20' },
]

export const REVIEWS = {
  p1: [
    { user: '张***', text: '音质非常好，降噪效果出乎意料，续航也很给力！' },
    { user: '李***', text: '性价比很高，戴着舒服，推荐购买。' },
    { user: '王***', text: '第二次购买了，送给朋友的，都说不错。' },
  ],
  p2: [
    { user: '赵***', text: '包包质量很好，容量大，商务出行够用。' },
    { user: '孙***', text: '防泼水效果不错，做工精细。' },
  ],
  p3: [
    { user: '周***', text: '用了两周，皮肤明显变水润了，会回购。' },
    { user: '吴***', text: '吸收很快，不油腻，好评！' },
  ],
  p4: [
    { user: '郑***', text: '坚果很新鲜，每天一包，方便又健康。' },
    { user: '陈***', text: '小孩很爱吃，营养搭配合理。' },
  ],
  p11: [
    { user: '林***', text: '颜色都很漂亮，上嘴很丝滑，不拔干。' },
    { user: '黄***', text: '送给女朋友的，她非常喜欢！' },
    { user: '刘***', text: '六个颜色都很日常，包装也很精致。' },
  ]
}
