const skillname = "Mê hồn tiêu （Cấp độTinh rủ xuống)";
const name = "Lưu tinh truy nguyệt";
const nQuality = "Võ học môn phái";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const Photo = "icon/skill/wx_tm_mhb03.png";
const power = "★☆";
const data = [{ "now": "23800", "sum": 0, "desc": "Một phi tiêu nhanh chóng, phá không lao ra, gây cho mục tiêu và kẻ địch trong phạm vi 5 mét xung quanh {@0:伤害包}.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Thời gian ra chiêu", "value": "0.7 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 25 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Kỹ Năng Tác Dụng Đối Tượng • Tròn Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Phi Tiêu" }], "CoolDownTime": 2, "HeightDiff": "25", "HitCount": "10", "DamageCalculate": { "argv": ["251", "S.Thương ngoại công", "61", "1", "1", ""], "n": "0.25", "arr": ["ShotPower"] } }, { "now": "68900", "sum": 23800, "desc": "Một phi tiêu nhanh chóng, phá không lao ra, gây cho mục tiêu và kẻ địch trong phạm vi 5 mét xung quanh {@0:伤害包}.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Thời gian ra chiêu", "value": "0.7 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 25 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Kỹ Năng Tác Dụng Đối Tượng • Tròn Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Phi Tiêu" }], "CoolDownTime": 2, "HeightDiff": "25", "HitCount": "10", "DamageCalculate": { "argv": ["251", "S.Thương ngoại công", "95", "1", "1", ""], "n": "0.25", "arr": ["ShotPower"] } }, { "now": "164050", "sum": 92700, "desc": "Một phi tiêu nhanh chóng, phá không lao ra, gây cho mục tiêu và kẻ địch trong phạm vi 5 mét xung quanh {@0:伤害包}.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Thời gian ra chiêu", "value": "0.7 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 25 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Kỹ Năng Tác Dụng Đối Tượng • Tròn Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Phi Tiêu" }], "CoolDownTime": 2, "HeightDiff": "25", "HitCount": "10", "DamageCalculate": { "argv": ["251", "S.Thương ngoại công", "137", "1", "1", ""], "n": "0.25", "arr": ["ShotPower"] } }];
const CS_tmqj_mhb01 = {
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
  CS_tmqj_mhb01 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
