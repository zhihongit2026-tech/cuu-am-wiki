const skillname = "Thệ Thủy Quyết";
const name = "Vân phong vụ tỏa";
const nQuality = "Thượng thừa công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "3.166 Giây", "cunt": 2, "string": "0.066 Giây, trạng thái3.thêm 1 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_ssg_bhjtz07.png";
const power = "★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Dù trời quang không mưa, vào sâu trong mây cũng thấm ướt áo. Ngưng khí mà đứng, nhảy bước xoay đá, bản thân vào trạng thái <span style="color:#FFAE00">“Vân Phong Vụ Tỏa”</span>: Trong 3 giây, bản thân <span style="color:#f9fc00">Hoàng Bá Thể</span>, bản thân cứ mỗi 0.6 giây nhận <span style="color:#FFAE00">“Vân Phong”</span>: tăng 10% <span style="color:#f9fc00">tỉ lệ né tránh</span>; đồng thời khiến kẻ địch trong phạm vi 6 mét xung quanh cứ mỗi 0.6 giây nhận <span style="color:#FFAE00">“Vụ Tỏa”</span>: giảm 10% <span style="color:#f9fc00">tỉ lệ chính xác</span>. Trạng thái <span style="color:#FFAE00">“Vân Phong”</span>, <span style="color:#FFAE00">“Vụ Tỏa”</span> duy trì 6 giây, có thể cộng dồn 5 tầng.<br>（Khi thi triển chiêu thức này, có thể thi triển chiêu thức <span style="color:#f9fc00">【Thần Nữ Nhập Mộng】</span> để ngắt chiêu thức này. Chiêu thức này dùng chung thời gian hồi khí với chiêu thức <span style="color:#f9fc00">【Tinh Hà Đảo Quải】</span>）', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "50" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 30, "HitCount": "1", "DamageCalculate": "" }];
const CS_ssg_bhjtz07 = {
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
  CS_ssg_bhjtz07 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
