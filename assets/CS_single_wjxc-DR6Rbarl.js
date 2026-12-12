const skillname = "Đông Hải Tán Thủ";
const name = "Vô cực tiên trà";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "2.633 giây", "cunt": 1, "string": "2.633 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_wjxc.png";
const power = "★★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": "Phẩm trà tại tâm, thi triển chiêu thức thành công có thể hồi phục 20% nội lực tối đa của bản thân.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "23" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": "Phẩm trà tại tâm, thi triển chiêu thức thành công có thể hồi phục 25% nội lực tối đa của bản thân.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "33" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": "Phẩm trà tại tâm, thi triển chiêu thức thành công có thể hồi phục 30% nội lực tối đa của bản thân.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "DamageCalculate": "" }];
const CS_single_wjxc = {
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
  CS_single_wjxc as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
