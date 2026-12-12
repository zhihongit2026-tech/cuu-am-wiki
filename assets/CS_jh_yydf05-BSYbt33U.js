const skillname = "Uyên Ương Song Đao";
const name = "Nhân gian lương duyên";
const nQuality = "Tuyệt kỹ giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.333 giây", "cunt": 1, "string": "0.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_yydf05.png";
const power = "★★☆";
const data = [{ "now": "28550", "sum": 0, "desc": 'Uyên Đao Phác Sóc, Ương Đao Mê Li, song đao hợp nhất, vào cảnh giới “Nhân Giả Vô Địch”: Tăng cường các chiêu thức khác trong bộ võ học này. (Nhân Giả Vô Địch có tổng cộng 6 tầng, kéo dài 60 giây, mỗi lần xuất chiêu xóa bỏ một tầng, chuyển sang loại vũ khí khác hoặc thi triển chiêu thức bộ võ học khác sẽ xóa bỏ tất cả trạng thái Nhân Giả Vô Địch)<br>（Trong quá trình xuất chiêu ở trạng thái <span style="color:#f9fc00">Hoàng Bá Thể</span>）', "consume": [{ "name": "Tiêu hao Nộ Khí", "value": "30" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Đao" }], "CoolDownTime": 10, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_yydf05 = {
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
  CS_jh_yydf05 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
