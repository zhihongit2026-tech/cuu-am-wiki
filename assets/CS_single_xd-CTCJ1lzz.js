const skillname = "Huyết Đao Môn Tán Thủ";
const name = "Huyết độn";
const nQuality = "Võ học giang hồ";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.266 Giây", "cunt": 1, "string": "0.266 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_xd.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Không chối từ hoành tuyệt mạc, chảy máu mấy lúc mới khô, nhanh chóng xung phong đến khu vực đã chọn, gây ra {@0:伤害包} lên kẻ địch trong phạm vi; Kết thúc<br>Và gây<span style="color:#f9fc00">Huyễn vựng</span>.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.86 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "204", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Không chối từ hoành tuyệt mạc, chảy máu mấy lúc mới khô, nhanh chóng xung phong đến khu vực đã chọn, gây ra {@0:伤害包} lên kẻ địch trong phạm vi; Kết thúc<br>Và gây<span style="color:#f9fc00">Huyễn vựng</span>.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.86 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "277", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Không chối từ hoành tuyệt mạc, chảy máu mấy lúc mới khô, nhanh chóng xung phong đến khu vực đã chọn, gây ra {@0:伤害包} lên kẻ địch trong phạm vi; Kết thúc<br>Và gây<span style="color:#f9fc00">Huyễn vựng</span>.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.86 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "360", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_xd = {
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
  CS_single_xd as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
