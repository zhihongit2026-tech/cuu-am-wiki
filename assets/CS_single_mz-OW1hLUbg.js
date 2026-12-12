const skillname = "Trường Phong Tiêu Cục Tán Thủ";
const name = "Sách mã bôn đằng";
const nQuality = "Võ học giang hồ";
const wuxing = "Cương";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "thêm 1 giây", "cunt": 1, "string": "thêm 1 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_mz.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Nhanh như điện giật mạnh như gió, chiến trường cổ đạo mặc sức tung hoành. Cuộc đời trên lưng ngựa, Tiêu sư Trường Phong Tiêu Cục có thể lên ngựa trong<span style="color:#f9fc00">trận chiến</span>.<br>（Cấp độChỉ áp dụng cho thú cưỡi ngựa, sẽ triệu hồi con ngựa đã chọn và có hiệu lực trong giao diện<span style="color:#FFFF00">Thuộc tính Nhân vật-Thú cưỡi</span>, trong 12 giây sau khi cố gắng sử dụng bất kỳ chiêu thức nào để tấn công sẽ không thể thi triển chiêu thức này)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Sách mã bôn đằng Kiểm Trắc Mới Tọa Kỵ PhảI Chăng Có Hữu Hiệu Ngựa" }], "CoolDownTime": 120, "HitCount": "1", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Nhanh như điện giật mạnh như gió, chiến trường cổ đạo mặc sức tung hoành. Cuộc đời trên lưng ngựa, Tiêu sư Trường Phong Tiêu Cục có thể lên ngựa trong<span style="color:#f9fc00">trận chiến</span>.<br>（Cấp độChỉ áp dụng cho thú cưỡi ngựa, sẽ triệu hồi con ngựa đã chọn và có hiệu lực trong giao diện<span style="color:#FFFF00">Thuộc tính Nhân vật-Thú cưỡi</span>, trong 12 giây sau khi cố gắng sử dụng bất kỳ chiêu thức nào để tấn công sẽ không thể thi triển chiêu thức này)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Sách mã bôn đằng Kiểm Trắc Mới Tọa Kỵ PhảI Chăng Có Hữu Hiệu Ngựa" }], "CoolDownTime": 90, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Nhanh như điện giật mạnh như gió, chiến trường cổ đạo mặc sức tung hoành. Cuộc đời trên lưng ngựa, Tiêu sư Trường Phong Tiêu Cục có thể lên ngựa trong<span style="color:#f9fc00">trận chiến</span>.<br>（Cấp độChỉ áp dụng cho thú cưỡi ngựa, sẽ triệu hồi con ngựa đã chọn và có hiệu lực trong giao diện<span style="color:#FFFF00">Thuộc tính Nhân vật-Thú cưỡi</span>, trong 12 giây sau khi cố gắng sử dụng bất kỳ chiêu thức nào để tấn công sẽ không thể thi triển chiêu thức này)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Sách mã bôn đằng Kiểm Trắc Mới Tọa Kỵ PhảI Chăng Có Hữu Hiệu Ngựa" }], "CoolDownTime": 60, "HitCount": "1", "DamageCalculate": "" }];
const CS_single_mz = {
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
  CS_single_mz as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
