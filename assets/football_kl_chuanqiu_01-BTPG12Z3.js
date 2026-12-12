const skillname = "Tán Thủ Tiêu Dao Tát Tát Lạc";
const name = "Đá Vui Vẻ Chuyền Bóng";
const nQuality = "";
const wuxing = "";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "1900", "LockTargetTime": "1900", "LockSrcDist": "1.37", "LockTargetDist": "0.02" };
const Photo = "icon/skill/football_chuanqiu_klp.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#FFAE00">Điều kiện sử dụng</span>: Khi bản thân đang giữ quyền kiểm soát bóng (Khi bóng đang ở phe đối thủ, có thể sử dụng chiêu thức tấn công trong phạm vi 5 mét để kích hoạt khắc chế Hư Thực Giả giành lại quyền kiểm soát bóng)<br><span style="color:#FFAE00">Chọn mục tiêu</span>: Tự động chọn mục tiêu, ưu tiên chọn đồng đội gần mình nhất nằm giữa bản thân và khung thành đối phương, nếu không có đồng đội giữa bản thân và khung thành đối phương thì sẽ chuyền ngược lại cho đồng đội gần nhất, nếu xung quanh không có đồng đội thì sẽ chuyền cho mục tiêu đang được chọn hiện tại<br><span style="color:#FFAE00">Hiệu quả sử dụng</span>: Truyền bóng đến chân đồng đội (Chuyền trực tiếp đến vị trí của họ, nếu vượt quá khoảng cách tối đa thì chỉ đến khoảng cách tối đa)', "consume": [{ "name": "Phạm Vi Mục Tiêu", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ30 mét" }, { "name": "Tác Dụng Phạm Vi", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Dùng Hạn Chế", "value": "Bóng Đá - Nhất Định Phải ở vào Cầm Cầu Trạng thái" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }];
const football_kl_chuanqiu_01 = {
  skillname,
  name,
  nQuality,
  wuxing,
  skilltype,
  lock,
  Photo,
  power,
  data
};
export {
  Photo,
  data,
  football_kl_chuanqiu_01 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
