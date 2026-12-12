const skillname = "Đại Lực Kim Cang Chỉ";
const name = "Niệp đạn tùy hỉ";
const nQuality = "Cổ phổ";
const wuxing = "Thái Cực";
const skilltype = "giá chiêu";
const lock = 0;
const skill_hit = { "sum": "0.3 giây", "cunt": 1, "string": "0.3 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_chz06.png";
const power = "★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Đạn Chỉ Giả, Tùy Hỷ Giả, Giác Ngộ chúng sinh, thi triển chiêu thức có thể kích hoạt hiệu ứng<span style="color:#FF3030">“Ngũ Hành Kỳ”</span>；<br>Khi Chiêu đỡ thành công, bản thân nhận trạng thái<span style="color:#FFAE00">“Niệm Đạn Tùy Hỷ”</span>: Tăng 1 mét tầm xa cho chiêu thức<span style="color:#f9fc00">【Chỉ Thỉ Thiên Nhật】</span>, chiêu thức<span style="color:#f9fc00">【Bàng Chỉ Khúc Dụ】</span>, chiêu thức<span style="color:#f9fc00">【Đạn Chỉ Sú Sinh】</span>, chiêu thức<span style="color:#f9fc00">【Lăng Hư Điểm Chỉ】</span>, trạng thái có thể cộng dồn 15 lần, duy trì 30 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "11" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1, "HeightDiff": "15", "HitCount": "10", "DamageCalculate": "" }];
const CS_jh_chz06 = {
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
  CS_jh_chz06 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
