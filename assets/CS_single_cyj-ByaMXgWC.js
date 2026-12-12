const skillname = "Tán thủ Thần Cơ Doanh";
const name = "Hoang thiên lạc nhật tiễn";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.733 giây", "cunt": 1, "string": "0.733 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_cyj.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Chấn Thiên khai cung, giương tên xuyên mây! Bắn một mũi tên lên trời, gây ra {@0:伤害包} lên kẻ địch trong phạm vi bán kính 6 mét của bản thân, chiêu thức có thể<span style="color:#f9fc00">đánh rơi</span>đơn vị trên không trong phạm vi; Kết thúc sau khi mũi tên bắn ra sẽ để lại khu vực<span style="color:#FFAE00">Linh Phong</span>bán kính 5 mét dưới chân bản thân duy trì 7 giây: Kẻ địch cố gắng rời khỏi khu vực sẽ bị<span style="color:#f9fc00">cấm khinh công</span>3 giây<br>（Cấp độChiêu thức này không thể thi triển trên không)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.734 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 6 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["497", "S.Thương ngoại công", "232", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Chấn Thiên khai cung, giương tên xuyên mây! Bắn một mũi tên lên trời, gây ra {@0:伤害包} lên kẻ địch trong phạm vi bán kính 6 mét của bản thân, chiêu thức có thể<span style="color:#f9fc00">đánh rơi</span>đơn vị trên không trong phạm vi; Kết thúc sau khi mũi tên bắn ra sẽ để lại khu vực<span style="color:#FFAE00">Linh Phong</span>bán kính 5 mét dưới chân bản thân duy trì 7 giây: Kẻ địch cố gắng rời khỏi khu vực sẽ bị<span style="color:#f9fc00">cấm khinh công</span>3 giây<br>（Cấp độChiêu thức này không thể thi triển trên không)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.734 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 6 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["497", "S.Thương ngoại công", "315", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Chấn Thiên khai cung, giương tên xuyên mây! Bắn một mũi tên lên trời, gây ra {@0:伤害包} lên kẻ địch trong phạm vi bán kính 6 mét của bản thân, chiêu thức có thể<span style="color:#f9fc00">đánh rơi</span>đơn vị trên không trong phạm vi; Kết thúc sau khi mũi tên bắn ra sẽ để lại khu vực<span style="color:#FFAE00">Linh Phong</span>bán kính 5 mét dưới chân bản thân duy trì 7 giây: Kẻ địch cố gắng rời khỏi khu vực sẽ bị<span style="color:#f9fc00">cấm khinh công</span>3 giây<br>（Cấp độChiêu thức này không thể thi triển trên không)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.734 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 6 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["497", "S.Thương ngoại công", "409", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_cyj = {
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
  CS_single_cyj as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
