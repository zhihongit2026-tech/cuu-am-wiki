const skillname = "Giang Hồ Tán Thủ";
const name = "Thần hành bách biến";
const nQuality = "Cổ phổ";
const wuxing = "Thái Cực";
const skilltype = "Khí chiêu";
const lock = 0;
const Photo = "icon/skill/qg_jz_006.png";
const power = "★★★★★★★★★★☆";
const data = [{ "now": 0, "sum": 0, "desc": 'Tiêu hao khinh công:<span style="color:#f9fc00">100</span><br/>Lần tiếp theo sử dụng 【Dã Cầu Quyền】 sẽ phối hợp với 【Thần Hành Bách Biến】 cùng phát động (có thể cộng dồn tối đa 10 lần): Không còn Tiêu hao Nộ khí và Nội Lực, gây sát thương lên kẻ địch trong phạm vi chỉ định (tối đa mười mục tiêu), và tăng cường hiệu ứng gốc<br/><span style="color:#f9fc00">【Dã Cầu Quyền · Nhất】</span>: Sát thương gây ra tăng 20%<br/><span style="color:#f9fc00">【Dã Cầu Quyền · Nhị】</span>: Điểm huyệt kẻ địch, sau khi Thần Hành Bách Biến quay về vị trí cũ, hất tung tất cả kẻ địch bị điểm huyệt<br/><span style="color:#f9fc00">【Dã Cầu Quyền · Tam】</span>: Hồi phục khí huyết cho bản thân (giá trị hồi phục bằng sát thương chiêu thức)<br/><span style="color:#f9fc00">【Dã Cầu Quyền · Tứ】</span>: Không bị thực chiêu khắc chế, nếu phá vỡ đỡ đòn mục tiêu, kéo dài thời gian không thể đỡ đòn lên 10 giây<br/>', "consume": [{ "name": "Thời gian ra chiêu", "value": "0 s" }, { "name": "Phạm Vi Mục Tiêu", "value": "Không Phải Viễn Trình, trạng thái Lấy Mình Vì mục tiêu" }, { "name": "Tác Dụng Phạm Vi", "value": "Không Phải Phạm Vi Kỹ Năng Vẻn Vẹn Ảnh Hưởng Tác Dụng mục tiêu" }, { "name": "Dùng Hạn Chế", "value": "Lăng Ba Vi Bộ Dùng Hạn Chế - Phán Đoán Khinh công Giá Trị PhảI Chăng Thỏa Mãn" }], "CoolDownTime": 5, "HitCount": "1", "DamageCalculate": "" }];
const CS_jh_lbwb02 = {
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
  CS_jh_lbwb02 as default,
  lock,
  nQuality,
  name,
  power,
  skillname,
  skilltype,
  wuxing
};
