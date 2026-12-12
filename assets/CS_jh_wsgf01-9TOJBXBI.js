const skillname = "Võ Thánh Côn Pháp";
const name = "Đào viên tam kết nghĩa";
const nQuality = "Tuyệt kỹ giang hồ";
const wuxing = "Thái Cực";
const skilltype = "giá chiêu";
const lock = 0;
const skill_hit = { "sum": "1.466 Giây", "cunt": 1, "string": "1.466 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_wsgf01.png";
const power = "★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Đào Viên Kim Lan Thệ, Đệ Huynh Sơn Hải Minh, khi đỡ đòn thành công,<br>có xác suất nhất định kích hoạt trạng thái <span style="color:#FFAE00">“Kết Nghĩa”</span>: Hồi phục khí huyết và nội lực cho bản thân và đồng đội (3% sinh mạng và nội lực tối đa).', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "8" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_wsgf01 = {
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
  CS_jh_wsgf01 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
