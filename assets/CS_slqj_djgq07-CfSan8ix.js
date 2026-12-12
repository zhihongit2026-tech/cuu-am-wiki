const skillname = "Thái tổ trường quyền （Cấp độTinh rủ xuống)";
const name = "Thoán bộ thâu tâm";
const nQuality = "Võ học môn phái";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "530", "LockTargetTime": "530", "LockSrcDist": "1.11", "LockTargetDist": "0.8", "SrcDodgeTime": "530", "TargetDodgeTime": "530", "SrcDodgeDist": "1.08", "TargetDodgeDist": "2" };
const Photo = "icon/skill/wx_sl0104.png";
const power = "☆";
const data = [{ "now": "23800", "sum": 0, "desc": "Công kích chiêu thức, trạng thái đoạt thân đến mục tiêu trước mặt, trạng thái liên kích hai quyền tạo thành {@0:伤害包}.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "115", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "68900", "sum": 23800, "desc": "Công kích chiêu thức, trạng thái đoạt thân đến mục tiêu trước mặt, trạng thái liên kích hai quyền tạo thành {@0:伤害包}.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "180", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "164050", "sum": 92700, "desc": "Công kích chiêu thức, trạng thái đoạt thân đến mục tiêu trước mặt, trạng thái liên kích hai quyền tạo thành {@0:伤害包}.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "260", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }];
const CS_slqj_djgq07 = {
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
  CS_slqj_djgq07 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
