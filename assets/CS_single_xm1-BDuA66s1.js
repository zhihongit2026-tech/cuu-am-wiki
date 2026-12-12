const skillname = "Tán thủ Tinh Miểu Các";
const name = "Phong vũ hòe hoa";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.833 giây", "cunt": 2, "string": "0.333 giây, trạng thái0.5 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_xm1.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Gió múa hoa hòe rơi ngự câu, Cửu Thiên Xương Hạp nhập thành thu. Đón gió múa, gây ra {@0:伤害包} lên kẻ địch trong phạm vi 7 mét xung quanh và<span style="color:#f9fc00">chấn lui</span>kẻ địch chưa đỡ đòn. Và thêm 3 tầng trạng thái<span style="color:#FFAE00">“Bàn Ẩn Ám Kính"</span><span style="color:#FFAE00">và</span>“Tinh Hà Lộ Khởi"<span style="color:#FFAE00">tương ứng với số tầng</span>cùng<span style="color:#FFAE00">“Tinh Hà Lộ Khởi"</span>Trạng thái', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.834 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 7 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 7 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["497", "S.Thương ngoại công", "204", "1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Gió múa hoa hòe rơi ngự câu, Cửu Thiên Xương Hạp nhập thành thu. Đón gió múa, gây ra {@0:伤害包} lên kẻ địch trong phạm vi 7 mét xung quanh và<span style="color:#f9fc00">chấn lui</span>kẻ địch chưa đỡ đòn. Và thêm 3 tầng trạng thái<span style="color:#FFAE00">“Bàn Ẩn Ám Kính"</span><span style="color:#FFAE00">và</span>“Tinh Hà Lộ Khởi"<span style="color:#FFAE00">tương ứng với số tầng</span>cùng<span style="color:#FFAE00">“Tinh Hà Lộ Khởi"</span>Trạng thái', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.834 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 7 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 7 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["497", "S.Thương ngoại công", "277", "1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Gió múa hoa hòe rơi ngự câu, Cửu Thiên Xương Hạp nhập thành thu. Đón gió múa, gây ra {@0:伤害包} lên kẻ địch trong phạm vi 7 mét xung quanh và<span style="color:#f9fc00">chấn lui</span>kẻ địch chưa đỡ đòn. Và thêm 3 tầng trạng thái<span style="color:#FFAE00">“Bàn Ẩn Ám Kính"</span><span style="color:#FFAE00">và</span>“Tinh Hà Lộ Khởi"<span style="color:#FFAE00">tương ứng với số tầng</span>cùng<span style="color:#FFAE00">“Tinh Hà Lộ Khởi"</span>Trạng thái', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.834 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 7 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 7 mét phạm vi" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["497", "S.Thương ngoại công", "360", "1", "2", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_xm1 = {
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
  CS_single_xm1 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
