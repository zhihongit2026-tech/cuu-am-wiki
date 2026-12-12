const skillname = "Phật Tâm Chưởng";
const name = "Như ý thiên thủ quan âm ấn";
const nQuality = "Tuyệt đỉnh công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.333 giây", "cunt": 1, "string": "0.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_xfz04.png";
const power = "★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#FF3030">Tùy chi biện sắc, đắc nhiếp vi nhất</span><br>Kết <span style="color:#FFAE00">Như Ý Thiên Thủ Quán Âm Ấn</span>: Xóa bỏ thời gian hồi chiêu chung giữa các bộ võ học của đồng đội trong tổ đội trong phạm vi 40 mét xung quanh, và giảm 50% tiêu hao nội lực, nộ khí của chiêu thức.<br>Trong Cấm Địa, hiệu ứng này kéo dài 40 giây<br>Ở các cảnh khác, chỉ có hiệu lực với 3 lần xuất chiêu tiếp theo.<br>（Đồng đội chịu ảnh hưởng của hiệu ứng này sẽ bị khí mạch cổ động, trong 10 phút không thể bị ảnh hưởng bởi Như Ý Thiên Thủ Quán Âm Ấn lần nữa）', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "8" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 40 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 300, "HeightDiff": "40", "HitCount": "6", "DamageCalculate": "" }];
const CS_jh_xfz04 = {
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
  CS_jh_xfz04 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
