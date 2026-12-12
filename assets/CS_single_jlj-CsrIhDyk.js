const skillname = "Thần Thủy Cung Tán Thủ";
const name = "Tịnh linh quyết";
const nQuality = "Võ học giang hồ";
const wuxing = "Nhu";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "0.966 Giây", "cunt": 1, "string": "0.966 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/skill_ssg_effect_5.png";
const power = "★★☆";
const data = [{ "now": 0, "sum": 0, "desc": "Thiên tồn thiện niệm, giáng lâm hóa độc, Tịnh Linh xuất, vạn cổ tan. Vòng quanh người ra chưởng, Linh Quyết đánh ra, dùng lên phe bạn trong phạm vi 15 mét hoặc lên bản thân, có thể trừ cổ độc của Ngũ Tiên Giáo. (Chỉ có thể dùng lên người chơi)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "23" }, { "name": "Thời gian ra chiêu", "value": "1.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "1", "DamageCalculate": "" }];
const CS_single_jlj = {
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
  CS_single_jlj as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
