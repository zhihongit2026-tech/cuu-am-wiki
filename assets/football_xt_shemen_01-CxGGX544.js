const skillname = "Tán Thủ Tiêu Dao Tát Tát Lạc";
const name = "Đá Vui Vẻ Sút Gôn";
const nQuality = "";
const wuxing = "";
const skilltype = "Hư chiêu";
const lock = { "LockSrcTime": "2500", "LockTargetTime": "2500", "LockSrcDist": "0.02", "LockTargetDist": "0.98" };
const Photo = "icon/skill/football_shemen_xtc.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#FFAE00">Điều kiện sử dụng</span>: Khi bản thân đang giữ quyền kiểm soát bóng (Khi bóng đang ở phe đối thủ, có thể sử dụng chiêu thức tấn công trong phạm vi 5 mét để kích hoạt khắc chế Hư Thực Giả giành lại quyền kiểm soát bóng)<br><span style="color:#FFAE00">Chọn mục tiêu</span>: Tự động chọn khung thành đối phương<br><span style="color:#FFAE00">Hiệu quả sử dụng</span>: Cố gắng sút bóng vào khung thành đối phương (Khoảng cách tối đa 30 mét, nếu vượt quá 30 mét thì chỉ đến khoảng cách tối đa)', "consume": [{ "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Dùng Hạn Chế", "value": "Bóng Đá - Nhất Định Phải ở vào Cầm Cầu Trạng thái" }], "CoolDownTime": 1, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": "" }];
const football_xt_shemen_01 = {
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
  football_xt_shemen_01 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
