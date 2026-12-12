const skillname = "Đả Cẩu Bổng Pháp(Cổ Phổ)";
const name = "Hồi cung xạ khuyển (Cổ Phổ)";
const nQuality = "Cổ phổ";
const wuxing = "Thái Cực";
const skilltype = "giá chiêu";
const lock = 0;
const skill_hit = { "sum": "0.6 Giây", "cunt": 1, "string": "0.6 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_gbgp_dgbf06.png";
const power = "★★★★★★☆";
const data = [{ "now": "156550", "sum": 0, "desc": 'Thế phòng thủ, khi đỡ đòn thành công sẽ phản kích quấn lấy, thêm trạng thái <span style="color:#FFAE00">“Khiêu Khích”</span> cho kẻ tấn công<br>Đồng thời có tỷ lệ khiến kẻ tấn công bị <span style="color:#FFAE00">“Tước Vũ Khí”</span>: 4 giây không thể dùng vũ khí tấn công.<br>（Số tầng “Khiêu Khích” trên địch càng nhiều, tỷ lệ bị Tước Vũ Khí càng lớn）', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "10" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoản Côn" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }, { "now": "240850", "sum": 156550, "desc": 'Thế phòng thủ, khi đỡ đòn thành công sẽ phản kích quấn lấy, thêm trạng thái <span style="color:#FFAE00">“Khiêu Khích”</span> cho kẻ tấn công<br>Đồng thời có tỷ lệ khiến kẻ tấn công bị <span style="color:#FFAE00">“Tước Vũ Khí”</span>: 5 giây không thể dùng vũ khí tấn công.<br>（Số tầng “Khiêu Khích” trên địch càng nhiều, tỷ lệ bị Tước Vũ Khí càng lớn）', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "13" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoản Côn" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 397400, "desc": 'Thế phòng thủ, khi đỡ đòn thành công sẽ phản kích quấn lấy, thêm trạng thái <span style="color:#FFAE00">“Khiêu Khích”</span> cho kẻ tấn công<br>Đồng thời có tỷ lệ khiến kẻ tấn công bị <span style="color:#FFAE0E">“Tước Vũ Khí”</span>: 6 giây không thể dùng vũ khí tấn công.<br>（Số tầng “Khiêu Khích” trên địch càng nhiều, tỷ lệ bị Tước Vũ Khí càng lớn）', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "16" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoản Côn" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }];
const CS_gb_dgbf06 = {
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
  CS_gb_dgbf06 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
