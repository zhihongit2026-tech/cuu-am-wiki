const skillname = "Hoa Sơn Phái Tán Thủ";
const name = "Kiếm vấn sương tuyết";
const nQuality = "Võ học giang hồ";
const wuxing = "Nhu";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "2.166 Giây", "cunt": 1, "string": "2.166 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/hs_jwsx.png";
const power = "";
const data = [{ "now": "133200", "sum": 0, "desc": 'Khuất hồ tiêu quản tóc đen trắng, kiếm múa sương tuyết thổi thanh xuân.<br>Khi nộ khí bản thân cao hơn 50 sẽ<span style="color:#f9fc00">Kích phi</span>mục tiêu chưa đỡ đòn. Cắm Phi Vân Kiếm vào đất. Đơn vị bạn bè có thể nhấn vào Phi Vân Kiếm để thêm trạng thái<span style="color:#FFAE00">“Vạn Kiếm Thần Phục"</span>cho bản thân, mỗi lần gây sát thương lên mục tiêu có khả năng gây thêm 10% sát thương lên mục tiêu hiện tại, duy trì 30 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 50 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "50", "HitCount": "20", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Khuất hồ tiêu quản tóc đen trắng, kiếm múa sương tuyết thổi thanh xuân.<br>Khi nộ khí bản thân cao hơn 50 sẽ<span style="color:#f9fc00">Kích phi</span>mục tiêu chưa đỡ đòn. Cắm Phi Vân Kiếm vào đất. Đơn vị bạn bè có thể nhấn vào Phi Vân Kiếm để thêm trạng thái<span style="color:#FFAE00">“Vạn Kiếm Thần Phục"</span>cho bản thân, mỗi lần gây sát thương lên mục tiêu có khả năng gây thêm 20% sát thương lên mục tiêu hiện tại, duy trì 30 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 50 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "50", "HitCount": "20", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Khuất hồ tiêu quản tóc đen trắng, kiếm múa sương tuyết thổi thanh xuân.<br>Khi nộ khí bản thân cao hơn 50 sẽ<span style="color:#f9fc00">Kích phi</span>mục tiêu chưa đỡ đòn. Cắm Phi Vân Kiếm vào đất. Đơn vị bạn bè có thể nhấn vào Phi Vân Kiếm để thêm trạng thái<span style="color:#FFAE00">“Vạn Kiếm Thần Phục"</span>cho bản thân, mỗi lần gây sát thương lên mục tiêu có khả năng gây thêm 30% sát thương lên mục tiêu hiện tại, duy trì 30 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 50 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "50", "HitCount": "20", "DamageCalculate": "" }];
const CS_single_hsp_jwsx = {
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
  CS_single_hsp_jwsx as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
