const skillname = "Tán thủ Thần Cơ Doanh";
const name = "Lôi đình hãm trận sát";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "0.5 Giây", "cunt": 1, "string": "0.5 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_cfh.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Xông pha chiến đấu,thẳng tiến không lùi! Thổi kèn lệnh,thêm cho bản thân và tối đa 10 đồng đội xung quanh 10m hiệu quả<span style="color:#FFAE00">Lôi đình hãm trận sát</span>: Tăng<span style="color:#f9fc00">>tốc độ di chuyển 50%</span>duy trì 10s.Trong thời gian hiệu quả duy trì,miễn dịch với hạn chế di chuyển.<br>(Người chơi chịu ảnh hưởng của Lôi Đình Hãm Trận Sát trong 10 phút không thể nhận lại Lôi Đình Hãm Trận Sát)<br>Đánh địch sẽ tiêu hao<span style="color:#FFAE00">Lôi đình hãm trận sát</span>và giúp bản thân công kích lần sau<span style="color:#FFAE00">tăng trong 3 giây sau khi thu chiêu sát thương</span>25%', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "23" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Xông pha chiến đấu,thẳng tiến không lùi! Thổi kèn lệnh,thêm cho bản thân và tối đa 10 đồng đội xung quanh 10m hiệu quả<span style="color:#FFAE00">Lôi đình hãm trận sát</span>: Tăng<span style="color:#f9fc00">>tốc độ di chuyển 50%</span>duy trì 12s.Trong thời gian hiệu quả duy trì,miễn dịch hạn chế di chuyển.<br>(Người chơi chịu ảnh hưởng của Lôi Đình Hãm Trận Sát trong 10 phút không thể nhận lại Lôi Đình Hãm Trận Sát)<br>Đánh địch sẽ tiêu hao<span style="color:#FFAE00">Lôi đình hãm trận sát</span>và giúp bản thân công kích lần sau<span style="color:#FFAE00">tăng trong 3 giây sau khi thu chiêu sát thương</span>25%', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "33" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Xông pha chiến đấu,thẳng tiến không lùi! Thổi kèn lệnh,thêm cho bản thân và tối đa 10 đồng đội xung quanh 10m hiệu quả<span style="color:#FFAE00">Lôi đình hãm trận sát</span>: Tăng<span style="color:#f9fc00">>tốc độ di chuyển 50%</span>duy trì 15s.Trong thời gian hiệu quả duy trì,miễn dịch với hạn chế di chuyển.<br>(Người chơi chịu ảnh hưởng của Lôi Đình Hãm Trận Sát trong 10 phút không thể nhận lại Lôi Đình Hãm Trận Sát)<br>Đánh địch sẽ tiêu hao<span style="color:#FFAE00">Lôi đình hãm trận sát</span>và giúp bản thân công kích lần sau<span style="color:#FFAE00">tăng trong 3 giây sau khi thu chiêu sát thương</span>25%', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }];
const CS_single_cfh = {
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
  CS_single_cfh as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
