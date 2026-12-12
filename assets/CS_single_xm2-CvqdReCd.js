const skillname = "Tán thủ Tinh Miểu Các";
const name = "Toái hương trận";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "1.099 Giây", "cunt": 2, "string": "0.366 Giây, trạng thái0.733 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_xm2.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Xung thiên hương trận thấu Trường An, khắp thành áo giáp vàng. Dẫn kiếm khởi Hương Trận Vỡ, ngay khi trận nổi lên<span style="color:#f9fc00">Kích đảo</span>kẻ địch chưa đỡ đòn xung quanh và gây ra {@0:伤害包}, lát sau trận tan hoa bay,<span style="color:#f9fc00">hất mạnh</span>kẻ địch bị ngã vẫn còn trong phạm vi Hương Trận Vỡ lên cao', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "1.thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Mình Chính Diện Hình Quạt Khu Vực 120 Độ Bán Kính 5 mét" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "224", "1.1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Xung thiên hương trận thấu Trường An, khắp thành áo giáp vàng. Dẫn kiếm khởi Hương Trận Vỡ, ngay khi trận nổi lên<span style="color:#f9fc00">Kích đảo</span>kẻ địch chưa đỡ đòn xung quanh và gây ra {@0:伤害包}, lát sau trận tan hoa bay,<span style="color:#f9fc00">hất mạnh</span>kẻ địch bị ngã vẫn còn trong phạm vi Hương Trận Vỡ lên cao', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "1.thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Mình Chính Diện Hình Quạt Khu Vực 120 Độ Bán Kính 5 mét" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "305", "1.1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Xung thiên hương trận thấu Trường An, khắp thành áo giáp vàng. Dẫn kiếm khởi Hương Trận Vỡ, ngay khi trận nổi lên<span style="color:#f9fc00">Kích đảo</span>kẻ địch chưa đỡ đòn xung quanh và gây ra {@0:伤害包}, lát sau trận tan hoa bay,<span style="color:#f9fc00">hất mạnh</span>kẻ địch bị ngã vẫn còn trong phạm vi Hương Trận Vỡ lên cao', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "1.thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Mình Chính Diện Hình Quạt Khu Vực 120 Độ Bán Kính 5 mét" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "395", "1.1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_xm2 = {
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
  CS_single_xm2 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
