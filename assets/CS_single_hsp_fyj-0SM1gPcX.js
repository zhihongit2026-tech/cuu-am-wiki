const skillname = "Hoa Sơn Phái Tán Thủ";
const name = "Ngự kiếm thuật";
const nQuality = "Võ học giang hồ";
const wuxing = "Nhu";
const skilltype = "Khí chiêu";
const lock = { "LockSrcTime": "1000", "LockTargetTime": "1000" };
const Photo = "icon/skill/hs_fyj.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": 'Khinh công kiếm pháp Hoa Sơn phái:<br>Truyền nội lực vào kiếm đeo, phối hợp với khinh công độc môn, khí tức tương dẫn với mục tiêu, từ đó nhanh chóng tiếp cận mục tiêu.<br>ra chiêu quá trình<span style="color:#f9fc00">Hoàng Bá Thể</span>; Kết thúc nếu chiêu thức bị đỡ đòn, thì không thể di chuyển đến bên cạnh mục tiêu.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "30" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bên Trong Vòng Bán Kính 5 mét Vòng Ngoài Bán Kính 20 mét • Hình Khuyên Khu Vực" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 120, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": "" }];
const CS_single_hsp_fyj = {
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
  CS_single_hsp_fyj as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
