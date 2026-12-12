const skillname = "Tán thủ Ngũ Tiên Giáo";
const name = "Mê thần cổ";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.333 giây", "cunt": 1, "string": "0.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_msg.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Mê Thần Phệ Tâm sinh Niết Bàn, Miêu Cương Cổ xuất không còn mạng trở về, phóng ra<span style="color:#FFAE00">Mê Thần Cổ Trùng</span>lên mục tiêu chưa đỡ đòn gây ra {@0:伤害包}, khiến mục tiêu<span style="color:#FF3030">mê thất thần trí</span>, đi về phía bản thân, cổ trùng tồn tại 3 giây. (Vô hiệu với mục tiêu trên không, và mê thất thần trí chỉ có hiệu lực với người chơi).', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "51" }, { "name": "Thời gian ra chiêu", "value": "0.9 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Âm", "232", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Mê Thần Phệ Tâm sinh Niết Bàn, Miêu Cương Cổ xuất không còn mạng trở về, phóng ra<span style="color:#FFAE00">Mê Thần Cổ Trùng</span>lên mục tiêu chưa đỡ đòn gây ra {@0:伤害包}, khiến mục tiêu<span style="color:#FF3030">mê thất thần trí</span>, đi về phía bản thân, cổ trùng tồn tại 4 giây. (Vô hiệu với mục tiêu trên không, và mê thất thần trí chỉ có hiệu lực với người chơi).', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "65" }, { "name": "Thời gian ra chiêu", "value": "0.9 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Âm", "315", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Mê Thần Phệ Tâm sinh Niết Bàn, Miêu Cương Cổ xuất không còn mạng trở về, phóng ra<span style="color:#FFAE00">Mê Thần Cổ Trùng</span>lên mục tiêu chưa đỡ đòn gây ra {@0:伤害包}, khiến mục tiêu<span style="color:#FF3030">mê thất thần trí</span>, đi về phía bản thân, cổ trùng tồn tại 5 giây. (Vô hiệu với mục tiêu trên không, và mê thất thần trí chỉ có hiệu lực với người chơi).', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "79" }, { "name": "Thời gian ra chiêu", "value": "0.9 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "1", "DamageCalculate": { "argv": ["494", "S.Thương Âm", "409", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_msg = {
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
  CS_single_msg as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
