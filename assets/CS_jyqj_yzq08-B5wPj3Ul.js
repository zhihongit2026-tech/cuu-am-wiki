const skillname = "Ưng trảo quyền （Cấp độTinh rủ xuống)";
const name = "Ưng dương hổ phệ";
const nQuality = "Võ học môn phái";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "2700", "LockTargetTime": "2700", "LockSrcDist": "0.18", "LockTargetDist": "0.18", "SrcDodgeTime": "1700", "TargetDodgeTime": "1700", "SrcDodgeDist": "-0.14", "TargetDodgeDist": "0" };
const Photo = "icon/skill/wx_jy0406.png";
const power = "★☆";
const data = [{ "now": "23800", "sum": 0, "desc": "Chiêu thức xung phong, chỉ nhắm vào mục tiêu đã ngã xuống đất ở đường cùng cuối ngõ, tuyệt vọng cào xé gây {@0:伤害包} lên họ.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 2 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 3, "HeightDiff": "2", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Cương", "265", "2.3", "6", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": "Chiêu thức xung phong, chỉ nhắm vào mục tiêu đã ngã xuống đất ở đường cùng cuối ngõ, tuyệt vọng cào xé gây {@0:伤害包} lên họ.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 2 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 3, "HeightDiff": "2", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Cương", "414", "2.3", "6", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": "Chiêu thức xung phong, chỉ nhắm vào mục tiêu đã ngã xuống đất ở đường cùng cuối ngõ, tuyệt vọng cào xé gây {@0:伤害包} lên họ.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 2 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 3, "HeightDiff": "2", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Cương", "597", "2.3", "6", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jyqj_yzq08 = {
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
  CS_jyqj_yzq08 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
