const skillname = "Kinh sương thất quyết";
const name = "Băng tiêu vân tán";
const nQuality = "Thượng thừa công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.thêm 1 giây", "cunt": 1, "string": "0.thêm 1 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_ahlj07.png";
const power = "★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Ta không vào ma đạo, ai vào ma đạo? Tiêu hao 20% khí huyết hiện tại của bản thân, chủ động kích phát máu Kỳ Lân trong cơ thể, kích hoạt <span style="color:#FFAE00">“Phong Huyết”</span> (duy trì 7 giây):<br><span style="color:#f9fc00">【Băng Thiên Tuyết Diêu】</span>: Xóa thời gian hồi khí của chiêu thức<br><span style="color:#f9fc00">【Nghênh Nhận Băng Giải】</span>: Mỗi đòn của chiêu thức đều gây <span style="color:#f9fc00">hôn mê</span> ngắn (1 giây)<br>Tất cả chiêu thức của bộ này nhận 50% hiệu quả hút máu<br>Khi tấn công hoặc bị tấn công nhận thêm nộ khí (2 điểm nộ khí thêm).', "consume": [{ "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Đao" }], "CoolDownTime": 60, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_ahlj07 = {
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
  CS_jh_ahlj07 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
