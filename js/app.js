// Phần dùng chung cho mọi trang: menu, footer, modal, giỏ hàng (Vue 3)
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const store = Vue.reactive({ cart: load('noel_cart', []), user: load('noel_user', null), msg: '' });
const save = () => localStorage.setItem('noel_cart', JSON.stringify(store.cart));
const money = n => n.toLocaleString('vi-VN') + ' ₫';
function addToCart(id, qty = 1) {
  qty = Math.max(1, Math.floor(qty) || 1);
  const item = store.cart.find(i => i.id === id);
  item ? item.qty += qty : store.cart.push({ id, qty });
  save();
  store.msg = 'Đã thêm vào giỏ hàng';
  setTimeout(() => store.msg = '', 2000);
}

const Nav = {
  data: () => ({ store, cats: [...new Set(PRODUCTS.map(p => p.cat))] }),
  computed: { count() { return this.store.cart.reduce((s, i) => s + i.qty, 0); } },
  methods: { logout() { localStorage.removeItem('noel_user'); this.store.user = null; } },
  template: `
  <header class="sticky-top">
    <nav class="navbar navbar-expand-lg navbar-dark"><div class="container">
      <a class="navbar-brand" href="Home.html">🎄 Nhà Noel</a>
      <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Mở menu"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="Home.html">Trang chủ</a></li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown" role="button">Sản phẩm</a>
          <ul class="dropdown-menu"><li v-for="c in cats"><a class="dropdown-item" :href="'Home.html?cat=' + encodeURIComponent(c) + '#products'">{{ c }}</a></li></ul>
        </li>
        <li class="nav-item"><a class="nav-link" href="Detail_product.html?id=1">Chi tiết</a></li>
        <li class="nav-item"><a class="nav-link" href="Cart.html">Giỏ hàng <span class="badge bg-danger">{{ count }}</span></a></li>
        <li class="nav-item" v-if="!store.user"><a class="nav-link" href="Login.html">Đăng nhập</a></li>
        <li class="nav-item" v-else><a class="nav-link" href="#" @click.prevent="logout">{{ store.user.name }} (Thoát)</a></li>
      </ul></div>
    </div></nav>
    <div class="lights"></div>
    <div class="alert alert-success position-fixed bottom-0 end-0 m-3" role="status" v-if="store.msg">{{ store.msg }}</div>
  </header>`
};
const Foot = { template: `<footer class="py-4 mt-5"><div class="container text-center">🎅 Nhà Noel – Đồ trang trí Giáng Sinh · <a class="link-light" href="Home.html#contact">Liên hệ</a></div></footer>` };
const Card = {
  props: ['p'], emits: ['view'], methods: { money },
  template: `<div class="card product h-100"><img :src="p.img" class="card-img-top" :alt="p.name">
    <div class="card-body d-flex flex-column"><h3 class="h6">{{ p.name }}</h3><p class="price">{{ money(p.price) }}</p>
    <button class="btn btn-noel mt-auto" data-bs-toggle="modal" data-bs-target="#quickView" @click="$emit('view', p)">Xem chi tiết</button></div></div>`
};
const Modal = {
  props: ['p'], data: () => ({ qty: 1 }), methods: { money, addToCart },
  watch: { p() { this.qty = 1; } },
  template: `<div class="modal fade" id="quickView" tabindex="-1"><div class="modal-dialog modal-dialog-centered"><div class="modal-content">
    <template v-if="p">
    <div class="modal-header"><h2 class="modal-title h5">{{ p.name }}</h2><button class="btn-close" data-bs-dismiss="modal" aria-label="Đóng"></button></div>
    <div class="modal-body"><img :src="p.img" class="img-fluid rounded mb-3" :alt="p.name"><p>{{ p.desc }}</p><p class="price">{{ money(p.price) }}</p>
      <label class="form-label">Số lượng <input type="number" min="1" class="form-control" v-model.number="qty"></label></div>
    <div class="modal-footer"><a class="btn btn-outline-secondary" :href="'Detail_product.html?id=' + p.id">Trang chi tiết</a>
      <button class="btn btn-noel" data-bs-dismiss="modal" @click="addToCart(p.id, qty)">Thêm vào giỏ</button></div>
    </template></div></div></div>`
};
function start(options) {
  const app = Vue.createApp(options);
  app.component('site-nav', Nav).component('site-foot', Foot).component('product-card', Card).component('quick-view', Modal);
  Object.assign(app.config.globalProperties, { money, addToCart });
  app.mount('#app');
}
