const skillname = "Lạc anh phi hoa kiếm （Cấp độTinh rủ xuống)";
const name = "Kính hoa thủy nguyệt";
const nQuality = "Võ học môn phái";
const wuxing = "Nhu";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "3500", "LockTargetTime": "3500", "LockSrcDist": "3.14", "LockTargetDist": "3", "SrcDodgeTime": "1000", "TargetDodgeTime": "1000", "SrcDodgeDist": "0.53", "TargetDodgeDist": "1.5" };
const Photo = "icon/skill/wx_jz0703.png";
const power = "★☆";
const data = [{ "now": "23800", "sum": 0, "desc": 'Hoa rụng bí kỹ, trạng thái nhu kiếm tuy thưa, trạng thái miên mà không dứt, trạng thái xung kích mục tiêu tạo thành {@0:伤害包}.<br>Khi bản thân tồn tại<span style="color:#FF3030">“Nhưỡng Uế - Khí Dũng"</span>, khi xuất chiêu sẽ ở trạng thái<span style="color:#FF3030">Hồng Bá Thể</span>và sát thương tăng 20%.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "354", "3.5", "9", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": 'Hoa rụng bí kỹ, trạng thái nhu kiếm tuy thưa, trạng thái miên mà không dứt, trạng thái xung kích mục tiêu tạo thành {@0:伤害包}.<br>Khi bản thân tồn tại<span style="color:#FF3030">“Nhưỡng Uế - Khí Dũng"</span>, khi xuất chiêu sẽ ở trạng thái<span style="color:#FF3030">Hồng Bá Thể</span>và sát thương tăng 20%.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "554", "3.5", "9", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": 'Hoa rụng bí kỹ, trạng thái nhu kiếm tuy thưa, trạng thái miên mà không dứt, trạng thái xung kích mục tiêu tạo thành {@0:伤害包}.<br>Khi bản thân tồn tại<span style="color:#FF3030">“Nhưỡng Uế - Khí Dũng"</span>, khi xuất chiêu sẽ ở trạng thái<span style="color:#FF3030">Hồng Bá Thể</span>và sát thương tăng 20%.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Đơn Kiếm" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["493", "S.Thương ngoại công", "798", "3.5", "9", ""], "n": "0.195", "arr": ["MeleePower", "MagicPower"] } }];
const CS_jzqj_lyfh08 = {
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
  CS_jzqj_lyfh08 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
