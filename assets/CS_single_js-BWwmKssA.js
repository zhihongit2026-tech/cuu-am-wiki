const skillname = "Hoa Sơn Phái Tán Thủ";
const name = "Kiếm thí";
const nQuality = "Võ học giang hồ";
const wuxing = "Nhu";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "1.3 giây", "cunt": 1, "string": "1.3 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_js.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Khí lạnh tây bắc kiếm của ai, tiếng đầy đông nam mấy chỗ tiêu.<br>Thúc đẩy nội lực, phóng ra kiếm trận bán kính 10 mét tại khu vực đã chọn, gây ra {@0:伤害包} lên mục tiêu trong kiếm trận, khiến mục tiêu bị kiếm khí chấn động nhập vào cơ thể, nếu rời khỏi phạm vi kiếm trận sẽ bị<span style="color:#f9fc00">cấm khinh công</span>, và giảm mạnh<span style="color:#f9fc00">tốc độ di chuyển</span>, hiệu ứng duy trì 3 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 10 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "10", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "265", "1.3", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Khí lạnh tây bắc kiếm của ai, tiếng đầy đông nam mấy chỗ tiêu.<br>Thúc đẩy nội lực, phóng ra kiếm trận bán kính 10 mét tại khu vực đã chọn, gây ra {@0:伤害包} lên mục tiêu trong kiếm trận, khiến mục tiêu bị kiếm khí chấn động nhập vào cơ thể, nếu rời khỏi phạm vi kiếm trận sẽ bị<span style="color:#f9fc00">cấm khinh công</span>, và giảm mạnh<span style="color:#f9fc00">tốc độ di chuyển</span>, hiệu ứng duy trì 4 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 10 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "10", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "360", "1.3", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Khí lạnh tây bắc kiếm của ai, tiếng đầy đông nam mấy chỗ tiêu.<br>Thúc đẩy nội lực, phóng ra kiếm trận bán kính 10 mét tại khu vực đã chọn, gây ra {@0:伤害包} lên mục tiêu trong kiếm trận, khiến mục tiêu bị kiếm khí chấn động nhập vào cơ thể, nếu rời khỏi phạm vi kiếm trận sẽ bị<span style="color:#f9fc00">cấm khinh công</span>, và giảm mạnh<span style="color:#f9fc00">tốc độ di chuyển</span>, hiệu ứng duy trì 5 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 10 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "10", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "467", "1.3", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_js = {
  skillname,
  name,
  nQuality,
  wuxing,
  skilltype,
  lock,
  skill_hit,
  Photo,
  power,
  data
};
export {
  Photo,
  data,
  CS_single_js as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
