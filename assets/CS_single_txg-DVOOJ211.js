const skillname = "Tán thủ Ngũ Tiên Giáo";
const name = "Đồng Tâm Cổ";
const nQuality = "Võ học giang hồ";
const wuxing = "Thái Cực";
const skilltype = "Khí chiêu";
const lock = 0;
const skill_hit = { "sum": "0.3 giây", "cunt": 1, "string": "0.3 giây( Chỉ Cung CấP Tham Khảo )" };
const Photo = "icon/skill/cs_single_txg1.png";
const power = "★★☆";
const data = [{ "now": "133200", "sum": 0, "desc": 'Thế nhân đều sợ vật đứt ruột, không thấy độc nhất ở lòng người! Phóng ra Đồng Tâm Cổ Trùng, thêm trạng thái<span style="color:#FFAE00">Đồng Tâm Cổ</span>cho mục tiêu chưa đỡ đòn, kết nối với người thi triển, sử dụng lên kẻ địch sẽ liên tục<span style="color:#FF3030">hấp thụ khí huyết</span>thêm cho bản thân, sử dụng lên đồng đội bản thân sẽ liên tục mất khí huyết<span style="color:#FF3030">truyền máu</span>cho mục tiêu, lượng hút máu và truyền máu là 1% khí huyết tối đa của bản thân, hiệu ứng duy trì 5 giây. (Chỉ có thể dùng lên người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "22" }, { "name": "Thời gian ra chiêu", "value": "1.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": "" }, { "now": "217700", "sum": 133200, "desc": 'Thế nhân đều sợ vật đứt ruột, không thấy độc nhất ở lòng người! Phóng ra Đồng Tâm Cổ Trùng, thêm trạng thái<span style="color:#FFAE00">Đồng Tâm Cổ</span>cho mục tiêu chưa đỡ đòn, kết nối với người thi triển, sử dụng lên kẻ địch sẽ liên tục<span style="color:#FF3030">hấp thụ khí huyết</span>thêm cho bản thân, sử dụng lên đồng đội bản thân sẽ liên tục mất khí huyết<span style="color:#FF3030">truyền máu</span>cho mục tiêu, lượng hút máu và truyền máu là 1% khí huyết tối đa của bản thân, hiệu ứng duy trì 7 giây. (Chỉ có thể dùng lên người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "33" }, { "name": "Thời gian ra chiêu", "value": "1.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": "" }, { "now": 0, "sum": 350900, "desc": 'Thế nhân đều sợ vật đứt ruột, không thấy độc nhất ở lòng người! Phóng ra Đồng Tâm Cổ Trùng, thêm trạng thái<span style="color:#FFAE00">Đồng Tâm Cổ</span>cho mục tiêu chưa đỡ đòn, kết nối với người thi triển, sử dụng lên kẻ địch sẽ liên tục<span style="color:#FF3030">hấp thụ khí huyết</span>thêm cho bản thân, sử dụng lên đồng đội bản thân sẽ liên tục mất khí huyết<span style="color:#FF3030">truyền máu</span>cho mục tiêu, lượng hút máu và truyền máu là 1% khí huyết tối đa của bản thân, hiệu ứng duy trì 10 giây. (Chỉ có thể dùng lên người chơi)', "consume": [{ "name": "Tiêu hao Nội Lực", "value": "45" }, { "name": "Thời gian ra chiêu", "value": "1.2 giây" }, { "name": "Phạm Vi Mục Tiêu", "value": "Phạm vi 20 mét lấy bản thân làm trung tâm." }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }], "CoolDownTime": 600, "HeightDiff": "20", "HitCount": "1", "DamageCalculate": "" }];
const CS_single_txg = {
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
  CS_single_txg as default,
  lock,
  nQuality,
  name,
  power,
  skill_hit,
  skillname,
  skilltype,
  wuxing
};
