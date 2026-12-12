const skillname = "Thần Thủy Cung Tán Thủ";
const name = "Nhược thủy tam thiên";
const nQuality = "Võ học giang hồ";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "1.333 giây", "cunt": 1, "string": "1.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_rssq.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Nhược Thủy ba ngàn, chỉ lấy một gáo. Vò thân múa chưởng, chấn kích tám phương,<span style="color:#f9fc00">đánh bật</span>kẻ địch chưa đỡ đòn xung quanh một đoạn ngắn và gây ra {@0:伤害包}lên mục tiêu；<br>Kẻ địch chưa kịp đỡ đòn sẽ nhận trạng thái<span style="color:#FFAE00">“Nhược Thủy Tam Thiên"</span>: Giảm mạnh<span style="color:#f9fc00">Né tránh</span>, duy trì 8 giây; Kết thúc<br>Bản thân nhận trạng thái<span style="color:#FFAE00">“Chỉ Thủ Nhất Biều"</span>: Miễn nhiễm<span style="color:#f9fc00">phong chiêu</span>, duy trì 8 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "1.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["262", "S.Thương Nhu", "301", "1.3", "1", ""], "n": "0.125", "arr": ["MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Nhược Thủy ba ngàn, chỉ lấy một gáo. Vò thân múa chưởng, chấn kích tám phương,<span style="color:#f9fc00">đánh bật</span>kẻ địch chưa đỡ đòn xung quanh một đoạn ngắn và gây ra {@0:伤害包}lên mục tiêu；<br>Kẻ địch chưa kịp đỡ đòn sẽ nhận trạng thái<span style="color:#FFAE00">“Nhược Thủy Tam Thiên"</span>: Giảm mạnh<span style="color:#f9fc00">Né tránh</span>, duy trì 10 giây; Kết thúc<br>Bản thân nhận trạng thái<span style="color:#FFAE00">“Chỉ Thủ Nhất Biều"</span>: Miễn nhiễm<span style="color:#f9fc00">phong chiêu</span>, duy trì 10 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "1.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["262", "S.Thương Nhu", "410", "1.3", "1", ""], "n": "0.125", "arr": ["MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Nhược Thủy ba ngàn, chỉ lấy một gáo. Vò thân múa chưởng, chấn kích tám phương,<span style="color:#f9fc00">đánh bật</span>kẻ địch chưa đỡ đòn xung quanh một đoạn ngắn và gây ra {@0:伤害包}lên mục tiêu；<br>Kẻ địch chưa kịp đỡ đòn sẽ nhận trạng thái<span style="color:#FFAE00">“Nhược Thủy Tam Thiên"</span>: Giảm mạnh<span style="color:#f9fc00">Né tránh</span>, duy trì 12 giây; Kết thúc<br>Bản thân nhận trạng thái<span style="color:#FFAE00">“Chỉ Thủ Nhất Biều"</span>: Miễn nhiễm<span style="color:#f9fc00">phong chiêu</span>, duy trì 12 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "1.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["262", "S.Thương Nhu", "532", "1.3", "1", ""], "n": "0.125", "arr": ["MagicPower"] } }];
const CS_single_rssq = {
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
  CS_single_rssq as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
