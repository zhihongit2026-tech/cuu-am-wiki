const skillname = "Võ Thánh Côn Pháp";
const name = "Quan công hiển thánh";
const nQuality = "Tuyệt đỉnh công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "1.333 giây", "cunt": 1, "string": "1.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_wsgf08.png";
const power = "★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Xích diện bỉnh xích tâm, kỵ Xích Thố truy phong, Thanh đăng quan thanh sử, trượng Thanh Long Yển Nguyệt, bản thân nhận được <span style="color:#FF3030">Quan Công Hiển Thánh</span>: Nhận trạng thái <span style="color:#FF3030">Hồng Bá Thể</span>, xóa bỏ và miễn dịch với phần lớn các trạng thái tiêu cực, giảm 40% sát thương nhận vào, trạng thái kéo dài 8 giây.', "consume": [{ "name": "Tiêu hao Nộ Khí", "value": "50" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 20, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_wsgf08 = {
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
  CS_jh_wsgf08 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
