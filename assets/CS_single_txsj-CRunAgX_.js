const skillname = "Hoa Sơn Phái Tán Thủ";
const name = "Thiên huyền thần kiếm";
const nQuality = "Võ học giang hồ";
const wuxing = "Nhu";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "1.566 Giây", "cunt": 1, "string": "1.566 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_txsj.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Kiếm quang chiếu trời xanh tự biếc, kiếp tro bay hết cổ kim bình. Cong người múa kiếm, giơ kiếm hướng trời. Tuyệt kỹ Hoa Sơn phái, gây ra {@0:伤害包} lên mục tiêu trong khu vực bán kính 5 mét đã chọn, chiêu thức có thể<span style="color:#f9fc00">Kích đảo</span>mục tiêu chưa đỡ đòn.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "326", "1.6", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Kiếm quang chiếu trời xanh tự biếc, kiếp tro bay hết cổ kim bình. Cong người múa kiếm, giơ kiếm hướng trời. Tuyệt kỹ Hoa Sơn phái, gây ra {@0:伤害包} lên mục tiêu trong khu vực bán kính 8 mét đã chọn, chiêu thức có thể<span style="color:#f9fc00">Kích đảo</span>mục tiêu chưa đỡ đòn.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 8 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "443", "1.6", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Kiếm quang chiếu trời xanh tự biếc, kiếp tro bay hết cổ kim bình. Cong người múa kiếm, giơ kiếm hướng trời. Tuyệt kỹ Hoa Sơn phái, gây ra {@0:伤害包} lên mục tiêu trong khu vực bán kính 10 mét đã chọn, chiêu thức có thể<span style="color:#f9fc00">Kích đảo</span>mục tiêu chưa đỡ đòn.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Người Chơi Điểm Tuyển Mặt Đất Hình Tròn Phạm Vi Bán Kính 10 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "575", "1.6", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_txsj = {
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
  CS_single_txsj as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
