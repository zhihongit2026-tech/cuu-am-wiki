const skillname = "Tán thủ Ngũ Tiên Giáo";
const name = "Vạn tiên đỉnh";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.333 giây", "cunt": 1, "string": "0.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_wxd.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Vạn cổ phệ tâm, ngự trùng có thuật, bảo vật độc nhất của Ngũ Tiên Giáo, ném đỉnh độc vào phạm vi đã chọn, liên tục phóng ra Ngũ Độc gây sát thương chảy máu, khiến mục tiêu chưa đỡ đòn trong phạm vi 8 mét bị<span style="color:#f9fc00">cấm khinh công</span>, đỉnh độc tồn tại 5 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "51" }, { "name": "Thời gian ra chiêu", "value": "thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 8 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "10", "HitCount": "10", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Vạn cổ phệ tâm, ngự trùng có thuật, bảo vật độc nhất của Ngũ Tiên Giáo, ném đỉnh độc vào phạm vi đã chọn, liên tục phóng ra Ngũ Độc gây sát thương chảy máu, khiến mục tiêu chưa đỡ đòn trong phạm vi 8 mét bị<span style="color:#f9fc00">cấm khinh công</span>và<span style="color:#f9fc00">khóa vị hỗn loạn</span>, đỉnh độc tồn tại 6 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "65" }, { "name": "Thời gian ra chiêu", "value": "thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 8 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "10", "HitCount": "10", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Vạn cổ phệ tâm, ngự trùng có thuật, bảo vật độc nhất của Ngũ Tiên Giáo, ném đỉnh độc vào phạm vi đã chọn, liên tục phóng ra Ngũ Độc gây sát thương chảy máu, khiến mục tiêu chưa đỡ đòn trong phạm vi 8 mét bị<span style="color:#f9fc00">Giảm tốc</span>、<span style="color:#f9fc00">cấm khinh công</span>và<span style="color:#f9fc00">khóa vị hỗn loạn</span>, đỉnh độc tồn tại 7 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "79" }, { "name": "Thời gian ra chiêu", "value": "thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 8 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "10", "HitCount": "10", "DamageCalculate": "" }];
const CS_single_wxd = {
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
  CS_single_wxd as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
