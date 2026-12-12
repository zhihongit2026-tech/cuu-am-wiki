const skillname = "Đông Hải Tán Thủ";
const name = "Bất thế biện tài";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.966 Giây", "cunt": 1, "string": "0.966 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_bsbc.png";
const power = "★★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": "Huyền Hà rót nước, xảo thiệt như hoàng. Thi triển chiêu thức thành công gây ra {@0:伤害包} lên kẻ địch trong phạm vi 5 mét xung quanh và tăng mạnh giá trị cừu hận của mục tiêu đối với bản thân, hiệu ứng duy trì 6 giây, sau khi hiệu ứng kết thúc giá trị cừu hận hồi phục bình thường.<br>（Cấp độVô hiệu với người chơi)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["512", "S.Thương ngoại công", "204", "1", "1", ""], "n": "0.125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": "Huyền Hà rót nước, xảo thiệt như hoàng. Thi triển chiêu thức thành công gây ra {@0:伤害包} lên kẻ địch trong phạm vi 5 mét xung quanh và tăng mạnh giá trị cừu hận của mục tiêu đối với bản thân, hiệu ứng duy trì 8 giây, sau khi hiệu ứng kết thúc giá trị cừu hận hồi phục bình thường.<br>（Cấp độVô hiệu với người chơi)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["512", "S.Thương ngoại công", "277", "1", "1", ""], "n": "0.125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": "Huyền Hà rót nước, xảo thiệt như hoàng. Thi triển chiêu thức thành công gây ra {@0:伤害包} lên kẻ địch trong phạm vi 5 mét xung quanh và tăng mạnh giá trị cừu hận của mục tiêu đối với bản thân, hiệu ứng duy trì 10 giây, sau khi hiệu ứng kết thúc giá trị cừu hận hồi phục bình thường.<br>（Cấp độVô hiệu với người chơi)", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["512", "S.Thương ngoại công", "360", "1", "1", ""], "n": "0.125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_bsbc = {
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
  CS_single_bsbc as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
