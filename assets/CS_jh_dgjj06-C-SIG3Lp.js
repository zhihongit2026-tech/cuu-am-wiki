const skillname = "Độc Cô Cửu Kiếm";
const name = "Dẫn tác thiết mặc";
const nQuality = "Võ học tuyệt thế";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "1233", "LockTargetTime": "1233", "LockSrcDist": "4.55", "LockTargetDist": "5" };
const skill_hit = { "sum": "1.232 giây", "cunt": 4, "string": "0.5 Giây, trạng thái0.166 Giây, trạng thái0.2 giây, hiệu quả0.366 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_dgjj06.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#9932CD">-Tàn Hồng Quán Nhật, Quy Điểu Đầu Lâm-</span><br>Phi Thân Lưu Huỳnh, Kiếm Điểm Giang Sơn, Kiếm Khí tung bay gây ra {@0:伤害包} cho mục tiêulên mục tiêu；<br>Nếu mục tiêu đang thi triển chiêu thức hệ Phi Trảo, thì khiến họ vào trạng thái<span style="color:#FFAE00">“Phá Tác"</span>: Giới hạn sử dụng chiêu thức hệ Phi Trảo, trạng thái duy trì 5 giâylên mục tiêu；<br>Chiêu thức<span style="color:#f9fc00">Cuồng Phóng Bất Ky</span>: Bản thân bị chiêu thức hệ Phi Trảo khóa, vẫn có thể xuất chiêu.', "consume": [{ "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Đơn Kiếm, trạng tháibản thân Không mục tiêu đang tồn tại trạng tháiKích phi、Kích đảo、đánh bật• Khóa buff, trạng thái Không Cách Nào tạiHôn mê/phong chiêuLúcDùng— Độc Cô Cửu Kiếm" }], "CoolDownTime": 8, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "383", "1.2", "4", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_dgjj06 = {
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
  CS_jh_dgjj06 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
