const skillname = "Đông Hải Tán Thủ";
const name = "Tiêu sắt minh tuyền";
const nQuality = "";
const wuxing = "";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "1.133 giây", "cunt": 1, "string": "1.133 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_xsmq.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": "Tâm tĩnh khí hòa, suối reo tiếng sáo. Xóa hầu hết các hiệu ứng giảm ích của phe bạn trong phạm vi 10 mét xung quanh, và liên tục hồi phục nội lực.", "consume": [{ "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }], "CoolDownTime": null, "HeightDiff": "10", "HitCount": "10", "DamageCalculate": "" }];
const CS_single_xsmq = {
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
  CS_single_xsmq as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
