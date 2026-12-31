// Ảnh minh họa tạo bằng SVG. Muốn dùng ảnh thật: thay img bằng 'images/ten-anh.jpg'
const art = (icon, color) => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${color}"/><circle cx="200" cy="150" r="105" fill="#fff" opacity=".18"/><text x="200" y="195" font-size="130" text-anchor="middle">${icon}</text></svg>`);
const PRODUCTS = [
  ['Cây thông Noel 1m5','Cây thông',650000,'🎄','#14452f','PVC, chân sắt','150 cm'],
  ['Cây thông mini để bàn','Cây thông',120000,'🌲','#2d6a4f','PVC, chậu gỗ','40 cm'],
  ['Bộ 24 quả châu đỏ vàng','Trang trí treo',185000,'🔴','#a4161a','Nhựa bóng','Ø 6 cm'],
  ['Ngôi sao đỉnh cây','Trang trí treo',95000,'⭐','#1d3557','Nhựa phủ kim tuyến','25 cm'],
  ['Chuông đồng treo cửa','Trang trí treo',75000,'🔔','#7f1014','Kim loại','10 cm'],
  ['Tất Noel đựng quà','Trang trí treo',60000,'🧦','#2d6a4f','Vải nỉ','45 cm'],
  ['Dây đèn LED 10m','Đèn trang trí',140000,'💡','#1d3557','Dây đồng, 100 bóng','10 m'],
  ['Nến thơm Giáng Sinh','Đèn trang trí',110000,'🕯️','#7f1014','Sáp đậu nành','200 g'],
  ['Ông già Noel nhồi bông','Quà tặng',230000,'🎅','#14452f','Vải, bông gòn','50 cm'],
  ['Người tuyết trang trí','Quà tặng',190000,'⛄','#457b9d','Vải nỉ','35 cm'],
  ['Tuần lộc gỗ','Quà tặng',160000,'🦌','#6f4e37','Gỗ thông','30 cm'],
  ['Hộp quà trang trí (bộ 3)','Quà tặng',90000,'🎁','#a4161a','Giấy cứng, nơ lụa','10–20 cm']
].map((p, i) => ({id:i+1, name:p[0], cat:p[1], price:p[2], img:art(p[3],p[4]), material:p[5], size:p[6],
  desc:`${p[0]} giúp góc nhà thêm không khí Giáng Sinh. Nhẹ, dễ sắp đặt và dùng lại được nhiều mùa.`}));
