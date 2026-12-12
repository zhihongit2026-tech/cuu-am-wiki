const skillname = "Di Hoa Cung Tán Thủ";
const name = "Phất trần thanh đàm";
const nQuality = "Tuyệt kỹ giang hồ";
const wuxing = "Nhu";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "0.4 Giây", "cunt": 1, "string": "0.4 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_fcqt.png";
const power = "★★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": "Đạm bạc yên tĩnh, yên tĩnh đạt xa, tâm không vướng bận, vô dục thanh tâm, chân khí lưu chuyển cực nhanh, có thể xóa hầu hết các trạng thái bất lợi của bản thân, và chấn thương kẻ địch xung quanh.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1800, "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": "Đạm bạc yên tĩnh, yên tĩnh đạt xa, tâm không vướng bận, vô dục thanh tâm, chân khí lưu chuyển cực nhanh, có thể xóa hầu hết các trạng thái bất lợi của bản thân, và chấn thương kẻ địch xung quanh.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1800, "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": "Đạm bạc yên tĩnh, yên tĩnh đạt xa, tâm không vướng bận, vô dục thanh tâm, chân khí lưu chuyển cực nhanh, có thể xóa hầu hết các trạng thái bất lợi của bản thân, và chấn thương kẻ địch xung quanh.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1800, "DamageCalculate": "" }];
const CS_single_fcqt = {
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
  CS_single_fcqt as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
