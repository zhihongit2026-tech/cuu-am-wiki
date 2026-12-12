const skillname = "Đạt Ma Phái Tán Thủ";
const name = "Vô cực đại bi chú";
const nQuality = "Võ học giang hồ";
const wuxing = "Dương";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "thêm 1 giây", "cunt": 1, "string": "thêm 1 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/dm_dbz.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Vô cực vô ngã đều có pháp, đại từ đại bi mới thành Phật. Gây ra {@0:伤害包} lên tất cả mục tiêu trong phạm vi 5 mét xung quanh, và<span style="color:#f9fc00">Kích phi</span>mục tiêu chưa đỡ đòn. Nếu đánh trúng bất kỳ mục tiêu nào, có khả năng nhất định thêm<span style="color:#FF3030">Đại từ đại bi</span>cho bản thân: Cứ mỗi 2 giây<span style="color:#f9fc00">Hồi phục</span>1% khí huyết cho đồng đội trong phạm vi 5 mét xung quanh. Duy trì 10 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "200", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Vô cực vô ngã đều có pháp, đại từ đại bi mới thành Phật. Gây ra {@0:伤害包} lên tất cả mục tiêu trong phạm vi 5 mét xung quanh, và<span style="color:#f9fc00">Kích phi</span>mục tiêu chưa đỡ đòn. Nếu đánh trúng bất kỳ mục tiêu nào, có xác suất cao thêm<span style="color:#FF3030">Đại từ đại bi</span>cho bản thân: Cứ mỗi 2 giây<span style="color:#f9fc00">Hồi phục</span>1% khí huyết cho đồng đội trong phạm vi 5 mét xung quanh. Duy trì 10 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "65" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "257", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Vô cực vô ngã đều có pháp, đại từ đại bi mới thành Phật. Gây ra {@0:伤害包} lên tất cả mục tiêu trong phạm vi 5 mét xung quanh, và<span style="color:#f9fc00">Kích phi</span>mục tiêu chưa đỡ đòn. Nếu đánh trúng bất kỳ mục tiêu nào, thêm<span style="color:#FF3030">Đại từ đại bi</span>cho bản thân: Cứ mỗi 2 giây<span style="color:#f9fc00">Hồi phục</span>1% khí huyết cho đồng đội trong phạm vi 5 mét xung quanh. Duy trì 10 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.6 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "340", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_wjdbz = {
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
  CS_single_wjdbz as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
