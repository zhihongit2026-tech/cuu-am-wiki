const skillname = "Đông Hải Tán Thủ";
const name = "Thái công điếu";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "2.09thêm 1 giây", "cunt": 2, "string": "1.385 Giây, trạng thái0.706 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_tgd.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": "Thả câu nhiều năm, đối với việc sử dụng cần câu đã đạt đến trình độ xuất thần nhập hóa, thi triển chiêu thức thành công có thể móc kẻ địch từ xa về phía bản thân, và gây ra {@0:伤害包}.<br>（Cấp độCần mang theo cần câu sinh hoạt hoặc cần câu Vô Cực Đảo trong túi)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bên Trong Vòng Bán Kính 5 mét Vòng Ngoài Bán Kính 10 mét • Hình Khuyên" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Vô Cực Đảo, trạng thái Trong HàNh Trang Có Cần Câu" }], "CoolDownTime": 600, "HeightDiff": "20", "DamageCalculate": { "argv": ["494", "S.Thương ngoại công", "428", "2.1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": "Thả câu nhiều năm, đối với việc sử dụng cần câu đã đạt đến trình độ xuất thần nhập hóa, thi triển chiêu thức thành công có thể móc kẻ địch từ xa về phía bản thân, và gây ra {@0:伤害包}.<br>（Cấp độCần mang theo cần câu sinh hoạt hoặc cần câu Vô Cực Đảo trong túi)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bên Trong Vòng Bán Kính 5 mét Vòng Ngoài Bán Kính 15 mét" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Vô Cực Đảo, trạng thái Trong HàNh Trang Có Cần Câu" }], "CoolDownTime": 600, "HeightDiff": "20", "DamageCalculate": { "argv": ["494", "S.Thương ngoại công", "582", "2.1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": "Thả câu nhiều năm, đối với việc sử dụng cần câu đã đạt đến trình độ xuất thần nhập hóa, thi triển chiêu thức thành công có thể móc kẻ địch từ xa về phía bản thân, và gây ra {@0:伤害包}.<br>（Cấp độCần mang theo cần câu sinh hoạt hoặc cần câu Vô Cực Đảo trong túi)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bên Trong Vòng Bán Kính 5 mét Vòng Ngoài Bán Kính 20 mét • Hình Khuyên Khu Vực" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Vô Cực Đảo, trạng thái Trong HàNh Trang Có Cần Câu" }], "CoolDownTime": 600, "HeightDiff": "20", "DamageCalculate": { "argv": ["494", "S.Thương ngoại công", "755", "2.1", "2", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_tgd = {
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
  CS_single_tgd as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
