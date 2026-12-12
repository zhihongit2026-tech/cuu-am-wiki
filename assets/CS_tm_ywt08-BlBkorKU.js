const skillname = "Diêm Vương Thiếp";
const name = "Phán quan phiên bạc";
const nQuality = "Nhập môn công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.2 giây", "cunt": 1, "string": "0.2 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_tm_ywt08.png";
const power = "★☆";
const data = [{ "now": "139150", "sum": 0, "desc": 'Sổ sinh tử lật nhanh, sinh tử do mệnh, lập tức kích nổ <span style="color:#FFAE00">Bẫy Thuốc Nổ</span> được bố trí bởi 【Dã Quỷ Kinh Hồn】.', "consume": [{ "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Ám Khí" }], "CoolDownTime": 2, "HitCount": "1", "DamageCalculate": "" }];
const CS_tm_ywt08 = {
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
  CS_tm_ywt08 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
