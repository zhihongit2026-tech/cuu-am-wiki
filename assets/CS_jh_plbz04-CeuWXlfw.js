const skillname = "Phục nguyệt thứ quyết";
const name = "Dĩ tĩnh chế động";
const nQuality = "Thượng thừa công phu";
const wuxing = "Thái Cực";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.466 Giây", "cunt": 1, "string": "0.466 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_jh_plbz04.png";
const power = "★★★☆";
const data = [{ "now": "28550", "sum": 0, "desc": 'Nộ tắc động, động tắc thủ túc bất tĩnh, thêm cho bản thân trạng thái <span style="color:#FFAE00">“Dĩ Tĩnh Chế Động”</span>: Kéo dài 6 giây, khi bộ võ công này xuất chiêu <span style="color:#FF3030">Thực Phá Hư Xuất</span>, <span style="color:#FF3030">Hư Phá Thực Xuất</span>, đều sẽ <span style="color:#f9fc00">Điểm Huyệt</span> kẻ địch xung quanh bản thân 1 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "8" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Thích" }], "CoolDownTime": 24, "HitCount": "1", "DamageCalculate": "" }, { "now": "28550", "sum": 28550, "desc": 'Nộ tắc động, động tắc thủ túc bất tĩnh, thêm cho bản thân trạng thái <span style="color:#FFAE00">“Dĩ Tĩnh Chế Động”</span>: Kéo dài 8 giây, khi bộ võ công này xuất chiêu <span style="color:#FF3030">Thực Phá Hư Xuất</span>, <span style="color:#FF3030">Hư Phá Thực Xuất</span>, đều sẽ <span style="color:#f9fc00">Điểm Huyệt</span> kẻ địch xung quanh bản thân 1 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "11" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Thích" }], "CoolDownTime": 22, "HitCount": "1", "DamageCalculate": "" }, { "now": "28550", "sum": 57100, "desc": 'Nộ tắc động, động tắc thủ túc bất tĩnh, thêm cho bản thân trạng thái <span style="color:#FFAE00">“Dĩ Tĩnh Chế Động”</span>: Kéo dài 10 giây, khi bộ võ công này xuất chiêu <span style="color:#FF3030">Thực Phá Hư Xuất</span>, <span style="color:#FF3030">Hư Phá Thực Xuất</span>, đều sẽ <span style="color:#f9fc00">Điểm Huyệt</span> kẻ địch xung quanh bản thân 1 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "15" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Thích" }], "CoolDownTime": 20, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 85650, "desc": 'Nộ tắc động, động tắc thủ túc bất tĩnh, thêm cho bản thân trạng thái <span style="color:#FFAE00">“Dĩ Tĩnh Chế Động”</span>: Kéo dài 12 giây, khi bộ võ công này xuất chiêu <span style="color:#FF3030">Thực Phá Hư Xuất</span>, <span style="color:#FF3030">Hư Phá Thực Xuất</span>, đều sẽ <span style="color:#f9fc00">Điểm Huyệt</span> kẻ địch xung quanh bản thân 1 giây.', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "19" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Song Thích" }], "CoolDownTime": 18, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_plbz04 = {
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
  CS_jh_plbz04 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
