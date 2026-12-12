const skillname = "Phật Tâm Chưởng";
const name = "Hàng thế bất động minh vương ấn";
const nQuality = "Thượng thừa công phu";
const wuxing = "Thái Cực";
const skilltype = "giá chiêu";
const lock = 0;
const skill_hit = { "sum": "0.333 giây", "cunt": 1, "string": "0.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_xfz07.png";
const power = "★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#FF3030">Bất động tắc vô niệm, vô niệm tức vô phân biệt</span><br>Kết <span style="color:#FFAE00">Giáng Thế Bất Động Minh Vương Ấn</span>: Khiến đồng đội trong tổ đội trong phạm vi 20 mét xung quanh miễn dịch hầu hết các hiệu ứng kéo, đánh ngã, đánh bay, kéo dài 9 giây.<br>Khi đỡ đòn thành công, bản thân nhận thêm 1 tầng <span style="color:#FFAE00">“Kim Cương Gia Trì”</span>: Tăng 20% sát thương của chiêu thức 【Phi Thường Vô Thường】, 【Không Tướng Vô Tướng】, 【Thiên Cổ Lôi Âm Như Lai Ấn】, có thể chồng 5 tầng, kéo dài 30 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "8" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 30, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_xfz07 = {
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
  CS_jh_xfz07 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
