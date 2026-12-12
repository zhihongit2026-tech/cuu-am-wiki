const skillname = "Cân Bằng Tán Thủ";
const name = "Tồi tâm phược hồn";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "Khí chiêu";
const lock = 0;
const Photo = "icon/skill/cs_single_ts02.png";
const power = "☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Kẻ địch không thể sử dụng<span style="color:#FFAE00">Xuyên Vân Túng</span>, và<span style="color:#f9fc00">Giảm tốc</span>30%, duy trì 30 giây, trong thời gian hiệu ứng mục tiêu<span style="color:#f9fc00">tỷ lệ né tránh</span>giảm xuống mức thấp nhất.<br><span style="color:#FF3030">Chỉ có thể sử dụng lên kẻ địch có khí huyết dưới 30%</span>', "consume": [{ "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 30 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Trốn Giết Tán Chiêu -mục tiêu Sinh Mệnh Thấp Hơn 30%" }], "CoolDownTime": 60, "HeightDiff": "30", "HitCount": "1", "DamageCalculate": "" }];
const CS_single_ts02 = {
  skillname,
  name,
  nQuality,
  wuxing,
  skilltype,
  lock,
  Photo,
  power,
  data
};
export {
  Photo,
  data,
  CS_single_ts02 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
