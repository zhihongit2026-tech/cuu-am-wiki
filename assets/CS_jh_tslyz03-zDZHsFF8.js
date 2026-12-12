const skillname = "Thiên Sơn Lục Dương Chưởng";
const name = "Dương quan tam điệp";
const nQuality = "Thô thiển công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "1400", "LockTargetTime": "1400", "LockSrcDist": "2.58", "LockTargetDist": "3.2", "SrcDodgeTime": "1400", "TargetDodgeTime": "1400", "SrcDodgeDist": "2.58", "TargetDodgeDist": "3" };
const skill_hit = { "sum": "1.399 Giây", "cunt": 3, "string": "0.4 Giây, trạng thái0.533 giây, trạng thái0.466 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/wx_jh_jlsz06.png";
const power = "";
const data = [{ "now": "178900", "sum": 0, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Dương Cương kích phát Loạn Tâm Trần phát tác gây sát thương Dương.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "114" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "722", "1.4", "3", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "275250", "sum": 178900, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Dương Cương kích phát Loạn Tâm Trần phát tác gây sát thương Dương.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "131" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": "" }, { "now": "550550", "sum": 454150, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Dương Cương kích phát Loạn Tâm Trần phát tác gây sát thương Dương.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "149" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "931", "1.4", "3", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "883050", "sum": 1004700, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Dương Cương kích phát Loạn Tâm Trần phát tác gây sát thương Dương.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "169" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "1042", "1.4", "3", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "1286650", "sum": 1887750, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Dương Cương kích phát Loạn Tâm Trần phát tác gây sát thương Dương.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "189" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "1163", "1.4", "3", ""], "n": "0.3", "arr": ["MeleePower"] } }];
const CS_jh_tslyz03 = {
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
  CS_jh_tslyz03 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
