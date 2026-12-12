const skillname = "Linh xà bổng pháp （Cấp độTinh rủ xuống)";
const name = "Long xà phi động";
const nQuality = "Võ học môn phái";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "1033", "LockTargetTime": "1033", "LockSrcDist": "0.01", "LockTargetDist": "0.3", "SrcDodgeTime": "1000", "TargetDodgeTime": "1000", "SrcDodgeDist": "0.01", "TargetDodgeDist": "1" };
const Photo = "icon/skill/wx_jh_lszf02.png";
const power = "☆";
const data = [{ "now": "23800", "sum": 0, "desc": 'Chiêu thức xung phong, Linh Động Bãi Kích, gây {@0:伤害包} lên mục tiêu, đệ tử Tông Môn Cái Bang tấn công mục tiêu đang trúng<span style="color:#FFAE00">“Linh Xà Kỳ Độc"</span>chưa đỡ đòn, có thể tức thời tiêm thêm một luồng<span style="color:#FFAE00">“Linh Xà Kỳ Độc"</span>.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoạn Côn" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["239", "S.Thương ngoại công", "101", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "68900", "sum": 23800, "desc": 'Chiêu thức xung phong, Linh Động Bãi Kích, gây {@0:伤害包} lên mục tiêu, đệ tử Tông Môn Cái Bang tấn công mục tiêu đang trúng<span style="color:#FFAE00">“Linh Xà Kỳ Độc"</span>chưa đỡ đòn, có thể tức thời tiêm thêm một luồng<span style="color:#FFAE00">“Linh Xà Kỳ Độc"</span>.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoạn Côn" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["239", "S.Thương ngoại công", "158", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "164050", "sum": 92700, "desc": 'Chiêu thức xung phong, Linh Động Bãi Kích, gây {@0:伤害包} lên mục tiêu, đệ tử Tông Môn Cái Bang tấn công mục tiêu đang trúng<span style="color:#FFAE00">“Linh Xà Kỳ Độc"</span>chưa đỡ đòn, có thể tức thời tiêm thêm một luồng<span style="color:#FFAE00">“Linh Xà Kỳ Độc"</span>.<br>（Cấp độChiêu thức này có thể dùng khinh công nhanh chóng tiếp cận đối thủ)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoạn Côn" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["239", "S.Thương ngoại công", "228", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }];
const CS_gbqj_lsbf02 = {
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
  CS_gbqj_lsbf02 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
