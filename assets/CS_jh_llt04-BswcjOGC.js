const skillname = "Linh Lung Đầu";
const name = "Quý nhân";
const nQuality = "Tuyệt đỉnh công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.5 Giây", "cunt": 1, "string": "0.5 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_llt04.png";
const power = "★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": "Đầu Tử Tuần Du Quả Thủ Niêm, gieo điểm ngẫu nhiên, mỗi 5 giây tự động nhận một điểm số (kéo dài 5 giây), trạng thái kéo dài 30 giây.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "13" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Ám Khí" }], "CoolDownTime": 20, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_llt04 = {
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
  CS_jh_llt04 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
