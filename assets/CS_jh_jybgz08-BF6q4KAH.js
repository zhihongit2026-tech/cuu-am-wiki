const skillname = "Cửu Âm Bạch Cốt Trảo";
const name = "Lục âm dĩ cực";
const nQuality = "Thô thiển công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "2200", "LockTargetTime": "2200", "LockSrcDist": "1.93", "LockTargetDist": "2", "SrcDodgeTime": "2200", "TargetDodgeTime": "2200", "SrcDodgeDist": "1.93", "TargetDodgeDist": "2" };
const skill_hit = { "sum": "2.233 giây", "cunt": 1, "string": "2.233 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/skill_sp_20.png";
const power = "";
const data = [{ "now": "156550", "sum": 0, "desc": "Chiêu này chỉ dùng khi gặp kẻ địch mạnh, một đòn Phá Phủ Trầm Châu, sẽ dồn tất cả âm khí tích lũy trong cơ thể vào đầu ngón tay rồi tuôn ra, gây ra {@0:伤害包}", "consume": [{ "name": "Tiêu hao Nộ Khí", "value": "50" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "1168", "2.2", "1", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "240850", "sum": 156550, "desc": "Chiêu này chỉ dùng khi gặp kẻ địch mạnh, một đòn Phá Phủ Trầm Châu, sẽ dồn tất cả âm khí tích lũy trong cơ thể vào đầu ngón tay rồi tuôn ra, gây ra {@0:伤害包}", "consume": [{ "name": "Tiêu hao Nộ Khí", "value": "50" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "1367", "2.2", "1", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "481750", "sum": 397400, "desc": "Chiêu này chỉ dùng khi gặp kẻ địch mạnh, một đòn Phá Phủ Trầm Châu, sẽ dồn tất cả âm khí tích lũy trong cơ thể vào đầu ngón tay rồi tuôn ra, gây ra {@0:伤害包}", "consume": [{ "name": "Tiêu hao Nộ Khí", "value": "50" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "1579", "2.2", "1", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "772700", "sum": 879150, "desc": "Chiêu này chỉ dùng khi gặp kẻ địch mạnh, một đòn Phá Phủ Trầm Châu, sẽ dồn tất cả âm khí tích lũy trong cơ thể vào đầu ngón tay rồi tuôn ra, gây ra {@0:伤害包}", "consume": [{ "name": "Tiêu hao Nộ Khí", "value": "50" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "1806", "2.2", "1", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": 0, "sum": 1651850, "desc": "Chiêu này chỉ dùng khi gặp kẻ địch mạnh, một đòn Phá Phủ Trầm Châu, sẽ dồn tất cả âm khí tích lũy trong cơ thể vào đầu ngón tay rồi tuôn ra, gây ra {@0:伤害包}", "consume": [{ "name": "Tiêu hao Nộ Khí", "value": "50" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "2043", "2.2", "1", ""], "n": "0.3", "arr": ["MeleePower"] } }];
const CS_jh_jybgz08 = {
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
  CS_jh_jybgz08 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
