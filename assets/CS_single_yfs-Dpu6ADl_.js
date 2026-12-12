const skillname = "Cổ Mộ Phái Tán Thủ";
const name = "Ngự phong thuật";
const nQuality = "Võ học giang hồ";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "thêm 1 giây", "cunt": 1, "string": "thêm 1 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_yfs.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Mang tiếng đến nhụy hoa, liên tục hình bóng trong hương, dẫn một đàn ong đến, đốt kẻ địch trong phạm vi 15 mét phía trước, gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Ong đốt khuôn mặt, có thể gây<span style="color:#FFAE00">mũi xanh mặt sưng</span>: Mặt mũi bị hủy hoại, không thể nhìn, duy trì 300 giây; Kết thúc<br>Ong bay lượn quanh, có thể gây<span style="color:#FFAE00">đầu váng mắt hoa</span>：<span style="color:#f9fc00">khóa vị hỗn loạn</span>, không phân biệt được phương hướng, duy trì 3 giây.<br>（Cấp độ<span style="color:#FFAE00">mũi xanh mặt sưng</span>chỉ có hiệu lực với người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.23 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ15 mét" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "204", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Mang tiếng đến nhụy hoa, liên tục hình bóng trong hương, dẫn một đàn ong đến, đốt kẻ địch trong phạm vi 15 mét phía trước, gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Ong đốt khuôn mặt, có thể gây<span style="color:#FFAE00">mũi xanh mặt sưng</span>: Mặt mũi bị hủy hoại, không thể nhìn, duy trì 300 giây; Kết thúc<br>Ong bay lượn quanh, có thể gây<span style="color:#FFAE00">đầu váng mắt hoa</span>：<span style="color:#f9fc00">khóa vị hỗn loạn</span>, không phân biệt được phương hướng, duy trì 4 giây.<br>（Cấp độ<span style="color:#FFAE00">mũi xanh mặt sưng</span>chỉ có hiệu lực với người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.23 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ15 mét" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "277", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Mang tiếng đến nhụy hoa, liên tục hình bóng trong hương, dẫn một đàn ong đến, đốt kẻ địch trong phạm vi 15 mét phía trước, gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Ong đốt khuôn mặt, có thể gây<span style="color:#FFAE00">mũi xanh mặt sưng</span>: Mặt mũi bị hủy hoại, không thể nhìn, duy trì 300 giây; Kết thúc<br>Ong bay lượn quanh, có thể gây<span style="color:#FFAE00">đầu váng mắt hoa</span>：<span style="color:#f9fc00">khóa vị hỗn loạn</span>, không phân biệt được phương hướng, duy trì 5 giây.<br>（Cấp độ<span style="color:#FFAE00">mũi xanh mặt sưng</span>chỉ có hiệu lực với người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.23 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Chính Diện Hình Chữ Nhật Khu Vực Rộng 6 mét, trạng tháiKích Kỳ15 mét" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "360", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_yfs = {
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
  CS_single_yfs as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
