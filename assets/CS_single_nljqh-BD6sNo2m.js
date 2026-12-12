const skillname = "Niệm La Bá tán thủ";
const name = "Niệm la tuyệt tình hoa";
const nQuality = "Võ học giang hồ";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.4 Giây", "cunt": 1, "string": "0.4 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_nljqh.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Đa tình từ xưa chỉ còn hận, hận này miên man không dứt. Bố trí Tuyệt Tình Hoa độc đáo của Niệm La Bá bên cạnh, sau khi đặt Tuyệt Tình Hoa phun ra sương độc.<br>Mỗi giây gây ra<span style="color:#f9fc00">40</span>điểm sát thương âm lên mục tiêu trong phạm vi 15 mét xung quanh (chịu ảnh hưởng từ uy lực cận chiến và uy lực nội công), giảm<span style="color:#f9fc00">tốc độ di chuyển</span>của mục tiêu 20%, và khiến mục tiêu trên không rơi xuống.<br>Tuyệt Tình Hoa duy trì 15 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.4 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Đa tình từ xưa chỉ còn hận, hận này miên man không dứt. Bố trí Tuyệt Tình Hoa độc đáo của Niệm La Bá bên cạnh, sau khi đặt Tuyệt Tình Hoa phun ra sương độc.<br>Mỗi giây gây ra<span style="color:#f9fc00">55</span>điểm sát thương âm lên mục tiêu trong phạm vi 15 mét xung quanh (chịu ảnh hưởng từ uy lực cận chiến và uy lực nội công), giảm<span style="color:#f9fc00">tốc độ di chuyển</span>của mục tiêu 20%, và khiến mục tiêu trên không rơi xuống.<br>Tuyệt Tình Hoa duy trì 17 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.4 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Đa tình từ xưa chỉ còn hận, hận này miên man không dứt. Bố trí Tuyệt Tình Hoa độc đáo của Niệm La Bá bên cạnh, sau khi đặt Tuyệt Tình Hoa phun ra sương độc.<br>Mỗi giây gây ra<span style="color:#f9fc00">72</span>điểm sát thương âm lên mục tiêu trong phạm vi 15 mét xung quanh (chịu ảnh hưởng từ uy lực cận chiến và uy lực nội công), giảm<span style="color:#f9fc00">tốc độ di chuyển</span>của mục tiêu 20%, và khiến mục tiêu trên không rơi xuống.<br>Tuyệt Tình Hoa duy trì 20 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.4 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }];
const CS_single_nljqh = {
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
  CS_single_nljqh as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
