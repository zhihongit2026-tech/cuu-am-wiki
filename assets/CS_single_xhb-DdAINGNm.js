const skillname = "Niệm La Bá tán thủ";
const name = "Tiêu hồn phiêu";
const nQuality = "Võ học giang hồ";
const wuxing = "Âm";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.466 Giây", "cunt": 1, "string": "0.466 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_xhb.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Mị ma chúng sinh, thực cốt tiêu hồn. Bí pháp độc môn của Niệm La Bá, đánh trúng đối thủ, khiến mục tiêu tinh khí thoát ra gây ra {@0:伤害包}; Kết thúc<br>Và thêm hiệu ứng<span style="color:#FF3030">Tiêu Hồn</span>: Mỗi giây trộm 2% khí huyết và nội lực hiện tại của đối thủ, duy trì 8 giây (Tiêu Hồn chỉ có hiệu lực với người chơi, không gây tử vong).', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.467 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Phi Tiêu" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["251", "S.Thương ngoại công", "204", "1", "1", ""], "n": "0.25", "arr": ["ShotPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Mị ma chúng sinh, thực cốt tiêu hồn. Bí pháp độc môn của Niệm La Bá, đánh trúng đối thủ, khiến mục tiêu tinh khí thoát ra gây ra {@0:伤害包}; Kết thúc<br>Và thêm hiệu ứng<span style="color:#FF3030">Tiêu Hồn</span>: Mỗi giây trộm 2% khí huyết và nội lực hiện tại của đối thủ, duy trì 10 giây (Tiêu Hồn chỉ có hiệu lực với người chơi, không gây tử vong).', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.467 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Phi Tiêu" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["251", "S.Thương ngoại công", "277", "1", "1", ""], "n": "0.25", "arr": ["ShotPower"] } }, { "now": 0, "sum": 350900, "desc": 'Mị ma chúng sinh, thực cốt tiêu hồn. Bí pháp độc môn của Niệm La Bá, đánh trúng đối thủ, khiến mục tiêu tinh khí thoát ra gây ra {@0:伤害包}; Kết thúc<br>Và thêm hiệu ứng<span style="color:#FF3030">Tiêu Hồn</span>: Mỗi giây trộm 2% khí huyết và nội lực hiện tại của đối thủ, duy trì 12 giây (Tiêu Hồn chỉ có hiệu lực với người chơi, không gây tử vong).', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.467 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Phi Tiêu" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["251", "S.Thương ngoại công", "360", "1", "1", ""], "n": "0.25", "arr": ["ShotPower"] } }];
const CS_single_xhb = {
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
  CS_single_xhb as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
