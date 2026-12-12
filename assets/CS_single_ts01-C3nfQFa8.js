const skillname = "Cân Bằng Tán Thủ";
const name = "Tật lôi chấn ảnh";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "Khí chiêu";
const lock = 0;
const Photo = "icon/skill/cs_single_ts01.png";
const power = "★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'bản thân<span style="color:#FFAE00">Dịch chuyển tức thời</span>đến bên cạnh kẻ địch<span style="color:#f9fc00">Huyễn vựng</span>2 giây, và khiến mục tiêu<span style="color:#f9fc00">chịu sát thương</span>tăng 30%, duy trì 5 giây.<br><span style="color:#FF3030">Không thể sử dụng trong chiến đấu</span>', "consume": [{ "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Trốn Giết Tán Chiêu - Nhất Định Phải Không tại Chiến Đấu Trạng thái" }], "CoolDownTime": 180, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": "" }];
const CS_single_ts01 = {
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
  CS_single_ts01 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
