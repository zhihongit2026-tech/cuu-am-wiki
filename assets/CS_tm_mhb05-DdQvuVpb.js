const skillname = "Mê Hồn Tiêu";
const name = "Du ti thôi hồn";
const nQuality = "Nhập môn công phu";
const wuxing = "Thái Cực";
const skilltype = "giá chiêu";
const lock = 0;
const skill_hit = { "sum": "0.566 Giây", "cunt": 1, "string": "0.566 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/wx_tm_mhb01.png";
const power = "★☆";
const data = [{ "now": "23800", "sum": 0, "desc": "Thế thủ phòng ngự, mỗi lần đỡ đòn thành công sẽ khéo léo mượn lực đối phương: tăng 30% tốc độ di chuyển, duy trì 30 giây.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "3" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Ám Khí" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }, { "now": "68900", "sum": 23800, "desc": "Thế thủ phòng ngự, mỗi lần đỡ đòn thành công sẽ khéo léo mượn lực đối phương: tăng 35% tốc độ di chuyển, duy trì 30 giây.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "7" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Ám Khí" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }, { "now": "164050", "sum": 92700, "desc": "Thế thủ phòng ngự, mỗi lần đỡ đòn thành công sẽ khéo léo mượn lực đối phương: tăng 40% tốc độ di chuyển, duy trì 30 giây.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "10" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Ám Khí" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }, { "now": "290500", "sum": 256750, "desc": "Thế thủ phòng ngự, mỗi lần đỡ đòn thành công sẽ khéo léo mượn lực đối phương: tăng 45% tốc độ di chuyển, duy trì 30 giây.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "14" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Ám Khí" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 547250, "desc": "Thế thủ phòng ngự, mỗi lần đỡ đòn thành công sẽ khéo léo mượn lực đối phương: tăng 50% tốc độ di chuyển, duy trì 30 giây.", "consume": [{ "name": "Tiêu hao Nội Lực", "value": "18" }, { "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Chỉ định mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Ám Khí" }], "CoolDownTime": 1, "HitCount": "1", "DamageCalculate": "" }];
const CS_tm_mhb05 = {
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
  CS_tm_mhb05 as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
