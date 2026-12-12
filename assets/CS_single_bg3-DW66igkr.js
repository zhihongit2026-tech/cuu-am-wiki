const skillname = "Tán Thủ Trường Lạc Phường";
const name = "Nhân Quả Định";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const Photo = "icon/skill/cs_single_bg3.png";
const power = "";
const data = [{ "now": "133200", "sum": 0, "desc": 'Mực dây bật hết văn bản thị phi, khuôn phép đo lường nhân quả tự bày tỏ. Gây {@0:伤害包} lên kẻ địch trong phạm vi 5 mét xung quanh,<span style="color:#f9fc00">Kích đảo</span>kẻ địch chưa đỡ đòn, đồng thời thêm trạng thái<span style="color:#FFAE00">“Nhân Quả Định"</span>cho bản thân: Tạo ra khí trường xung quanh bản thân, kẻ địch trong khí trường giảm 10% sát thương chiêu thức, duy trì 15 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "23" }, { "name": "Thời gian ra chiêu", "value": "thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoạn Côn" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "224", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Mực dây bật hết văn bản thị phi, khuôn phép đo lường nhân quả tự bày tỏ. Gây {@0:伤害包} lên kẻ địch trong phạm vi 5 mét xung quanh,<span style="color:#f9fc00">Kích đảo</span>kẻ địch chưa đỡ đòn, đồng thời thêm trạng thái<span style="color:#FFAE00">“Nhân Quả Định"</span>cho bản thân: Tạo ra khí trường xung quanh bản thân, kẻ địch trong khí trường giảm 15% sát thương chiêu thức, duy trì 15 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "34" }, { "name": "Thời gian ra chiêu", "value": "thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoạn Côn" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "305", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Mực dây bật hết văn bản thị phi, khuôn phép đo lường nhân quả tự bày tỏ. Gây {@0:伤害包} lên kẻ địch trong phạm vi 5 mét xung quanh,<span style="color:#f9fc00">Kích đảo</span>kẻ địch chưa đỡ đòn, đồng thời thêm trạng thái<span style="color:#FFAE00">“Nhân Quả Định"</span>cho bản thân: Tạo ra khí trường xung quanh bản thân, kẻ địch trong khí trường giảm 20% sát thương chiêu thức, duy trì 15 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 5 mét phạm vi" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoạn Côn" }], "CoolDownTime": 600, "HeightDiff": "5", "HitCount": "10", "DamageCalculate": { "argv": ["492", "S.Thương ngoại công", "395", "1", "1", ""], "n": "0.08125", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_bg3 = {
  skillname,
  name,
  nQuality,
  wuxing,
  skilltype,
  lock,
  Photo,
  power,
  data
};
export {
  Photo,
  data,
  CS_single_bg3 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
