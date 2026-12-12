const skillname = "Thái tổ trường quyền （Cấp độTinh rủ xuống)";
const name = "Lạc bộ bàn hoa";
const nQuality = "Võ học môn phái";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = { "LockSrcTime": "4100", "LockTargetTime": "4100", "LockSrcDist": "4.73", "LockTargetDist": "4.68", "SrcDodgeTime": "1100", "TargetDodgeTime": "1100", "SrcDodgeDist": "2.6", "TargetDodgeDist": "2.1" };
const Photo = "icon/skill/wx_sl0402.png";
const power = "★★★☆";
const data = [{ "now": "23800", "sum": 0, "desc": 'Bộ pháp vững vàng, ra chiêu nhanh mạnh, gây cho mục tiêu {@0:伤害包} đồng thời sát thương bắn toé cho mục tiêu xung quanh.<br>Khi bản thân tồn tại<span style="color:#FF3030">“Nhưỡng Uế - Khí Dũng"</span>, khi xuất chiêu sẽ ở trạng thái<span style="color:#FF3030">Hồng Bá Thể</span>và sát thương tăng 20%.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["489", "S.Thương ngoại công", "473", "4.1", "8", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }, { "now": "68900", "sum": 23800, "desc": 'Bộ pháp vững vàng, ra chiêu nhanh mạnh, gây cho mục tiêu {@0:伤害包} đồng thời sát thương bắn toé cho mục tiêu xung quanh.<br>Khi bản thân tồn tại<span style="color:#FF3030">“Nhưỡng Uế - Khí Dũng"</span>, khi xuất chiêu sẽ ở trạng thái<span style="color:#FF3030">Hồng Bá Thể</span>và sát thương tăng 20%.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["489", "S.Thương ngoại công", "729", "4.1", "8", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }, { "now": "164050", "sum": 92700, "desc": 'Bộ pháp vững vàng, ra chiêu nhanh mạnh, gây cho mục tiêu {@0:伤害包} đồng thời sát thương bắn toé cho mục tiêu xung quanh.<br>Khi bản thân tồn tại<span style="color:#FF3030">“Nhưỡng Uế - Khí Dũng"</span>, khi xuất chiêu sẽ ở trạng thái<span style="color:#FF3030">Hồng Bá Thể</span>và sát thương tăng 20%.', "consume": [{ "name": "Tiêu haonộ khí", "value": "50" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["489", "S.Thương ngoại công", "1064", "4.1", "8", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }];
const CS_slqj_djgq06 = {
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
  CS_slqj_djgq06 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
