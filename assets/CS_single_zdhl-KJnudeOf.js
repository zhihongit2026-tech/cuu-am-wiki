const skillname = "Trường Phong Tiêu Cục Tán Thủ";
const name = "Thương tảo hoàng long";
const nQuality = "Võ học giang hồ";
const wuxing = "Cương";
const skilltype = "thực chiêu";
const lock = 0;
const skill_hit = { "sum": "0.066 Giây", "cunt": 1, "string": "0.066 Giây ( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_zdhl.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Tan xương nát thịt cuối cùng không hối hận, thề phá Hoàng Long định giang sơn. Một lòng không lùi, xung phong về phía kẻ địch, gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Đánh trúng mục tiêu chưa đỡ đòn, khiến mục tiêu<span style="color:#f9fc00">Huyễn vựng</span>2 giây.<br>（Cấp độTrang bị Trường Thương phát huy 100% uy lực chiêu thức, trang bị Trường Côn chỉ phát huy 70% uy lực chiêu thức)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "46" }, { "name": "Thời gian ra chiêu", "value": "0.067 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "1", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "204", "1", "1", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }, { "now": "217700", "sum": 133200, "desc": 'Tan xương nát thịt cuối cùng không hối hận, thề phá Hoàng Long định giang sơn. Một lòng không lùi, xung phong về phía kẻ địch, gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Đánh trúng mục tiêu chưa đỡ đòn, khiến mục tiêu<span style="color:#f9fc00">Huyễn vựng</span>2 giây.<br>（Cấp độTrang bị Trường Thương phát huy 100% uy lực chiêu thức, trang bị Trường Côn chỉ phát huy 70% uy lực chiêu thức)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "67" }, { "name": "Thời gian ra chiêu", "value": "0.067 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "1", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "277", "1", "1", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }, { "now": 0, "sum": 350900, "desc": 'Tan xương nát thịt cuối cùng không hối hận, thề phá Hoàng Long định giang sơn. Một lòng không lùi, xung phong về phía kẻ địch, gây ra {@0:伤害包} lên mục tiêu; Kết thúc<br>Đánh trúng mục tiêu chưa đỡ đòn, khiến mục tiêu<span style="color:#f9fc00">Huyễn vựng</span>2 giây.<br>（Cấp độTrang bị Trường Thương phát huy 100% uy lực chiêu thức, trang bị Trường Côn chỉ phát huy 70% uy lực chiêu thức)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "90" }, { "name": "Thời gian ra chiêu", "value": "0.067 Giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Lấy Mình Làm Tâm Điểm Bán Kính 15 mét phạm vi" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Cần dùng Trường Côn" }], "CoolDownTime": 600, "HeightDiff": "15", "HitCount": "1", "DamageCalculate": { "argv": ["491", "S.Thương ngoại công", "360", "1", "1", ""], "n": "0.3", "arr": ["MeleePower", "MagicPower"] } }];
const CS_single_zdhl = {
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
  CS_single_zdhl as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
