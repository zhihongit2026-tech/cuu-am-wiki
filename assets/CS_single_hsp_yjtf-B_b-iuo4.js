const skillname = "Hoa Sơn Phái Tán Thủ";
const name = "Dịch kiếm thính phong";
const nQuality = "Võ học giang hồ";
const wuxing = "Nhu";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.699 Giây", "cunt": 1, "string": "0.699 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/hs_yjtf.png";
const power = "";
const data = [{ "now": "133200", "sum": 0, "desc": 'Kiếm hoa sen thu tỏa sáng ra khỏi hộp, bồ như giao kiếm gió như hun.<br>Kiếm hoa bay lượn, tạo kiếm trận phạm vi 10 mét tại vị trí đã chọn, khi nộ khí mục tiêu dưới 50 sẽ<span style="color:#f9fc00">Kích đảo</span>mục tiêu chưa đỡ đòn.<br>Mục tiêu phe bạn ở trong khu vực được thêm trạng thái<span style="color:#FFAE00">“ Dịch Kiếm "</span>, trong khu vực thêm trạng thái<span style="color:#FFAE00">“Thính Phong"</span>cho 6 mục tiêu đối địch. Khu vực tồn tại 10 giây.<br><span style="color:#FFAE00">“ Dịch Kiếm "</span>bản thân tăng 2% sát thương,<br><span style="color:#FFAE00">“Thính Phong"</span>kẻ địch giảm 2% sát thương.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 10 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "20", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Kiếm hoa sen thu tỏa sáng ra khỏi hộp, bồ như giao kiếm gió như hun.<br>Kiếm hoa bay lượn, tạo kiếm trận phạm vi 10 mét tại vị trí đã chọn, khi nộ khí mục tiêu dưới 50 sẽ<span style="color:#f9fc00">Kích đảo</span>mục tiêu chưa đỡ đòn.<br>Mục tiêu phe bạn ở trong khu vực được thêm trạng thái<span style="color:#FFAE00">“ Dịch Kiếm "</span>, trong khu vực thêm trạng thái<span style="color:#FFAE00">“Thính Phong"</span>cho 6 mục tiêu đối địch. Khu vực tồn tại 10 giây.<br><span style="color:#FFAE00">“ Dịch Kiếm "</span>bản thân tăng 5% sát thương,<br><span style="color:#FFAE00">“Thính Phong"</span>kẻ địch giảm 5% sát thương.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 10 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "20", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Kiếm hoa sen thu tỏa sáng ra khỏi hộp, bồ như giao kiếm gió như hun.<br>Kiếm hoa bay lượn, tạo kiếm trận phạm vi 10 mét tại vị trí đã chọn, khi nộ khí mục tiêu dưới 50 sẽ<span style="color:#f9fc00">Kích đảo</span>mục tiêu chưa đỡ đòn.<br>Mục tiêu phe bạn ở trong khu vực được thêm trạng thái<span style="color:#FFAE00">“ Dịch Kiếm "</span>, trong khu vực thêm trạng thái<span style="color:#FFAE00">“Thính Phong"</span>cho 6 mục tiêu đối địch. Khu vực tồn tại 10 giây.<br><span style="color:#FFAE00">“ Dịch Kiếm "</span>bản thân tăng 8% sát thương,<br><span style="color:#FFAE00">“Thính Phong"</span>kẻ địch giảm 8% sát thương.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 10 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "20", "DamageCalculate": "" }];
const CS_single_hsp_yjtf = {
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
  CS_single_hsp_yjtf as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
