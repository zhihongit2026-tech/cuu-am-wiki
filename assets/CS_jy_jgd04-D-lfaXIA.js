const skillname = "Tật Quỷ Đao";
const name = "Xà bàn quỷ phụ";
const nQuality = "Thô thiển công phu";
const wuxing = "Thái Cực";
const skilltype = "hư chiêu";
const lock = 0;
const Photo = "icon/skill/wx_jy0602.png";
const power = "";
const data = [{ "now": 0, "sum": 0, "desc": "Gây {@0:伤害包}, nếu mục tiêu đang ở trạng thái đỡ đòn, thì phá giải đỡ đòn của mục tiêu, khiến mục tiêu không thể di chuyển, duy trì 3 giây", "consume": [{ "name": "Thời gian ra chiêu", "value": "0.5 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Đao" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đao" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": "" }];
const CS_jy_jgd04 = {
  skillname,
  name,
  nQuality,
  wuxing,
  skilltype,
  lock,
  Photo,
  power,
  data
};
export {
  Photo,
  data,
  CS_jy_jgd04 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
