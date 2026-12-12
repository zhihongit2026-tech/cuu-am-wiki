const skillname = "Cửu Ca Thần Giáng";
const name = "Quốc Thương Quán Nhật·Thần Giáng";
const nQuality = "";
const wuxing = "";
const skilltype = "thực chiêu";
const lock = 0;
const Photo = "icon/skill/cs_jh_jgsj01.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": 'Xương chiến ăn mòn Huyền Nhật, binh hồn tôi luyện Sở Phong. Đâm mục tiêu, gây sát thương, nếu mục tiêu chưa đỡ đòn, thì trong 5 giây khi mục tiêu ra chiêu sẽ bị<span style="color:#f9fc00">phong chiêu</span>1 giây và<span style="color:#f9fc00">ngã</span>', "consume": [{ "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": null, "HeightDiff": "15", "HitCount": "1", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "336", "1", "1", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_jgsj01_npc = {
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
  CS_jh_jgsj01_npc as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
