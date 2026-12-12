const skillname = "Thệ Thủy Quyết";
const name = "Tinh hà đảo quải";
const nQuality = "Thượng thừa công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "3.166 Giây", "cunt": 2, "string": "0.066 Giây, trạng thái3.thêm 1 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_ssg_bhjtz08.png";
const power = "★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Sông trời đêm chuyển trôi sao, ngân hà chảy tựa tiếng nước. Hạ vai múa chưởng, ngửa mặt đá móc, bản thân vào trạng thái <span style="color:#FFAE00">“Tinh Hà Đảo Quải”</span>: Trong 3 giây, khi bản thân bị chiêu thức tấn công xung phong <span style="color:#FFAE00">không khóa mục tiêu</span> tấn công, thêm cho kẻ tấn công trạng thái <span style="color:#FFAE00">“Tinh Huy”</span>: <span style="color:#f9fc00">phong chiêu</span> 1 giây; đồng thời kẻ địch trong phạm vi 6 mét xung quanh cứ mỗi 0.6 giây nhận <span style="color:#FFAE00">“Đảo Huyền”</span>: khi chịu tấn công chịu thêm 30% sát thương Nhu, trạng thái <span style="color:#FFAE00">“Đảo Huyền”</span> duy trì 2 giây, có thể cộng dồn 5 tầng (hiệu quả không thể cộng dồn, thời gian duy trì có thể cộng dồn).<br>（Khi thi triển chiêu thức này, có thể thi triển chiêu thức <span style="color:#f9fc00">【Thủ Huy Ngũ Huyền】</span> hoặc chiêu thức <span style="color:#f9fc00">【Nhất Không Thương Hải】</span> để ngắt chiêu thức này. Chiêu thức này dùng chung thời gian hồi khí với chiêu thức <span style="color:#f9fc00">【Vân Phong Vụ Tỏa】</span>）', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "50" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 30, "HitCount": "1", "DamageCalculate": "" }];
const CS_ssg_bhjtz08 = {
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
  CS_ssg_bhjtz08 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
