const skillname = "Thái Cực Quyền(Cổ Phổ)";
const name = "Lãm tước vĩ （cổ phổ)";
const nQuality = "Cổ phổ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.5 Giây", "cunt": 1, "string": "0.5 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_wdgp_tjq07.png";
const power = "★★★★★★★☆";
const data = [{ "now": "156550", "sum": 0, "desc": 'Thức du di, lấy thoái làm tiến, thêm vào cho bản thân <span style="color:#FFAE00">“Hóa Kình”</span>: Hấp thụ một phần sát thương, đồng thời hồi phục nội lực và khí huyết của bản thân.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "10" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 40, "HitCount": "1", "DamageCalculate": "" }, { "now": "240850", "sum": 156550, "desc": 'Thức du di, lấy thoái làm tiến, thêm vào cho bản thân <span style="color:#FFAE00">“Hóa Kình”</span>: Hấp thụ một phần sát thương, đồng thời hồi phục nội lực và khí huyết của bản thân.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "13" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 35, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 397400, "desc": 'Thức du di, lấy thoái làm tiến, thêm vào cho bản thân <span style="color:#FFAE00">“Hóa Kình”</span>: Hấp thụ một phần sát thương, đồng thời hồi phục nội lực và khí huyết của bản thân.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "16" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 30, "HitCount": "1", "DamageCalculate": "" }];
const CS_wd_tjq07 = {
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
  CS_wd_tjq07 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
