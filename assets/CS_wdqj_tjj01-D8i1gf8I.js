const skillname = "Thái Cực Kiếm （Cấp độTinh rủ xuống)";
const name = "Sư tử diêu đầu";
const nQuality = "Võ học môn phái";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "933", "LockTargetTime": "933", "LockSrcDist": "0.55", "LockTargetDist": "0", "SrcDodgeTime": "933", "TargetDodgeTime": "933", "SrcDodgeDist": "0.55", "TargetDodgeDist": "1.2" };
const Photo = "icon/skill/wx_wd0803.png";
const power = "☆";
const data = [{ "now": "23800", "sum": 0, "desc": "Công kích chiêu thức, trạng thái linh động bày kiếm song kích, trạng thái đối với mục tiêu tạo thành {@0:伤害包}.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "101", "1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": "Công kích chiêu thức, trạng thái linh động bày kiếm song kích, trạng thái đối với mục tiêu tạo thành {@0:伤害包}.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "158", "1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": "Công kích chiêu thức, trạng thái linh động bày kiếm song kích, trạng thái đối với mục tiêu tạo thành {@0:伤害包}.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "228", "1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_wdqj_tjj01 = {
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
  CS_wdqj_tjj01 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
