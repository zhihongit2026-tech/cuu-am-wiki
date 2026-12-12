const skillname = "Phật Tâm Chưởng";
const name = "Pháp giới hư không bồ tát ấn";
const nQuality = "Thượng thừa công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.333 giây", "cunt": 1, "string": "0.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_xfz03.png";
const power = "★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#FF3030">Vô Bồ Tát tâm, Vô Thanh Văn tâm</span><br>Kết <span style="color:#FFAE00">Pháp Giới Hư Không Bồ Tát Ấn</span>: Xóa bỏ hiệu ứng định thân, cấm khinh công mà đồng đội trong tổ đội trong phạm vi 40 mét xung quanh phải chịu, và khiến tốc độ và khoảng cách chiêu thức 【Xuyên Vân Tông】 tiếp theo của họ tăng 15.<br>Đồng thời tăng tốc độ hồi phục khí huyết của bản thân, hóa giải ứ huyết, kéo dài 5 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "8" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 40 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 10, "HeightDiff": "40", "HitCount": "6", "DamageCalculate": "" }];
const CS_jh_xfz03 = {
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
  CS_jh_xfz03 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
