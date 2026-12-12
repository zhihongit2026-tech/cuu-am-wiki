const skillname = "CS_single_wxp";
const name = "Phong thao";
const nQuality = "Võ học môn phái";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const Photo = "icon/skill/cs_single_wxp01.png";
const power = "★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Đoạn Lưu Tiệt Thế, Tiên Phát Chế Nhân. Gây ra {@0:伤害包} lên kẻ địch trong phạm vi 5 mét và<span style="color:#FF3030">có thể ngắt quãng tụ lực chiêu thức đặc biệt của thủ vệ cấm địa</span>.<br><span style="color:#FF3030">Chiêu thức này chỉ có thể thi triển trong cấm địa</span>', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "13" }, { "name": "Thời gian ra chiêu", "value": "0.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải tại Trong Cấm Địa" }], "CoolDownTime": 15, "HeightDiff": "5", "HitCount": "5", "DamageCalculate": { "argv": ["494", "S.Thương ngoại công", "73", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_wxp01 = {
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
  CS_single_wxp01 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
