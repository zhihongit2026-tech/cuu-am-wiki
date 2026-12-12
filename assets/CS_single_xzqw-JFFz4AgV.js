const skillname = "Huyết Đao Môn Tán Thủ";
const name = "Huyết chi tường vi";
const nQuality = "Võ học giang hồ";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.999 Giây", "cunt": 2, "string": "0.333 giây, trạng thái0.666 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_xzqw.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Điệp huyết khinh la vỡ, tường vi mấy độ hoa, đao bắn huyết khí, gây ra {@0:伤害包} lên kẻ địch xung quanh; Kết thúc<br>Chiêu thức có thể<span style="color:#f9fc00">kéo tất cả kẻ địch bị ảnh hưởng</span>bản thân rồi<span style="color:#f9fc00">Kích phi</span> .<br>（Cấp độKhí huyết bản thân càng thấp, sát thương chiêu thức càng cao)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["1306", "S.Thương ngoại công", "204", "1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Điệp huyết khinh la vỡ, tường vi mấy độ hoa, đao bắn huyết khí, gây ra {@0:伤害包} lên kẻ địch xung quanh; Kết thúc<br>Chiêu thức có thể<span style="color:#f9fc00">kéo tất cả kẻ địch bị ảnh hưởng</span>bản thân rồi<span style="color:#f9fc00">Kích phi</span> .<br>（Cấp độKhí huyết bản thân càng thấp, sát thương chiêu thức càng cao)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["1306", "S.Thương ngoại công", "277", "1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Điệp huyết khinh la vỡ, tường vi mấy độ hoa, đao bắn huyết khí, gây ra {@0:伤害包} lên kẻ địch xung quanh; Kết thúc<br>Chiêu thức có thể<span style="color:#f9fc00">kéo tất cả kẻ địch bị ảnh hưởng</span>bản thân rồi<span style="color:#f9fc00">Kích phi</span> .<br>（Cấp độKhí huyết bản thân càng thấp, sát thương chiêu thức càng cao)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["1306", "S.Thương ngoại công", "360", "1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_xzqw = {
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
  CS_single_xzqw as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
