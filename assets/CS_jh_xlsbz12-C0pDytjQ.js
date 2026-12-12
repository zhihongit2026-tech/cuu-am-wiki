const skillname = "Hàng long chưởng pháp(Tuyệt Thế)";
const name = "Thời thừa lục long";
const nQuality = "";
const wuxing = "";
const skilltype = "thực chiêu";
const lock = {};
const Photo = "icon/skill/spy_toudao_down.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Gây ra {@0:伤害包} cho mục tiêu, chiêu thức này sẽ gây thêm sát thương dựa trên “Giáng Long Kình Lực".', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "7" }, { "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải mục tiêu đang tồn tại trạng thái Khí Kình" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["241", "", "30", "1", "2", ""], "n": "0.25", "arr": ["MeleePower"] } }];
const CS_jh_xlsbz12 = {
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
  CS_jh_xlsbz12 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
