const skillname = "Tán thủ Tinh Miểu Các";
const name = "Tích tố ngưng hoa";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "1.665 Giây", "cunt": 3, "string": "0.266 Giây, trạng thái0.666 Giây, trạng thái0.733 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_xm3.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Trường An tuyết sau như xuân về, tích tố ngưng hoa liền rạng đông. Vung bút đổ mực, gây ra {@0:伤害包} lên mục tiêu, nếu mục tiêu chưa đỡ đòn thì<span style="color:#f9fc00">Kích vựng</span>1 giây, sau đó vung mực lên mặt mục tiêu, để lại<span style="color:#FFAE00">Mặc Ấn</span>.<span style="color:#FFAE00">Mặc Ấn</span>: Mặt mục tiêu bị in đầy mực, duy trì 1 phút.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "1.667 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "346", "1.7", "3", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Trường An tuyết sau như xuân về, tích tố ngưng hoa liền rạng đông. Vung bút đổ mực, gây ra {@0:伤害包} lên mục tiêu, nếu mục tiêu chưa đỡ đòn thì<span style="color:#f9fc00">Kích vựng</span>2 giây, sau đó vung mực lên mặt mục tiêu, để lại<span style="color:#FFAE00">Mặc Ấn</span>.<span style="color:#FFAE00">Mặc Ấn</span>: Mặt mục tiêu bị in đầy mực, duy trì 1 phút.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "1.667 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "471", "1.7", "3", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Trường An tuyết sau như xuân về, tích tố ngưng hoa liền rạng đông. Vung bút đổ mực, gây ra {@0:伤害包} lên mục tiêu, nếu mục tiêu chưa đỡ đòn thì<span style="color:#f9fc00">Kích vựng</span>3 giây, sau đó vung mực lên mặt mục tiêu, để lại<span style="color:#FFAE00">Mặc Ấn</span>.<span style="color:#FFAE00">Mặc Ấn</span>: Mặt mục tiêu bị in đầy mực, duy trì 1 phút.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "1.667 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 10 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "611", "1.7", "3", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_xm3 = {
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
  CS_single_xm3 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
