const skillname = "Hàng long chưởng pháp(Tuyệt Thế)";
const name = "Cầm long phược hổ";
const nQuality = "";
const wuxing = "";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "3467", "LockTargetTime": "3467", "LockSrcDist": "3.7", "LockTargetDist": "4", "SrcDodgeTime": "1200", "TargetDodgeTime": "1200", "SrcDodgeDist": "0", "TargetDodgeDist": "0.9" };
const Photo = "icon/skill/qg_em_005.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": "Desc_CS_jh_xlsbz05_1_1", "consume": [{ "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": null, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["489", "S.Thương ngoại công", "103", "3.5", "7", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_xlsbz05_1 = {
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
  CS_jh_xlsbz05_1 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
