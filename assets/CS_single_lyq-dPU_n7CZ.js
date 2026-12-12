const skillname = "Trường Phong Tiêu Cục Tán Thủ";
const name = "Liệt dương thương";
const nQuality = "Võ học giang hồ";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.766 Giây", "cunt": 1, "string": "0.766 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_lyq.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Xích Long xuất hải, một lòng không lùi. Đâm thẳng ra một thương chí cương chí dương về phía trước, gây ra {@0:伤害包} lên kẻ địch phía trước; Kết thúc<br>Khiến kẻ địch trong phạm vi 15 mét phía trước<span style="color:#f9fc00">Định thân</span>2 giây và đi vào trạng thái<span style="color:#ff3030">Thiêu Đốt</span>, trong 5 giây mất 5% khí huyết tối đa (Thiêu Đốt chỉ có hiệu lực với người chơi).<br>（Cấp độTrang bị Trường Thương phát huy 100% uy lực chiêu thức, trang bị Trường Côn chỉ phát huy 70% uy lực chiêu thức)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.767 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 3 mét, trạng tháiKích Kỳ15 mét" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "204", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Xích Long xuất hải, một lòng không lùi. Đâm thẳng ra một thương chí cương chí dương về phía trước, gây ra {@0:伤害包} lên kẻ địch phía trước; Kết thúc<br>Khiến kẻ địch trong phạm vi 15 mét phía trước<span style="color:#f9fc00">Định thân</span>3 giây và đi vào trạng thái<span style="color:#ff3030">Thiêu Đốt</span>, trong 7 giây mất 7% khí huyết tối đa (Thiêu Đốt chỉ có hiệu lực với người chơi).<br>（Cấp độTrang bị Trường Thương phát huy 100% uy lực chiêu thức, trang bị Trường Côn chỉ phát huy 70% uy lực chiêu thức)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.767 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 3 mét, trạng tháiKích Kỳ15 mét" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "277", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Xích Long xuất hải, một lòng không lùi. Đâm thẳng ra một thương chí cương chí dương về phía trước, gây ra {@0:伤害包} lên kẻ địch phía trước; Kết thúc<br>Khiến kẻ địch trong phạm vi 15 mét phía trước<span style="color:#f9fc00">Định thân</span>4 giây và đi vào trạng thái<span style="color:#ff3030">Thiêu Đốt</span>, trong 9 giây mất 9% khí huyết tối đa (Thiêu Đốt chỉ có hiệu lực với người chơi).<br>（Cấp độTrang bị Trường Thương phát huy 100% uy lực chiêu thức, trang bị Trường Côn chỉ phát huy 70% uy lực chiêu thức)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.767 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 3 mét, trạng tháiKích Kỳ15 mét" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "360", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_lyq = {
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
  CS_single_lyq as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
