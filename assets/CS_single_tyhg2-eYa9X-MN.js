const skillname = "Thiên Nhai Hải Các tán thủ";
const name = "Thác Thủy Thành Hồng";
const nQuality = "Võ học giang hồ";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const Photo = "icon/skill/cs_single_tyhg2.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Hương lô mới lên ngày, thác nước phun thành cầu vồng. Gây ra {@0:伤害包} lên kẻ địch trong phạm vi 10 mét phía trước, nước chảy phun ra<span style="color:#f9fc00">Kích đảo</span>mục tiêu chưa đỡ đòn, và thêm trạng thái<span style="color:#FFAE00">Thác Thủy Thành Hồng</span>10 giây cho mục tiêu: Tỉ lệ né tránh giảm 50%<br>Chiêu thức xuất chiêu hội tâm, tỉ lệ chính xác cực cao', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ10 mét" }, { "name": "Tác Dụng Phạm Vi", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ10 mét" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Bút （Cấp độ Mộ Dung )" }], "CoolDownTime": 600, "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương Âm", "224", "1.1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Hương lô mới lên ngày, thác nước phun thành cầu vồng. Gây ra {@0:伤害包} lên kẻ địch trong phạm vi 10 mét phía trước, nước chảy phun ra<span style="color:#f9fc00">Kích đảo</span>mục tiêu chưa đỡ đòn, và thêm trạng thái<span style="color:#FFAE00">Thác Thủy Thành Hồng</span>10 giây cho mục tiêu: Tỉ lệ né tránh giảm 50%<br>Chiêu thức xuất chiêu hội tâm, tỉ lệ chính xác cực cao', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ10 mét" }, { "name": "Tác Dụng Phạm Vi", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ10 mét" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Bút （Cấp độ Mộ Dung )" }], "CoolDownTime": 600, "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương Âm", "305", "1.1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Hương lô mới lên ngày, thác nước phun thành cầu vồng. Gây ra {@0:伤害包} lên kẻ địch trong phạm vi 10 mét phía trước, nước chảy phun ra<span style="color:#f9fc00">Kích đảo</span>mục tiêu chưa đỡ đòn, và thêm trạng thái<span style="color:#FFAE00">Thác Thủy Thành Hồng</span>10 giây cho mục tiêu: Tỉ lệ né tránh giảm 50%<br>Chiêu thức xuất chiêu hội tâm, tỉ lệ chính xác cực cao', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ10 mét" }, { "name": "Tác Dụng Phạm Vi", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ10 mét" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Bút （Cấp độ Mộ Dung )" }], "CoolDownTime": 600, "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương Âm", "395", "1.1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_tyhg2 = {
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
  CS_single_tyhg2 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
