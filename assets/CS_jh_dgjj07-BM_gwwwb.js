const skillname = "Độc Cô Cửu Kiếm";
const name = "Ách oản để chưởng";
const nQuality = "Cổ phổ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.4 Giây", "cunt": 1, "string": "0.4 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_dgjj07.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#9932CD">-Càn Khôn Tương Kích, Hữu Tiến Vô Thoái-</span><br>Huyền Phong Đảo Thích, Lạc Địa Băng Tồi, chấn ngã kẻ địch xung quanh, gây ra {@0:伤害包}；<br>Nếu mục tiêu đang thi triển chiêu thức hệ tay không, thì khiến họ vào trạng thái<span style="color:#FFAE00">“Phá Chưởng”</span>: Giới hạn sử dụng chiêu thức hệ tay không, trạng thái duy trì 5 giây；<br>Chiêu thức<span style="color:#f9fc00">Cuồng Phóng Bất Ky</span>: Bản thân bị chiêu thức hệ tay không khóa, vẫn có thể xuất chiêu, và gây ra lượng lớn sát thương phụ thêm.<br><span style="color:#FF3030">（Chiêu thức này phải dùng 【Ỷ Thiên Kiếm】 mới có thể thi triển）</span>', "consume": [{ "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 20 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Đơn Kiếm, trạng tháibản thân Không mục tiêu đang tồn tại trạng tháiKích phi、Kích đảo、đánh bật• Khóa buff, trạng thái Không Cách Nào tạiHôn mê/phong chiêuLúcDùng— Độc Cô Cửu Kiếm" }], "CoolDownTime": 20, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "418", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_dgjj07 = {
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
  CS_jh_dgjj07 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
