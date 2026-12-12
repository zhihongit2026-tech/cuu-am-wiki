const skillname = "Huyết Đao Môn Tán Thủ";
const name = "Đao bỉnh quan huyết";
const nQuality = "Võ học giang hồ";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.466 Giây", "cunt": 1, "string": "0.466 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_dbgx.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Vung đao thẳng, máu tà khí, bạch cốt chiêu hồn táng, đao khí bắn tung tóe gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Chiêu thức đánh trúng mục tiêu chưa đỡ đòn thêm<span style="color:#FF3030">Táng Huyết</span>: Trong 10 giây liên tục mất lượng lớn khí huyết (10% khí huyết tối đa),<span style="color:#f9fc00">Giảm tốc</span>20%.<br>(<span style="color:#FF3030">Táng Huyết</span>chỉ có hiệu lực với người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "204", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Vung đao thẳng, máu tà khí, bạch cốt chiêu hồn táng, đao khí bắn tung tóe gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Chiêu thức đánh trúng mục tiêu chưa đỡ đòn thêm<span style="color:#FF3030">Táng Huyết</span>: Trong 10 giây liên tục mất lượng lớn khí huyết (12% khí huyết tối đa),<span style="color:#f9fc00">Giảm tốc</span>20%.<br>(<span style="color:#FF3030">Táng Huyết</span>chỉ có hiệu lực với người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "277", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Vung đao thẳng, máu tà khí, bạch cốt chiêu hồn táng, đao khí bắn tung tóe gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Chiêu thức đánh trúng mục tiêu chưa đỡ đòn thêm<span style="color:#FF3030">Táng Huyết</span>: Trong 10 giây liên tục mất lượng lớn khí huyết (15% khí huyết tối đa),<span style="color:#f9fc00">Giảm tốc</span>20%.<br>(<span style="color:#FF3030">Táng Huyết</span>chỉ có hiệu lực với người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.thêm 1 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "360", "1", "1", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_dbgx = {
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
  CS_single_dbgx as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
