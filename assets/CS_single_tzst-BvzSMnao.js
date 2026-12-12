const skillname = "Đào Hoa Đảo Tán Thủ";
const name = "Kinh đào chỉ";
const nQuality = "Tuyệt kỹ giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.5 Giây", "cunt": 1, "string": "0.5 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_tzst.png";
const power = "★★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": "Vận kình ngón giữa, ngưng tụ mà phát ra, chỉ lực thông thần, tinh diệu vô song, gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Đồng thời đánh tan nộ khí của mục tiêu, và hất bay mục tiêu.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1800, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Nhu", "232", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": "Vận kình ngón giữa, ngưng tụ mà phát ra, chỉ lực thông thần, tinh diệu vô song, gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Đồng thời đánh tan nộ khí của mục tiêu, và hất bay mục tiêu.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1800, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Nhu", "315", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": "Vận kình ngón giữa, ngưng tụ mà phát ra, chỉ lực thông thần, tinh diệu vô song, gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Đồng thời đánh tan nộ khí của mục tiêu, và hất bay mục tiêu.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1800, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Nhu", "409", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_tzst = {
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
  CS_single_tzst as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
