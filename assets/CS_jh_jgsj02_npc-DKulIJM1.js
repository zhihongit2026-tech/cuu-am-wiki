const skillname = "Cửu Ca Thần Giáng";
const name = "Sơn Quỷ Thái Hành·Thần Giáng";
const nQuality = "";
const wuxing = "";
const skilltype = "thực chiêu";
const lock = 0;
const Photo = "icon/skill/cs_jh_jgsj02.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": 'Dây leo quấn Thạch Phách, khe sâu than khóc Hành Phương. Tấn công tất cả mục tiêu trong phạm vi 5 mét xung quanh mục tiêu và<span style="color:#f9fc00">Kích vựng</span>tất cả mục tiêu chưa đỡ đòn có khí huyết trên 50%', "consume": [{ "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 6 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 6 mét phạm vi" }], "CoolDownTime": null, "HeightDiff": "8", "HitCount": "10", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "336", "1", "1", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_jgsj02_npc = {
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
  CS_jh_jgsj02_npc as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
