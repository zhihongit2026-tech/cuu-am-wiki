const skillname = "Tật Quỷ Đao";
const name = "Vạn quỷ lai triều";
const nQuality = "Thô thiển công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "4800", "LockTargetTime": "4800", "SrcDodgeTime": "2633", "TargetDodgeTime": "2633" };
const Photo = "icon/skill/wx_jy_tmzh05.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": "Sát thương đơn thể hoa lệ, mỗi lần gây {@0:伤害包}", "consume": [{ "name": "Tiêu hao Nộ Khí", "value": "50" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": "" }];
const CS_jy_jgd07 = {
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
  CS_jy_jgd07 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
