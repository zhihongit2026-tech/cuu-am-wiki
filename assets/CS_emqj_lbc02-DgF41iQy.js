const skillname = "Ly biệt đâm （Cấp độTinh rủ xuống)";
const name = "Ly sầu biệt tự";
const nQuality = "Võ học môn phái";
const wuxing = "Nhu";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "1000", "LockTargetTime": "1000", "LockSrcDist": "1.93", "LockTargetDist": "2.1", "SrcDodgeTime": "100", "TargetDodgeTime": "100", "SrcDodgeDist": "1.93", "TargetDodgeDist": "3" };
const Photo = "icon/skill/wx_jl0102.png";
const power = "★☆";
const data = [{ "now": "23800", "sum": 0, "desc": 'Công kích chiêu thức, trạng thái lượn vòng đâm thân, trạng thái đối với mục tiêu tạo thành {@0:伤害包}lên mục tiêu；<br>đồng thời nhưng ngoài định mức gia tăng bản thân nộ khí , trạng thái gia tăng lượng<span style="color:#FFAE00">“Ly Khổ"</span>trạng thái có thể chồng lên mà gia tăng .<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Thích" }], "CoolDownTime": 6, "HeightDiff": "5", "HitCount": "1", "DamageCalculate": { "argv": ["238", "S.Thương ngoại công", "101", "1", "3", ""], "n": "0.3", "arr": ["MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": 'Công kích chiêu thức, trạng thái lượn vòng đâm thân, trạng thái đối với mục tiêu tạo thành {@0:伤害包}lên mục tiêu；<br>đồng thời nhưng ngoài định mức gia tăng bản thân nộ khí , trạng thái gia tăng lượng<span style="color:#FFAE00">“Ly Khổ"</span>trạng thái có thể chồng lên mà gia tăng .<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Thích" }], "CoolDownTime": 6, "HeightDiff": "5", "HitCount": "1", "DamageCalculate": { "argv": ["238", "S.Thương ngoại công", "158", "1", "3", ""], "n": "0.3", "arr": ["MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": 'Công kích chiêu thức, trạng thái lượn vòng đâm thân, trạng thái đối với mục tiêu tạo thành {@0:伤害包}lên mục tiêu；<br>đồng thời nhưng ngoài định mức gia tăng bản thân nộ khí , trạng thái gia tăng lượng<span style="color:#FFAE00">“Ly Khổ"</span>trạng thái có thể chồng lên mà gia tăng .<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Thích" }], "CoolDownTime": 6, "HeightDiff": "5", "HitCount": "1", "DamageCalculate": { "argv": ["238", "S.Thương ngoại công", "228", "1", "3", ""], "n": "0.3", "arr": ["MagicPower"] } }];
const CS_emqj_lbc02 = {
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
  CS_emqj_lbc02 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
