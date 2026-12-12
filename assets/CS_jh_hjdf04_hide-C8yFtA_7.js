const skillname = "Vân hồ đao pháp";
const name = "Bất dụng";
const nQuality = "";
const wuxing = "";
const skilltype = "Hư chiêu";
const lock = 0;
const skill_hit = { "sum": "0.6 Giây", "cunt": 2, "string": "0.thêm 1 giây, trạng thái0.5 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_yydf04_hide.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": "Tạm thời không dùng", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "78" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Mình Chính Diện Hình Quạt Khu Vực 120 Độ Bán Kính 5 mét" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 8, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "319", "1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_hjdf04_hide = {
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
  CS_jh_hjdf04_hide as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
