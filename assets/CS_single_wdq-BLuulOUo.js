const skillname = "Đông Hải Tán Thủ";
const name = "Vô đao thủ";
const nQuality = "Võ học giang hồ";
const wuxing = "Nhu";
const skilltype = "Khí chiêu";
const lock = 0;
const Photo = "icon/skill/cs_single_wdq.png";
const power = "★★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": "Vô Hiệp Khả Kích, sau khi sử dụng chiêu thức liên tục hấp thụ sát thương nhất định, bị tấn công 1 lần hoặc lượng sát thương hấp thụ đạt 30% khí huyết tối đa thì xóa trạng thái, hiệu ứng duy trì 10 giây.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "23" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": "Vô Hiệp Khả Kích, sau khi sử dụng chiêu thức liên tục hấp thụ sát thương nhất định, bị tấn công 2 lần hoặc lượng sát thương hấp thụ đạt 60% khí huyết tối đa thì xóa trạng thái, hiệu ứng duy trì 10 giây.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "33" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": "Vô Hiệp Khả Kích, sau khi sử dụng chiêu thức liên tục hấp thụ sát thương nhất định, bị tấn công 3 lần hoặc lượng sát thương hấp thụ đạt 90% khí huyết tối đa thì xóa trạng thái, hiệu ứng duy trì 10 giây.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "DamageCalculate": "" }];
const CS_single_wdq = {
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
  CS_single_wdq as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
