const skillname = "Thái tổ trường quyền （Cấp độTinh rủ xuống)";
const name = "Hư bộ đoạn trửu";
const nQuality = "Võ học môn phái";
const wuxing = "Cương";
const skilltype = "Hư chiêu";
const lock = { "LockSrcTime": "3300", "LockTargetTime": "3300", "LockSrcDist": "2.33", "LockTargetDist": "1.5" };
const Photo = "icon/skill/wx_sl0102.png";
const power = "★★☆";
const data = [{ "now": "23800", "sum": 0, "desc": 'Múa may thân hình, quật ngã kẻ địch và gây ra {@0:伤害包} lên mục tiêu；<br>Kẻ địch nếu cố ý đỡ đòn sẽ bị quật ngã thảm hơn (chịu thêm sát thương cương).<br>Chín Âm Chí Cẩm Tú Giang Sơn Hoàn Thành tầm xa rồi, trạng thái Thiếu Lâm Tông Phái Đệ Tử Dùnglúc ：Phá vỡ Phòng •đồng thời cho mục tiêu tăng thêm<span style="color:#FFAE00"> Không Môn</span>：5 Giây bên trongra chiêu Sẽ<span style="color:#f9fc00">ngã</span>', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "20" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "100", "1.8", "3", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "68900", "sum": 23800, "desc": 'Múa may thân hình, quật ngã kẻ địch và gây ra {@0:伤害包} lên mục tiêu；<br>Kẻ địch nếu cố ý đỡ đòn sẽ bị quật ngã thảm hơn (chịu thêm sát thương cương).<br>Chín Âm Chí Cẩm Tú Giang Sơn Hoàn Thành tầm xa rồi, trạng thái Thiếu Lâm Tông Phái Đệ Tử Dùnglúc ：Phá vỡ Phòng •đồng thời cho mục tiêu tăng thêm<span style="color:#FFAE00"> Không Môn</span>：5 Giây bên trongra chiêu Sẽ<span style="color:#f9fc00">ngã</span>', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "36" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "156", "1.8", "3", ""], "n": "0.3", "arr": ["MeleePower"] } }, { "now": "164050", "sum": 92700, "desc": 'Múa may thân hình, quật ngã kẻ địch và gây ra {@0:伤害包} lên mục tiêu；<br>Kẻ địch nếu cố ý đỡ đòn sẽ bị quật ngã thảm hơn (chịu thêm sát thương cương).<br>Chín Âm Chí Cẩm Tú Giang Sơn Hoàn Thành tầm xa rồi, trạng thái Thiếu Lâm Tông Phái Đệ Tử Dùnglúc ：Phá vỡ Phòng •đồng thời cho mục tiêu tăng thêm<span style="color:#FFAE00"> Không Môn</span>：5 Giây bên trongra chiêu Sẽ<span style="color:#f9fc00">ngã</span>', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "53" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 3 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 10, "HeightDiff": "3", "HitCount": "1", "DamageCalculate": { "argv": ["237", "S.Thương ngoại công", "224", "1.8", "3", ""], "n": "0.3", "arr": ["MeleePower"] } }];
const CS_slqj_djgq04 = {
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
  CS_slqj_djgq04 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
