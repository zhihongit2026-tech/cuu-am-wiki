const skillname = "Cổ Mộ Phái Tán Thủ";
const name = "Ngọc Phong Châm";
const nQuality = "Võ học giang hồ";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.8 Giây", "cunt": 1, "string": "0.8 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_yfz.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Tay như mầm non mềm, thần quang lìa hợp, kim như mỡ đông, bay mà không vút, châm đâm mục tiêu gây ra {@0:伤害包}lên mục tiêu；<br>chiêu thức trúng đích mục tiêu chưa chống đỡ , trạng thái khiến cho<span style="color:#f9fc00">Huyễn vựng</span>2 giây 、<span style="color:#f9fc00">Hư nhược</span>(tất cả Tí Lực, Thân Pháp, Nội Tức, Cương Khí, Thể Phách đều giảm 20%) 10 giây.<br>（Cấp độ<span style="color:#f9fc00">Hư nhược</span>chỉ có hiệu lực với người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "204", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Tay như mầm non mềm, thần quang lìa hợp, kim như mỡ đông, bay mà không vút, châm đâm mục tiêu gây ra {@0:伤害包}lên mục tiêu；<br>chiêu thức trúng đích mục tiêu chưa chống đỡ , trạng thái khiến cho<span style="color:#f9fc00">Huyễn vựng</span>2 giây 、<span style="color:#f9fc00">Hư nhược</span>(tất cả Tí Lực, Thân Pháp, Nội Tức, Cương Khí, Thể Phách đều giảm 25%) 10 giây.<br>（Cấp độ<span style="color:#f9fc00">Hư nhược</span>chỉ có hiệu lực với người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "277", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Tay như mầm non mềm, thần quang lìa hợp, kim như mỡ đông, bay mà không vút, châm đâm mục tiêu gây ra {@0:伤害包}lên mục tiêu；<br>chiêu thức trúng đích mục tiêu chưa chống đỡ , trạng thái khiến cho<span style="color:#f9fc00">Huyễn vựng</span>2 giây 、<span style="color:#f9fc00">Hư nhược</span>(tất cả Tí Lực, Thân Pháp, Nội Tức, Cương Khí, Thể Phách đều giảm 30%) 10 giây.<br>（Cấp độ<span style="color:#f9fc00">Hư nhược</span>chỉ có hiệu lực với người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "360", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_yfz = {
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
  CS_single_yfz as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
