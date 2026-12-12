const skillname = "Đạt Ma Phái Tán Thủ";
const name = "Phục ma kim cương chú";
const nQuality = "Võ học giang hồ";
const wuxing = "Dương";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "0.666 Giây", "cunt": 1, "string": "0.666 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/dm_jgz.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Kim Cương chấn nộ, vạn pháp phục ma. Thêm<span style="color:#FF3030">Phục Ma Kim Cương</span>cho đồng đội: Nếu mục tiêu luôn ở trong phạm vi 10 mét xung quanh bản thân, thì bản thân và mục tiêu<span style="color:#f9fc00">miễn nhiễm 10% sát thương</span>, duy trì 10 giây.<br>Mục tiêu trong 10 phút không thể chịu hiệu ứng miễn nhiễm lần nữa.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 8 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "【 Đạt Ma 】mục tiêu Không mục tiêu đang tồn tại trạng tháibuf_dm_fmjgz_01_cd Hồi Khí Trạng thái" }], "CoolDownTime": 600, "HeightDiff": "8", "HitCount": "1", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Kim Cương chấn nộ, vạn pháp phục ma. Thêm<span style="color:#FF3030">Phục Ma Kim Cương</span>cho đồng đội: Nếu mục tiêu luôn ở trong phạm vi 10 mét xung quanh bản thân, thì bản thân và mục tiêu<span style="color:#f9fc00">miễn nhiễm 10% sát thương</span>, duy trì 15 giây.<br>Mục tiêu trong 10 phút không thể chịu hiệu ứng miễn nhiễm lần nữa.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "65" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 8 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "【 Đạt Ma 】mục tiêu Không mục tiêu đang tồn tại trạng tháibuf_dm_fmjgz_01_cd Hồi Khí Trạng thái" }], "CoolDownTime": 600, "HeightDiff": "8", "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Kim Cương chấn nộ, vạn pháp phục ma. Thêm<span style="color:#FF3030">Phục Ma Kim Cương</span>cho đồng đội: Nếu mục tiêu luôn ở trong phạm vi 10 mét xung quanh bản thân, thì bản thân và mục tiêu<span style="color:#f9fc00">miễn nhiễm 10% sát thương</span>, duy trì 20 giây.<br>Mục tiêu trong 10 phút không thể chịu hiệu ứng miễn nhiễm lần nữa.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 8 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "【 Đạt Ma 】mục tiêu Không mục tiêu đang tồn tại trạng tháibuf_dm_fmjgz_01_cd Hồi Khí Trạng thái" }], "CoolDownTime": 600, "HeightDiff": "8", "HitCount": "1", "DamageCalculate": "" }];
const CS_single_fmjgz = {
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
  CS_single_fmjgz as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
