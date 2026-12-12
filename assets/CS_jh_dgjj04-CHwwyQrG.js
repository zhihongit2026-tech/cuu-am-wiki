const skillname = "Độc Cô Cửu Kiếm";
const name = "Hoành đoạn minh thương";
const nQuality = "Cổ phổ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "2.932 giây", "cunt": 9, "string": "0.333 giây, trạng thái0.133 giây, trạng thái0.4 Giây, trạng thái0.2 giây, hiệu quả0.333 giây, trạng thái1.2 giây, hiệu quả0.thêm 1 giây, trạng thái0.133 giây, trạng thái0.thêm 1 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_dgjj04.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#9932CD">-Hàn Giao Phiên Giang, Thoa Vân Nhiếp Nguyệt-</span><br>Đãng Kiếm Bình Không, Tuần Dực Đột Ngột, <span style="color:#f9fc00">Gây Choáng</span> kẻ địch phía trước, và gây ra {@0:伤害包}；<br>Nếu mục tiêu đang thi triển chiêu thức hệ côn, thì khiến họ vào trạng thái<span style="color:#FFAE00">“Phá Thương”</span>: Giới hạn sử dụng chiêu thức hệ côn, trạng thái duy trì 5 giây；<br>Chiêu thức<span style="color:#f9fc00">Cuồng Phóng Bất Ky</span>: Bản thân bị chiêu thức hệ côn khóa, vẫn có thể xuất chiêu, và gây ra lượng lớn sát thương phụ thêm.<br><span style="color:#FF3030">（Chiêu thức này phải dùng 【Ỷ Thiên Kiếm】 mới có thể thi triển）</span>', "consume": [{ "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 8 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Đơn Kiếm, trạng tháibản thân Không mục tiêu đang tồn tại trạng tháiKích phi、Kích đảo、đánh bật• Khóa buff, trạng thái Không Cách Nào tạiHôn mê/phong chiêuLúcDùng— Độc Cô Cửu Kiếm" }], "CoolDownTime": 20, "HeightDiff": "8", "HitCount": "10", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "1213", "2.9", "9", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_dgjj04 = {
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
  CS_jh_dgjj04 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
