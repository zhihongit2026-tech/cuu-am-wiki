const skillname = "Vân hồ đao pháp";
const name = "Bạch câu quá khích";
const nQuality = "Tuyệt đỉnh công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.433 giây", "cunt": 1, "string": "0.433 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_hjdf05.png";
const power = "★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Hư thì là thực, thực thì là hư, hư thực dùng chung, thoắt hư thoắt thực:<br>Chiêu thức <span style="color:#f9fc00">【Vân Trung Sạ Hiện】</span> biến thành hư chiêu đánh xa<br>Chiêu thức <span style="color:#f9fc00">【Cửu Thiên Lãm Nguyệt】</span> biến thành hư chiêu xung phong<br>Chiêu thức <span style="color:#f9fc00">【Thám Trảo Bác Thố】</span> biến thành thực chiêu xung phong.<br>(Sau khi thi triển bất kỳ biến chiêu nào, hiệu quả biến đổi hư thực sẽ biến mất, biến chiêu và chiêu thức gốc dùng chung thời gian hồi khí)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "8" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Đao" }], "CoolDownTime": 5, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_hjdf05 = {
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
  CS_jh_hjdf05 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
