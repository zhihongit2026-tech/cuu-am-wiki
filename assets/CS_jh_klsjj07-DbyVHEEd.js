const skillname = "Húc Nhật Kiếm Pháp";
const name = "Viêm tịch";
const nQuality = "Thượng thừa công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "1.3 giây", "cunt": 1, "string": "1.3 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_klsjj07.png";
const power = "★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Kiếm lặng không tiếng, hóa khí không dấu vết.Kiếm ý ẩn chứa trong cơ thể, giúp bản thân nhận được <span style="color:#FFAE00">“Viêm Tịch”</span>：trong 8 giây liên tục dùng <span style="color:#FFAE00">“Viêm Tịch Chân Khí”</span> tấn công kẻ địch trong phạm vi 5 mét xung quanh, khiến chúng <span style="color:#f9fc00">không thể dùng khinh công</span>.Đồng thời <span style="color:#f9fc00">tỷ lệ trúng đòn nội ngoại công</span> của bản thân được tăng cao.<br>Thi triển chiêu thức thành công, sẽ nhận được 15 điểm Nộ, trạng thái <span style="color:#FFAE00">“Viêm Tịch”</span> được điều chỉnh thành：trong 8 giây, kẻ địch bị ngã trong phạm vi 5 mét xung quanh sẽ bị đánh ngã lần nữa (chỉ đánh ngã một lần trong 8 giây), và sát thương bản thân nhận phải giảm 30%；nếu bản thân có trạng thái <span style="color:#FFAE00">"Hồi Long"</span>, có thể thi triển trên không, dịch chuyển đến bên cạnh mục tiêu, đánh bay mục tiêu chưa đỡ đòn, đồng thời bản thân có thể nhận được trạng thái <span style="color:#FFAE00">“Viêm Ý”</span>：sát thương nhận phải giảm 30%, duy trì 8 giây (Để kích hoạt hiệu ứng này cần trò chuyện với <span style="color:#FFAE00">Vu Sa Kỳ (77,-124) tại Sơn Quỷ Địa Quật sâu trong Vu Khư Tông Phái</span> để nhận hiệu ứng <span style="color:#FFAE00">"Cân Kinh Thuế Võ"</span> mới có hiệu lực)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "13" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 30, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_klsjj07 = {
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
  CS_jh_klsjj07 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
