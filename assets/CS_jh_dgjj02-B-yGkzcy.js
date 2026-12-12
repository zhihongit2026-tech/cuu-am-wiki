const skillname = "Độc Cô Cửu Kiếm";
const name = "Thiêu đăng khán kiếm";
const nQuality = "Võ học tuyệt thế";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "1.299 Giây", "cunt": 5, "string": "0.366 Giây, trạng thái0.233 giây, trạng thái0.2 giây, hiệu quả0.2 giây, hiệu quả0.3 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_dgjj02.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#9932CD">-Tung hoànhNghịch Thuận, trạng thái Chiết Xung Phạt Địch -</span><br>Khiếu Kiếm Tụ Mang, trạng thái Trảm Múa Tung Bay, trạng tháitiếp tụcKích phi Xung Quanh Thù, và Gây {@0:伤害包}lên mục tiêu；<br>Nếu trạng tháimục tiêu Chính tại Thi Triển Kiếm Loại Chiêu thức, sẽ khiến họ tiến vào trạng thái<span style="color:#FFAE00">“Phá vỡ Kiếm "</span>： Hạn Chế Dùng Kiếm Loại Chiêu thức, trạng tháiTrạng tháitiếp tục5 Giây lên mục tiêu；<br>Chiêu thức<span style="color:#f9fc00">Cuồng Phóng Bất Ky</span>：bản thânmục tiêu chưa đỡ đòn bị Kiếm Loại Chiêu thức Khóa, hiệu quả duy trì của Y Nguyên nhưng Lấy ra chiêu.', "consume": [{ "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Đơn Kiếm, trạng tháibản thân Không mục tiêu đang tồn tại trạng tháiKích phi、Kích đảo、đánh bật• Khóa buff, trạng thái Không Cách Nào tạiHôn mê/phong chiêuLúcDùng— Độc Cô Cửu Kiếm" }], "CoolDownTime": 8, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "414", "1.3", "5", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_dgjj02 = {
  skillname,
  name,
  nQuality,
  wuxing,
  skilltype,
  lock,
  skill_hit,
  Photo,
  power,
  data
};
export {
  Photo,
  data,
  CS_jh_dgjj02 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
