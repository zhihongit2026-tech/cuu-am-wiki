const skillname = "Truy phong đao （Cấp độTinh rủ xuống)";
const name = "Khoái đao loạn ma";
const nQuality = "Võ học môn phái";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "1100", "LockTargetTime": "1100", "LockSrcDist": "3.07", "LockTargetDist": "2.5", "SrcDodgeTime": "1066", "TargetDodgeTime": "1066", "SrcDodgeDist": "3.07", "TargetDodgeDist": "4.5" };
const Photo = "icon/skill/wx_jl_zfd02.png";
const power = "☆";
const data = [{ "now": "23800", "sum": 0, "desc": 'Công kích chiêu thức, trạng thái lăn lộn vung mạnh kích đối với mục tiêu tạo thành {@0:伤害包}lên mục tiêu； đương chỗ mục tiêu tại<span style="color:#FFAE00">“ chấn thương "</span>lúc lại nhận ngoài định mức cương tính tổn thương<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Đao" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương Cương", "111", "1.1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": 'Công kích chiêu thức, trạng thái lăn lộn vung mạnh kích đối với mục tiêu tạo thành {@0:伤害包}lên mục tiêu； đương chỗ mục tiêu tại<span style="color:#FFAE00">“ chấn thương "</span>lúc lại nhận ngoài định mức cương tính tổn thương<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Đao" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương Cương", "174", "1.1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": 'Công kích chiêu thức, trạng thái lăn lộn vung mạnh kích đối với mục tiêu tạo thành {@0:伤害包}lên mục tiêu； đương chỗ mục tiêu tại<span style="color:#FFAE00">“ chấn thương "</span>lúc lại nhận ngoài định mức cương tính tổn thương<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Đao" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương Cương", "251", "1.1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jlqj_zfd02 = {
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
  CS_jlqj_zfd02 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
