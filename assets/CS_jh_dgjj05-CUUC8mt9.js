const skillname = "Độc Cô Cửu Kiếm";
const name = "Tiên trường mạc cập";
const nQuality = "Võ học tuyệt thế";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.666 Giây", "cunt": 2, "string": "0.333 giây, trạng thái0.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_dgjj05.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#9932CD">-Tĩnh Quan Vạn Tượng, Tị Đoản Dương Trường-</span><br>Hoán Kiếm Phù Hương, Thương Ba Cực Dật, giới hạn kẻ địch xung quanh thi triển Khinh công, và gây ra {@0:伤害包}lên mục tiêu；<br>Nếu mục tiêu đang thi triển chiêu thức hệ thích (dao găm), thì khiến họ vào trạng thái<span style="color:#FFAE00">“Phá Tiên"</span>: Giới hạn sử dụng chiêu thức hệ thích (dao găm), trạng thái duy trì 5 giâylên mục tiêu；<br>Chiêu thức<span style="color:#f9fc00">Cuồng Phóng Bất Ky</span>: Bản thân bị chiêu thức hệ thích (dao găm) khóa, vẫn có thể xuất chiêu.', "consume": [{ "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Đơn Kiếm, trạng tháibản thân Không mục tiêu đang tồn tại trạng tháiKích phi、Kích đảo、đánh bật• Khóa buff, trạng thái Không Cách Nào tạiHôn mê/phong chiêuLúcDùng— Độc Cô Cửu Kiếm" }], "CoolDownTime": 8, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "319", "1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_dgjj05 = {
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
  CS_jh_dgjj05 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
