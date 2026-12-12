const skillname = "Thái Cực Kiếm （Cấp độTinh rủ xuống)";
const name = "Phong tảo mai hoa";
const nQuality = "Võ học môn phái";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "500", "LockTargetTime": "500", "LockSrcDist": "0", "LockTargetDist": "0", "SrcDodgeTime": "433", "TargetDodgeTime": "433", "SrcDodgeDist": "0", "TargetDodgeDist": "0" };
const Photo = "icon/skill/wx_wd0601.png";
const power = "★☆";
const data = [{ "now": "23800", "sum": 0, "desc": "Vận công hướng không trung huy sái kiếm khí, trạng thái đánh rơi phạm vi bên trong tất cả địch nhân, trạng thái tạo thành {@0:伤害包}, trạng thái bị đánh rơi mục tiêu 5 giây bên trong không cách nào sử dụng khinh công", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Kỹ Năng Tác Dụng Đối Tượng • Tròn Bán Kính 3 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 8, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "101", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": "Vận công hướng không trung huy sái kiếm khí, trạng thái đánh rơi phạm vi bên trong tất cả địch nhân, trạng thái tạo thành {@0:伤害包}, trạng thái bị đánh rơi mục tiêu 5 giây bên trong không cách nào sử dụng khinh công", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Kỹ Năng Tác Dụng Đối Tượng • Tròn Bán Kính 3 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 8, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "158", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": "Vận công hướng không trung huy sái kiếm khí, trạng thái đánh rơi phạm vi bên trong tất cả địch nhân, trạng thái tạo thành {@0:伤害包}, trạng thái bị đánh rơi mục tiêu 5 giây bên trong không cách nào sử dụng khinh công", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Kỹ Năng Tác Dụng Đối Tượng • Tròn Bán Kính 3 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 8, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "228", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_wdqj_tjj09 = {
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
  CS_wdqj_tjj09 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
