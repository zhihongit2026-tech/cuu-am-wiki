const skillname = "Lạc anh phi hoa kiếm （Cấp độTinh rủ xuống)";
const name = "Lạc anh phi hoa";
const nQuality = "Võ học môn phái";
const wuxing = "Nhu";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "1000", "LockTargetTime": "1000", "LockSrcDist": "0.27", "LockTargetDist": "0", "SrcDodgeTime": "1000", "TargetDodgeTime": "1000", "SrcDodgeDist": "0.27", "TargetDodgeDist": "0" };
const Photo = "icon/skill/wx_jz0805.png";
const power = "☆";
const data = [{ "now": "23800", "sum": 0, "desc": "Chiêu thức xung phong, Kiếm khí rực rỡ, xung kích mục tiêu gây {@0:伤害包}lên mục tiêu；<br>Chiêu thức có thể đánh rớt mục tiêu trên không, và khiến họ bị tê liệt hai chân: giảm tốc và không thể sử dụng khinh công.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 8, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "101", "1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": "Chiêu thức xung phong, Kiếm khí rực rỡ, xung kích mục tiêu gây {@0:伤害包}lên mục tiêu；<br>Chiêu thức có thể đánh rớt mục tiêu trên không, và khiến họ bị tê liệt hai chân: giảm tốc và không thể sử dụng khinh công.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 8, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "158", "1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": "Chiêu thức xung phong, Kiếm khí rực rỡ, xung kích mục tiêu gây {@0:伤害包}lên mục tiêu；<br>Chiêu thức có thể đánh rớt mục tiêu trên không, và khiến họ bị tê liệt hai chân: giảm tốc và không thể sử dụng khinh công.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 8, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "228", "1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jzqj_lyfh05 = {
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
  CS_jzqj_lyfh05 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
