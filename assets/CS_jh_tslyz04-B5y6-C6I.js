const skillname = "Thiên Sơn Lục Dương Chưởng";
const name = "Lịch dương vũ hâm";
const nQuality = "Thô thiển công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "633", "LockTargetTime": "633", "LockSrcDist": "1.02", "LockTargetDist": "1", "SrcDodgeTime": "633", "TargetDodgeTime": "633", "SrcDodgeDist": "1.02", "TargetDodgeDist": "0.6" };
const skill_hit = { "sum": "0.632 giây", "cunt": 2, "string": "0.366 Giây, trạng thái0.266 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/wx_jh_xl01.png";
const power = "";
const data = [{ "now": "178900", "sum": 0, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Âm Nhu kích phát Loạn Tâm Trần phát tác gây sát thương Âm.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "114" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "516", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "275250", "sum": 178900, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Âm Nhu kích phát Loạn Tâm Trần phát tác gây sát thương Âm.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "131" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "587", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "550550", "sum": 454150, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Âm Nhu kích phát Loạn Tâm Trần phát tác gây sát thương Âm.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "149" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "665", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "883050", "sum": 1004700, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Âm Nhu kích phát Loạn Tâm Trần phát tác gây sát thương Âm.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "169" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "744", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "1286650", "sum": 1887750, "desc": "Liên tục xuất chưởng, mang theo nội kình hùng hậu, gây ra {@0:伤害包} cho mục tiêu. Nếu mục tiêu có Loạn Tâm Trần trong cơ thể, sẽ dùng nội lực Âm Nhu kích phát Loạn Tâm Trần phát tác gây sát thương Âm.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "189" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 5, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "831", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }];
const CS_jh_tslyz04 = {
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
  CS_jh_tslyz04 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
