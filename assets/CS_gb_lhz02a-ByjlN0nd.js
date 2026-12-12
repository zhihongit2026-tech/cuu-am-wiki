const skillname = "Liên Hoa Chưởng";
const name = "Bộ bộ liên hoa";
const nQuality = "";
const wuxing = "";
const skilltype = "thực chiêu";
const lock = 0;
const Photo = "icon/skill/wx_gb0401.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": "Nhanh chóng tung vài chưởng về phía đối phương gây {@0:伤害包} lên mục tiêu, nếu lúc này vận chuyển Liên Hoa Chân Khí, kình lực của Liên Hoa chưởng sẽ ảnh hưởng đến mục tiêu xung quanh đối phương", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "16" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 6, "HeightDiff": "5", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "92", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }];
const CS_gb_lhz02a = {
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
  CS_gb_lhz02a as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
