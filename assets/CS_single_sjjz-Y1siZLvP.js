const skillname = "Tán thủ Thần Cơ Doanh";
const name = "Thần cơ phá uy trận";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "1.2 giây", "cunt": 1, "string": "1.2 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_sjjz.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Chư quân nghe lệnh, liệt trận nghênh địch! Phát động Thần Cơ Quân Trận, ngay khi trận nổi lên lập tức xóa hầu hết các hiệu ứng giảm ích không phải khống chế của tối đa 10 đồng đội Thần Cơ Doanh trong phạm vi 10 mét xung quanh (người chơi chịu ảnh hưởng trong 10 phút không thể kích hoạt lại). Đồng thời mỗi đồng đội Thần Cơ Doanh xung quanh đều tăng cho bản thân 1 tầng<span style="color:#FFAE00">Thần Cơ Phòng Ngự</span>: Tăng 2% phòng thủ ngoại công, tối đa 10 tầng, duy trì 15 giây', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "23" }, { "name": "Thời gian ra chiêu", "value": "1.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Chư quân nghe lệnh, liệt trận nghênh địch! Phát động Thần Cơ Quân Trận, ngay khi trận nổi lên lập tức xóa hầu hết các hiệu ứng giảm ích không phải khống chế của tối đa 10 đồng đội Thần Cơ Doanh trong phạm vi 10 mét xung quanh (người chơi chịu ảnh hưởng trong 10 phút không thể kích hoạt lại). Đồng thời mỗi đồng đội Thần Cơ Doanh xung quanh đều tăng cho bản thân 1 tầng<span style="color:#FFAE00">Thần Cơ Phòng Ngự</span>: Tăng 3% phòng thủ ngoại công, tối đa 10 tầng, duy trì 15 giây', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "33" }, { "name": "Thời gian ra chiêu", "value": "1.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Chư quân nghe lệnh, liệt trận nghênh địch! Phát động Thần Cơ Quân Trận, ngay khi trận nổi lên lập tức xóa hầu hết các hiệu ứng giảm ích không phải khống chế của tối đa 10 đồng đội Thần Cơ Doanh trong phạm vi 10 mét xung quanh (người chơi chịu ảnh hưởng trong 10 phút không thể kích hoạt lại). Đồng thời mỗi đồng đội Thần Cơ Doanh xung quanh đều tăng cho bản thân 1 tầng<span style="color:#FFAE00">Thần Cơ Phòng Ngự</span>: Tăng 5% phòng thủ ngoại công, tối đa 10 tầng, duy trì 15 giây', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "1.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }];
const CS_single_sjjz = {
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
  CS_single_sjjz as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
