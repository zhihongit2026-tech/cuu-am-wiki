const skillname = "Thần Thủy Cung Tán Thủ";
const name = "Mạc triêm y";
const nQuality = "Võ học giang hồ";
const wuxing = "Âm";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "1.133 giây", "cunt": 1, "string": "1.133 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_mzy.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Khuyên chàng chớ khinh nhờn thần nữ thục, khuyên chàng chớ dính y phục thướt tha. Xoay người vòng bước, vuốt tóc đẩy chưởng, bản thân nhận 10 tầng trạng thái<span style="color:#FFAE00">“Mạc Chiêm Y"</span>（Cấp độ: Khi chịu tấn công, xóa 1 tầng trạng thái<span style="color:#FFAE00">“Mạc Chiêm Y"</span>của bản thân, và thêm<span style="color:#FFAE00">“Thủy Độc"</span>, trạng thái<span style="color:#FFAE00">“Thủy Độc"</span>cộng dồn đến 10 tầng, có thể khiến kẻ địch<span style="color:#f9fc00">Hôn mê</span>2 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "23" }, { "name": "Thời gian ra chiêu", "value": "1.133 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Khuyên chàng chớ khinh nhờn thần nữ thục, khuyên chàng chớ dính y phục thướt tha. Xoay người vòng bước, vuốt tóc đẩy chưởng, bản thân nhận 16 tầng trạng thái<span style="color:#FFAE00">“Mạc Chiêm Y"</span>（Cấp độ: Khi chịu tấn công, xóa 1 tầng trạng thái<span style="color:#FFAE00">“Mạc Chiêm Y"</span>của bản thân, và thêm<span style="color:#FFAE00">“Thủy Độc"</span>, trạng thái<span style="color:#FFAE00">“Thủy Độc"</span>cộng dồn đến 8 tầng, có thể khiến kẻ địch<span style="color:#f9fc00">Hôn mê</span>2 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "33" }, { "name": "Thời gian ra chiêu", "value": "1.133 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Khuyên chàng chớ khinh nhờn thần nữ thục, khuyên chàng chớ dính y phục thướt tha. Xoay người vòng bước, vuốt tóc đẩy chưởng, bản thân nhận 18 tầng trạng thái<span style="color:#FFAE00">“Mạc Chiêm Y"</span>（Cấp độ: Khi chịu tấn công, xóa 1 tầng trạng thái<span style="color:#FFAE00">“Mạc Chiêm Y"</span>của bản thân, và thêm<span style="color:#FFAE00">“Thủy Độc"</span>, trạng thái<span style="color:#FFAE00">“Thủy Độc"</span>cộng dồn đến 6 tầng, có thể khiến kẻ địch<span style="color:#f9fc00">Hôn mê</span>2 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "1.133 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HitCount": "1", "DamageCalculate": "" }];
const CS_single_mzy = {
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
  CS_single_mzy as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
