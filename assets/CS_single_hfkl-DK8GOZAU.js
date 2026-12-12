const skillname = "Niệm La Bá tán thủ";
const name = "Hồng phấn khô lâu";
const nQuality = "Võ học giang hồ";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "2.33thêm 1 giây", "cunt": 5, "string": "0.366 Giây, trạng thái0.366 Giây, trạng thái0.433 giây, trạng thái0.4 Giây, trạng thái0.766 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_hfkl.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Hồn tiêu phách tán tinh nguyên hết, hồng phấn khô lâu rượu đoạn trường. Bay người xoay múa, và bắn ám khí ra bốn phía, gây ra {@0:伤害包} lên kẻ địch trong phạm vi 15 mét.<br>Giảm 30%<span style="color:#f9fc00">tốc độ di chuyển</span>và 20%<span style="color:#f9fc00">chiêu thức tổn thương</span>của mục tiêu, duy trì 10 giây.<br>Quá trình thi triển chiêu thức ở trạng thái<span style="color:#f9fc00">Hoàng Bá Thể</span>, không thể di chuyển.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "2.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Phi Tiêu" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["267", "S.Thương ngoại công", "469", "2.3", "5", ""], "n": "0.125", "arr": ["ShotPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Hồn tiêu phách tán tinh nguyên hết, hồng phấn khô lâu rượu đoạn trường. Bay người xoay múa, và bắn ám khí ra bốn phía, gây ra {@0:伤害包} lên kẻ địch trong phạm vi 15 mét.<br>Giảm 30%<span style="color:#f9fc00">tốc độ di chuyển</span>và 20%<span style="color:#f9fc00">chiêu thức tổn thương</span>của mục tiêu, duy trì 10 giây.<br>Quá trình thi triển chiêu thức ở trạng thái<span style="color:#f9fc00">Hoàng Bá Thể</span>, không thể di chuyển.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "2.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Phi Tiêu" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["267", "S.Thương ngoại công", "637", "2.3", "5", ""], "n": "0.125", "arr": ["ShotPower"] } }, { "now": 0, "sum": 350900, "desc": 'Hồn tiêu phách tán tinh nguyên hết, hồng phấn khô lâu rượu đoạn trường. Bay người xoay múa, và bắn ám khí ra bốn phía, gây ra {@0:伤害包} lên kẻ địch trong phạm vi 15 mét.<br>Giảm 30%<span style="color:#f9fc00">tốc độ di chuyển</span>và 20%<span style="color:#f9fc00">chiêu thức tổn thương</span>của mục tiêu, duy trì 10 giây.<br>Quá trình thi triển chiêu thức ở trạng thái<span style="color:#f9fc00">Hoàng Bá Thể</span>, không thể di chuyển.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "2.333 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Phi Tiêu" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "10", "DamageCalculate": { "argv": ["267", "S.Thương ngoại công", "827", "2.3", "5", ""], "n": "0.125", "arr": ["ShotPower"] } }];
const CS_single_hfkl = {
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
  CS_single_hfkl as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
