const skillname = "Lạc anh phi hoa kiếm （Cấp độTinh rủ xuống)";
const name = "Phi yến phản";
const nQuality = "Võ học môn phái";
const wuxing = "Nhu";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "1066", "LockTargetTime": "1066", "LockSrcDist": "0", "LockTargetDist": "0", "SrcDodgeTime": "1000", "TargetDodgeTime": "1000", "SrcDodgeDist": "0", "TargetDodgeDist": "0" };
const Photo = "icon/skill/wx_jz0803.png";
const power = "★☆";
const data = [{ "now": "23800", "sum": 0, "desc": "Công kích chiêu thức, trạng thái phiêu dật chọn kích, trạng thái đối với mục tiêu tạo thành {@0:伤害包}lên mục tiêu；<br>đương mục tiêu hạ bàn bất ổn lúc , trạng thái có thể đem kỳ đánh bay đến không trung .<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 6, "HeightDiff": "5", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "111", "1.1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": "Công kích chiêu thức, trạng thái phiêu dật chọn kích, trạng thái đối với mục tiêu tạo thành {@0:伤害包}lên mục tiêu；<br>đương mục tiêu hạ bàn bất ổn lúc , trạng thái có thể đem kỳ đánh bay đến không trung .<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 6, "HeightDiff": "5", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "174", "1.1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": "Công kích chiêu thức, trạng thái phiêu dật chọn kích, trạng thái đối với mục tiêu tạo thành {@0:伤害包}lên mục tiêu；<br>đương mục tiêu hạ bàn bất ổn lúc , trạng thái có thể đem kỳ đánh bay đến không trung .<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 6, "HeightDiff": "5", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "251", "1.1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jzqj_lyfh02 = {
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
  CS_jzqj_lyfh02 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
