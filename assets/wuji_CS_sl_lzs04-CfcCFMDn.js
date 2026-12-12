const skillname = "Niệp hoa công(Cổ Phổ)";
const name = "Tình khuyết （cổ phổ) (Võ kỹ)";
const nQuality = "Thô thiển công phu";
const wuxing = "Thái Cực";
const skilltype = "giá chiêu";
const lock = 0;
const skill_hit = { "sum": "0.333 giây", "cunt": 1, "string": "0.333 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/wuji/239.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": 'Thế phòng ngự, khi đỡ đòn thành công, thêm trạng thái <span style="color:#FFAE00">“Khuyết”</span> lên kẻ tấn công: khi thi triển khinh công, tiêu hao thêm giá trị khinh công, hiệu quả có thể cộng dồn 3 tầng.<br><span style="color:#FF00FF">Truyền Tâm</span>：Mỗi tầng trạng thái <span style="color:#FFAE00">“Khuyết”</span> có thể giảm 10 điểm hóa giải nội công của mục tiêu', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "10" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 0, "desc": 'Thế phòng ngự, khi đỡ đòn thành công, thêm trạng thái <span style="color:#FFAE00">“Khuyết”</span> lên kẻ tấn công: khi thi triển khinh công, tiêu hao thêm giá trị khinh công, hiệu quả có thể cộng dồn 4 tầng.<br><span style="color:#FF00FF">Truyền Tâm</span>：Mỗi tầng trạng thái <span style="color:#FFAE00">“Khuyết”</span> có thể giảm 10 điểm hóa giải nội công của mục tiêu', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "13" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 0, "desc": 'Thế phòng ngự, khi đỡ đòn thành công, thêm trạng thái <span style="color:#FFAE00">“Khuyết”</span> lên kẻ tấn công: khi thi triển khinh công, tiêu hao thêm giá trị khinh công, hiệu quả có thể cộng dồn 5 tầng.<br><span style="color:#FF00FF">Truyền Tâm</span>：Mỗi tầng trạng thái <span style="color:#FFAE00">“Khuyết”</span> có thể giảm 10 điểm hóa giải nội công của mục tiêu', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "16" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }];
const wuji_CS_sl_lzs04 = {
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
  wuji_CS_sl_lzs04 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
