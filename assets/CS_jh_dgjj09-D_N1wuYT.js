const skillname = "Độc Cô Cửu Kiếm";
const name = "Địch lực giác khí";
const nQuality = "Cổ phổ";
const wuxing = "Thái Cực";
const skilltype = "hư chiêu";
const lock = { "LockSrcTime": "1866", "LockTargetTime": "1866", "LockSrcDist": "0", "LockTargetDist": "0.95", "SrcDodgeTime": "266", "TargetDodgeTime": "266", "SrcDodgeDist": "0", "TargetDodgeDist": "2" };
const skill_hit = { "sum": "1.866 Giây", "cunt": 4, "string": "0.4 Giây, trạng thái0.333 giây, trạng thái0.833 giây, trạng thái0.3 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_dgjj09.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#9932CD">-Thừa Hư Nhi Nhập, Phá Hậu Phương Lập-</span><br>Huyết Tiễn Phong Hầu, Kiếm Ý Đại Thịnh, gây ra {@0:伤害包}, sau khi phá Chiêu đỡ mục tiêu: Hóa giải hiệu ứng tăng ích trên người mục tiêu, đồng thời loại bỏ hiệu ứng giảm ích trên người bản thân.<br><span style="color:#FF3030">（Chiêu thức này phải dùng 【Ỷ Thiên Kiếm】 mới có thể thi triển）</span>', "consume": [{ "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 20, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "318", "1.9", "4", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_dgjj09 = {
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
  CS_jh_dgjj09 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
