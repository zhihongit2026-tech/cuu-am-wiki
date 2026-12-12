const name = "Lĩnh Hội Nội Công Thiên Sơn";
const Photo = "icon/neigong/ng_ts_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_ts_003", "BufferLevel": "4", "DexAdd": "96", "IngAdd": "64", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "64", "StaAdd": "32", "StrAdd": "64", "MaxHPAdd": "3720", "MaxMPAdd": "1065", "MaxParryAdd": "2940", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_ts_003", "BufferLevel": "4", "DexAdd": "115", "IngAdd": "77", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "77", "StaAdd": "38", "StrAdd": "77", "MaxHPAdd": "4470", "MaxMPAdd": "1275", "MaxParryAdd": "3570", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_ts_004", "BufferLevel": "5", "DexAdd": "71", "IngAdd": "191", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "144", "StaAdd": "89", "StrAdd": "99", "MaxHPAdd": "6870", "MaxMPAdd": "1980", "MaxParryAdd": "7530", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_ts_005", "BufferLevel": "5", "DexAdd": "80", "IngAdd": "256", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "190", "StaAdd": "102", "StrAdd": "102", "MaxHPAdd": "8280", "MaxMPAdd": "2470", "MaxParryAdd": "8940", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_ts_006", "BufferLevel": "5", "DexAdd": "86", "IngAdd": "342", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "254", "StaAdd": "123", "StrAdd": "114", "MaxHPAdd": "10350", "MaxMPAdd": "3130", "MaxParryAdd": "10800", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_ts_003_4": '<span style="color:#FF3030">Bắc Nhạn Nam Phi</span>：Khi tấn công có thể tạo ra <span style="color:#FF3030">Linh Nhạn Chân Khí</span> bắn liên tục giữa địch và ta：Khi bắn trúng bản thân tăng 6% sát thương chiêu thức <span style="color:#f9fc00">và tăng tốc 10%</span>, khi bắn trúng kẻ địch khiến sát thương hắn nhận vào tăng 6% <span style="color:#f9fc00">và giảm tốc 10%</span>, cả 2 loại hiệu quả đều có thể cộng dồn 5 lần (Thời gian hồi khí 30 giây)；<br><span style="color:#FF3030">Thân Thanh Như Nhạn</span>：Tiêu hao nội lực giảm 10%', "buf_ng_ts_004_5": '<span style="color:#FF3030">Hàn Mai Hộ Tuyết</span>：Bản thân sau khi bị đánh mỗi giây nhận 1 tầng <span style="color:#FF3030">Hộ Tuyết Hàn Khí</span>：Sát thương chiêu thức bản thân nhận vào giảm 3%, miễn giảm sát thương bạo kích tăng 3%, duy trì 12 giây, có thể cộng dồn 6 lần, <span style="color:#FF3030">Hộ Tuyết Hàn Khí</span> khi bị đánh sẽ chuyển sang người kẻ tấn công, mỗi tầng hàn khí có thể khiến hắn giảm tốc 10%, tỷ lệ bị bạo kích tăng 1.5%, sát thương bạo kích nhận vào tăng 3% (Thời gian hồi khí 30 giây)；<br><span style="color:#FF3030">Mai Ảnh Tương Cố</span>：Khi trạng thái <span style="color:#FF3030">Hàn Mai Hộ Tuyết</span> kết thúc, bản thân có thể trong 8 giây khi tấn công, mỗi đòn kèm thêm 156 điểm Âm sát thương (chịu ảnh hưởng uy lực cận chiến và uy lực nội công), hàn khí trên người kẻ địch càng nặng, sát thương kèm thêm càng cao', "buf_ng_ts_005_5": '<span style="color:#FF3030">Hào Khí Xung Thiên</span>：Khi tấn công có tỷ lệ đánh vào cơ thể kẻ địch 8 tầng khí kình <span style="color:#FF3030">“Hào Khí Đoạn Mạch”</span> duy trì 12 giây：Liên tục gây Cương sát thương (chịu ảnh hưởng uy lực cận chiến và uy lực nội công), tầng khí kình càng cao sát thương càng cao, trong thời gian đó tấn công chủ nhân của khí kình Đoạn Mạch, có thể đánh trả khí kình vào cơ thể hắn；<br><span style="color:#FF3030">Chính Khí Can Vân</span>：Khi bị đánh có tỷ lệ trong 10 giây liên tục hồi phục khí huyết, nhận đòn tấn công từ kẻ địch đang trúng khí kình <span style="color:#FF3030">“Hào Khí Đoạn Mạch”</span>, có thể làm hiệu quả hồi phục tăng cường', "buf_ng_ts_006_5": '<span style="color:#FF3030">Lôi Thanh Ẩn Ẩn</span>：Khi tấn công có tỷ lệ dùng chân khí <span style="color:#FF3030">Lôi Thanh Ẩn Ẩn</span> chấn thương kẻ địch：Sát thương nhận vào trong 8 giây tăng 15% và sát thương nhận vào sẽ bộc phát 35% sau 8 giây, trong thời gian đó mỗi khi tấn công 1 lần (tối đa 4 lần) sẽ khiến nội thương trầm trọng thêm 5% (Thời gian hồi khí 32 giây)；<br><span style="color:#FF3030">Thần Âm Hài Hài</span>：Khi bị đánh có tỷ lệ kích phát chân khí <span style="color:#FF3030">Thần Âm Hài Hài</span> hóa ứ trị thương：Sát thương nhận vào trong 6 giây sẽ chuyển hóa 30% thành khí huyết sau 6 giây, trong thời gian đó mỗi khi bị đánh 1 lần (tối đa 4 lần) sẽ khiến hiệu quả chuyển hóa tăng 5% (Thời gian hồi khí 40 giây)<br><span style="color:#9932CD">Kinh Nhạn</span>：Kích hoạt “Lôi Thanh Ẩn Ẩn” đồng thời khiến bản thân nhận được “Kinh Nhạn”：Trong 12 giây tăng 20% sát thương chiêu thức và tăng 30% tốc độ di chuyển.' };
const ng_ts_101 = {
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
  ng_ts_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
