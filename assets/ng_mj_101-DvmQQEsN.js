const name = "Lĩnh Hội Nội Công Minh Giáo";
const Photo = "icon/neigong/ng_mj_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_mj_003", "BufferLevel": "4", "DexAdd": "96", "IngAdd": "64", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "32", "StaAdd": "32", "StrAdd": "96", "MaxHPAdd": "3720", "MaxMPAdd": "1065", "MaxParryAdd": "2290", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_mj_003", "BufferLevel": "4", "DexAdd": "115", "IngAdd": "77", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "38", "StaAdd": "38", "StrAdd": "115", "MaxHPAdd": "4470", "MaxMPAdd": "1275", "MaxParryAdd": "2790", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_mj_004", "BufferLevel": "5", "DexAdd": "119", "IngAdd": "65", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "65", "StaAdd": "119", "StrAdd": "226", "MaxHPAdd": "7830", "MaxMPAdd": "1740", "MaxParryAdd": "5550", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_mj_005", "BufferLevel": "5", "DexAdd": "146", "IngAdd": "110", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "110", "StaAdd": "146", "StrAdd": "219", "MaxHPAdd": "9330", "MaxMPAdd": "2210", "MaxParryAdd": "7620", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_mj_101", "BufferLevel": "1", "DexAdd": "202", "IngAdd": "101", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "110", "StaAdd": "193", "StrAdd": "313", "MaxHPAdd": "12120", "MaxMPAdd": "2680", "MaxParryAdd": "7620", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_mj_003_4": '<span style="color:#FF3030">Xích Nhật Quang Diệu</span>：Mỗi lần sử dụng chiêu thức nộ khí, sát thương chiêu thức tăng 30%, duy trì 12 giây (Thời gian hồi khí 24 giây)；<br><span style="color:#FF3030">Xích Nhiệt</span>：Tiêu hao nộ khí giảm 20%', "buf_ng_mj_004_5": 'Khi tấn công sẽ gieo vào người kẻ địch một hạt “Hỏa Chủng”：Mỗi giây gây cho hắn 156 điểm Dương sát thương, thế lửa của “Hỏa Chủng” chỉ lớn mạnh theo việc xuất chiêu hoặc bị đánh của vật ký sinh, duy trì 12 giây；<br><span style="color:#FF3030">Liệu Nguyên Chi Hỏa</span>：Tấn công mục tiêu có thế lửa “Hỏa Chủng” đã lớn mạnh đến cực hạn có thể kích hoạt “Liệu Nguyên”：Gây cho vật ký sinh và kẻ địch xung quanh hắn 468 điểm Dương sát thương và hiệu quả cấm khinh công 3 giây, và khiến thế lửa “Hỏa Chủng” trên người mục tiêu trở về trạng thái ban đầu (“Liệu Nguyên” mỗi 20 giây mới có thể kích hoạt một lần)；<br><span style="color:#9932CD">Dục Hỏa</span>：Tinh tinh chi hỏa, khả dĩ liệu nguyên：“Liệu Nguyên” kích hoạt khiến chiêu thức nộ khí tiếp theo của bản thân kèm thêm 20% sát thương (Thời gian hồi khí 30 giây)', "buf_ng_mj_005_5": '<span style="color:#FF3030">Bất Động Minh Vương</span>：Trong 7 giây không tấn công, sẽ vào trạng thái thân “Bất Động Minh Vương”：Khi chịu tấn công khiến sát thương chiêu thức bản thân nhận vào trong 7 giây giảm 30% (Thời gian hồi khí 30 giây)；<br><span style="color:#9932CD">Đại Luân Minh Vương</span>：Sau 3 lần xuất chiêu, sẽ vào trạng thái thân “Đại Luân Minh Vương”：Trong 7 giây tăng 10% sát thương chiêu thức và 15% sát thương bạo kích (Thời gian hồi khí 24 giây)；<br><span style="color:#CFB53B">Như Lai Đa Biến</span>：Bản thân khi vào thân “Bất Động Minh Vương”, có tỷ lệ kích hoạt “Như Lai Đa Biến”：Lần xuất chiêu tiếp theo bản thân lập tức vào trạng thái thân “Như Lai Đa Biến · Đại Luân Minh Vương” (Thời gian hồi khí 45 giây)', "buf_ng_mj_101_1": '<span style="color:#FF3030">Phúc Thủ Phẫn Hải</span>: Khi tấn công có tỷ lệ nhất định trong 9 giây mỗi đòn đánh kèm theo 299 điểm Dương sát thương (khi bản thân ở trên mặt đất, gây thêm 30% sát thương kèm theo) (thời gian hồi khí 20 giây, kèm theo tối đa 8 lần sát thương);<br><span style="color:#9932CD">Phiên Thủ Di Thiên</span>: Khi bị đánh có tỷ lệ nhất định trong 5 giây hấp thụ sát thương bằng 15% lượng máu tối đa của bản thân (thời gian hồi khí 25 giây);<br><span style="color:#CFB53B">Di Thiên Phẫn Hải</span>: Khi "Phúc Thủ Phẫn Hải" kích hoạt mà bản thân trong 25 giây trước đó từng kích hoạt "Phiên Thủ Di Thiên", sẽ khiến bản thân trong 9 giây tăng 15% sát thương chiêu thức, tăng 15% bỏ qua giảm miễn phòng ngự. Khi "Phiên Thủ Di Thiên" kích hoạt mà bản thân trong 20 giây trước đó từng kích hoạt "Phúc Thủ Phẫn Hải", sẽ khiến bản thân trong 10 giây tăng 50% tất cả phòng ngự (mỗi 2 giây giảm 10%, khi bản thân ở trên mặt đất sẽ không giảm)<br><span style="color:#FF3030">Phiên Thủ Di Thiên dùng chung thời gian hồi khí với hiệu quả "Bảo Y Hộ Thể" từ áo</span>' };
const ng_mj_101 = {
  name,
  Photo,
  summary,
  anger,
  school,
  level,
  shuxing,
  buffer
};
export {
  Photo,
  anger,
  buffer,
  ng_mj_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
