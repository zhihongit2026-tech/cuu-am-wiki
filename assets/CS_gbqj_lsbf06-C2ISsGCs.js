const skillname = "Linh xà bổng pháp （Cấp độTinh rủ xuống)";
const name = "Phong thỉ trường xà";
const nQuality = "Võ học môn phái";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "3567", "LockTargetTime": "3567", "LockSrcDist": "6.95", "LockTargetDist": "8.79", "SrcDodgeTime": "2233", "TargetDodgeTime": "2233", "SrcDodgeDist": "3.02", "TargetDodgeDist": "4.2" };
const Photo = "icon/skill/wx_jh_lszf07.png";
const power = "★☆";
const data = [{ "now": "23800", "sum": 0, "desc": 'Linh Xà dạo bước, hình dạng khó lường, ảo hóa liên kích gây {@0:伤害包} lên mục tiêu đồng thời lan sát thương cho mục tiêu xung quanh; Kết thúc mục tiêu trúng<span style="color:#FFAE00">“Linh Xà Kỳ Độc"</span>chịu sát thương nặng hơn<br>Khi bản thân tồn tại<span style="color:#FF3030">“Nhưỡng Uế - Khí Dũng"</span>, khi xuất chiêu sẽ ở trạng thái<span style="color:#FF3030">Hồng Bá Thể</span>và sát thương tăng 20%.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoạn Côn" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "466", "4.6", "11", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": 'Linh Xà dạo bước, hình dạng khó lường, ảo hóa liên kích gây {@0:伤害包} lên mục tiêu đồng thời lan sát thương cho mục tiêu xung quanh; Kết thúc mục tiêu trúng<span style="color:#FFAE00">“Linh Xà Kỳ Độc"</span>chịu sát thương nặng hơn<br>Khi bản thân tồn tại<span style="color:#FF3030">“Nhưỡng Uế - Khí Dũng"</span>, khi xuất chiêu sẽ ở trạng thái<span style="color:#FF3030">Hồng Bá Thể</span>và sát thương tăng 20%.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoạn Côn" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "728", "4.6", "11", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": 'Linh Xà dạo bước, hình dạng khó lường, ảo hóa liên kích gây {@0:伤害包} lên mục tiêu đồng thời lan sát thương cho mục tiêu xung quanh; Kết thúc mục tiêu trúng<span style="color:#FFAE00">“Linh Xà Kỳ Độc"</span>chịu sát thương nặng hơn<br>Khi bản thân tồn tại<span style="color:#FF3030">“Nhưỡng Uế - Khí Dũng"</span>, khi xuất chiêu sẽ ở trạng thái<span style="color:#FF3030">Hồng Bá Thể</span>và sát thương tăng 20%.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đoạn Côn" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "1049", "4.6", "11", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }];
const CS_gbqj_lsbf06 = {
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
  CS_gbqj_lsbf06 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
