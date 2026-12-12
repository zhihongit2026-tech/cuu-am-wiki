const skillname = "Cổ Mộ Phái Tán Thủ";
const name = "Hàn nguyệt ngân châm";
const nQuality = "Võ học giang hồ";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.533 giây", "cunt": 1, "string": "0.533 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_bpyz.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Hỏi thế gian, tình là chi vật, khiến người sống chết có nhau, phi châm gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>chiêu thức trúng đích mục tiêu chưa chống đỡ , trạng thái khiến cho<span style="color:#f9fc00">Định thân</span>2 giây 、<span style="color:#f9fc00">trúng độc</span>(sát thương phải chịu khi bị tấn công tăng 10%) 10 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.36 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "204", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Hỏi thế gian, tình là chi vật, khiến người sống chết có nhau, phi châm gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>chiêu thức trúng đích mục tiêu chưa chống đỡ , trạng thái khiến cho<span style="color:#f9fc00">Định thân</span>3 giây,<span style="color:#f9fc00">trúng độc</span>(sát thương phải chịu khi bị tấn công tăng 12%) 10 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.36 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "277", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Hỏi thế gian, tình là chi vật, khiến người sống chết có nhau, phi châm gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>chiêu thức trúng đích mục tiêu chưa chống đỡ , trạng thái khiến cho<span style="color:#f9fc00">Định thân</span>4 giây,<span style="color:#f9fc00">trúng độc</span>(sát thương phải chịu khi bị tấn công tăng 15%) 10 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.36 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "360", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_bpyz = {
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
  CS_single_bpyz as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
