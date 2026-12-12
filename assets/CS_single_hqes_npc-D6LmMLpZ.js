const skillname = "Hoàng Tuyền tán thủ";
const name = "Hoàng tuyền ác thủy";
const nQuality = "";
const wuxing = "";
const skilltype = "thực chiêu";
const lock = 0;
const Photo = "icon/skill/cs_single_hqes.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": 'Đánh trúng kẻ địch đang dính dấu “Ác Thủy", sẽ khiến mục tiêu rơi vào trạng thái hôn mê lâu (hiệu ứng tăng theo cấp độ chiêu thức 3/5/10)', "consume": [{ "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }], "CoolDownTime": 300, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "409", "1", "1", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_hqes_npc = {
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
  CS_single_hqes_npc as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
