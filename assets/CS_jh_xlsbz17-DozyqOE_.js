const skillname = "Hàng long chưởng pháp(Tuyệt Thế)";
const name = "Đê dương xúc phiên";
const nQuality = "";
const wuxing = "";
const skilltype = "thực chiêu";
const lock = {};
const Photo = "icon/skill/zhaoshi093.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": "Gây ra {@0:伤害包} cho mục tiêu, tập trung toàn bộ lực lượng vào một điểm, nếu mục tiêu đỡ đòn thì tăng tốc tiêu hao độ bền đỡ đòn của chúng.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "7" }, { "name": "Tiêu hao Khinh công", "value": "10" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải mục tiêu đang tồn tại trạng thái Khí Kình" }], "CoolDownTime": 6, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "23", "1", "2", ""], "n": "0.3", "arr": ["MeleePower"] } }];
const CS_jh_xlsbz17 = {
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
  CS_jh_xlsbz17 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
