const skillname = "Đạt Ma Phái Tán Thủ";
const name = "Minh vương niết bàn chú";
const nQuality = "Võ học giang hồ";
const wuxing = "Dương";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "1.466 Giây", "cunt": 1, "string": "1.466 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/dm_npz.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Chúng sinh Niết Bàn không phải ý ta, ta vì Minh Vương độ chúng sinh. Thêm<span style="color:#FF3030">Minh Vương Niết Bàn</span>cho mục tiêu: Trong 1 phút, có thể chống đỡ một lần<span style="color:#f9fc00">tấn công chí mạng</span>, và hồi phục 10% khí huyết. Sau khi<span style="color:#f9fc00">hồi sinh</span>, sẽ có 10 phút hồi chiêu.<br>（Cấp độ<span style="color:#FF3030">Chỉ có hiệu lực với bản thân hoặc phe bạn</span>)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "【 Đạt Ma 】mục tiêu Không mục tiêu đang tồn tại trạng tháibuf_dm_mwnpz_01_cd Hồi Khí Trạng thái" }], "CoolDownTime": 1200, "HeightDiff": "10", "HitCount": "1", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Chúng sinh Niết Bàn không phải ý ta, ta vì Minh Vương độ chúng sinh. Thêm<span style="color:#FF3030">Minh Vương Niết Bàn</span>cho mục tiêu: Trong 1 phút, có thể chống đỡ một lần<span style="color:#f9fc00">tấn công chí mạng</span>, và hồi phục 15% khí huyết. Sau khi<span style="color:#f9fc00">hồi sinh</span>, sẽ có 10 phút hồi chiêu.<br>（Cấp độ<span style="color:#FF3030">Chỉ có hiệu lực với bản thân hoặc phe bạn</span>)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "65" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "【 Đạt Ma 】mục tiêu Không mục tiêu đang tồn tại trạng tháibuf_dm_mwnpz_01_cd Hồi Khí Trạng thái" }], "CoolDownTime": 1200, "HeightDiff": "10", "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Chúng sinh Niết Bàn không phải ý ta, ta vì Minh Vương độ chúng sinh. Thêm<span style="color:#FF3030">Minh Vương Niết Bàn</span>cho mục tiêu: Trong 1 phút, có thể chống đỡ một lần<span style="color:#f9fc00">tấn công chí mạng</span>, và hồi phục 20% khí huyết. Sau khi<span style="color:#f9fc00">hồi sinh</span>, sẽ có 10 phút hồi chiêu.<br>（Cấp độ<span style="color:#FF3030">Chỉ có hiệu lực với bản thân hoặc phe bạn</span>)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "【 Đạt Ma 】mục tiêu Không mục tiêu đang tồn tại trạng tháibuf_dm_mwnpz_01_cd Hồi Khí Trạng thái" }], "CoolDownTime": 1200, "HeightDiff": "10", "HitCount": "1", "DamageCalculate": "" }];
const CS_single_mwnpz = {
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
  CS_single_mwnpz as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
