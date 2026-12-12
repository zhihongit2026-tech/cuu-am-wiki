const skillname = "Đông Hải Tán Thủ";
const name = "Vô song điệp ảnh";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "0.633 giây", "cunt": 1, "string": "0.633 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_wsdy.png";
const power = "★★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Tuệ nhãn như đuốc, không chỗ ẩn trốn, sau khi thi triển chiêu thức thành công bản thân sẽ đi vào cảnh giới<span style="color:#FFAE00">“Vô Song Điệp Ảnh"</span>, trong thời gian này có thể khiến trạng thái<span style="color:#f9fc00">“Ẩn Độn"</span>•<span style="color:#FFAE00">【Nhẫn Pháp Ẩn Độn Thuật】</span>của kẻ địch trong phạm vi 10 mét xung quanh mất hiệu lực, hiệu ứng duy trì 6 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "23" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Tuệ nhãn như đuốc, không chỗ ẩn trốn, sau khi thi triển chiêu thức thành công bản thân sẽ đi vào cảnh giới<span style="color:#FFAE00">“Vô Song Điệp Ảnh"</span>, trong thời gian này có thể khiến trạng thái<span style="color:#f9fc00">“Ẩn Độn"</span>•<span style="color:#FFAE00">【Nhẫn Pháp Ẩn Độn Thuật】</span>của kẻ địch trong phạm vi 10 mét xung quanh mất hiệu lực, hiệu ứng duy trì 8 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "33" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Tuệ nhãn như đuốc, không chỗ ẩn trốn, sau khi thi triển chiêu thức thành công bản thân sẽ đi vào cảnh giới<span style="color:#FFAE00">“Vô Song Điệp Ảnh"</span>, trong thời gian này có thể khiến trạng thái<span style="color:#f9fc00">“Ẩn Độn"</span>•<span style="color:#FFAE00">【Nhẫn Pháp Ẩn Độn Thuật】</span>của kẻ địch trong phạm vi 10 mét xung quanh mất hiệu lực, hiệu ứng duy trì 10 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "DamageCalculate": "" }];
const CS_single_wsdy = {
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
  CS_single_wsdy as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
