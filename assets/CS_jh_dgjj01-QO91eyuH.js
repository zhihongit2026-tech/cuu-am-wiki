const skillname = "Độc Cô Cửu Kiếm";
const name = "Vô ngã vô tương";
const nQuality = "Võ học tuyệt thế";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "2833", "LockTargetTime": "2833", "LockSrcDist": "0", "LockTargetDist": "0" };
const skill_hit = { "sum": "2.832 giây", "cunt": 5, "string": "0.533 giây, trạng thái0.266 Giây, trạng thái0.6 Giây, trạng thái0.2 giây, hiệu quả1.233 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_dgjj01.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": '<span style="color:#9932CD">-Vạn Biến Vô Biến, Vô Chiêu Vô Kiếm-</span><br>Khi thi triển trên mặt đất, lập tức phá công, khi thi triển trên không, không linh tiêu diêu, gây ra {@0:伤害包} cho mục tiêulên mục tiêu；<br>Đồng thời khiến mục tiêu vào trạng thái<span style="color:#FFAE00">“Sơ Hở"</span>: Mưu toan thi triển chiêu thức tất sẽ bị phản phệ sát thương, và làm mới thời gian trạng thái, trạng thái duy trì 3 giây.<br>Chiêu thức<span style="color:#f9fc00">Cuồng Phóng Bất Ky</span>: Bản thân bị khóa hoặc bị thêm Cứng Ngắc, vẫn có thể xuất chiêu.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Nhất Định Phải Dùng Đơn Kiếm, trạng tháibản thân Không mục tiêu đang tồn tại trạng tháiKích phi、Kích đảo、đánh bật• Khóa buff, trạng thái Không Cách Nào tạiHôn mê/phong chiêuLúcDùng— Độc Cô Cửu Kiếm" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "893", "2.8", "5", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jh_dgjj01 = {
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
  CS_jh_dgjj01 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
