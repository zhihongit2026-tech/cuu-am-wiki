const skillname = "Vô Căn Môn Tán Thủ";
const name = "Hóa cốt";
const nQuality = "Tuyệt kỹ giang hồ";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.566 Giây", "cunt": 1, "string": "0.566 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_hg.png";
const power = "★★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Thư gân mềm xương, đập xương hút tủy, mềm dẻo như bông, chỗ nào cũng đứt, gây ra {@0:伤害包} lên mục tiêu, và xóa trạng thái<span style="color:#f9fc00">Hoàng Bá Thể</span>.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Hoạn Quan" }], "CoolDownTime": 1800, "HeightDiff": "8", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Âm", "232", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Thư gân mềm xương, đập xương hút tủy, mềm dẻo như bông, chỗ nào cũng đứt, gây ra {@0:伤害包} lên mục tiêu, và xóa trạng thái<span style="color:#f9fc00">Hoàng Bá Thể</span>.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Hoạn Quan" }], "CoolDownTime": 1800, "HeightDiff": "8", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Âm", "315", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Thư gân mềm xương, đập xương hút tủy, mềm dẻo như bông, chỗ nào cũng đứt, gây ra {@0:伤害包} lên mục tiêu, và xóa trạng thái<span style="color:#f9fc00">Hoàng Bá Thể</span>.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Hoạn Quan" }], "CoolDownTime": 1800, "HeightDiff": "8", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Âm", "409", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_hg = {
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
  CS_single_hg as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
