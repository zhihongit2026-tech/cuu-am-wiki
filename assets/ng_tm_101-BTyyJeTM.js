const name = "Lĩnh Hội Nội Công Đường Môn";
const Photo = "icon/neigong/ng_tm_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_tm_003", "BufferLevel": "4", "DexAdd": "96", "IngAdd": "32", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "32", "StaAdd": "64", "StrAdd": "96", "MaxHPAdd": "4230", "MaxMPAdd": "930", "MaxParryAdd": "1650", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_tm_003", "BufferLevel": "4", "DexAdd": "115", "IngAdd": "38", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "38", "StaAdd": "77", "StrAdd": "115", "MaxHPAdd": "5100", "MaxMPAdd": "1120", "MaxParryAdd": "2010", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_tm_004", "BufferLevel": "5", "DexAdd": "164", "IngAdd": "67", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "65", "StaAdd": "118", "StrAdd": "181", "MaxHPAdd": "7800", "MaxMPAdd": "1750", "MaxParryAdd": "5400", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_tm_005", "BufferLevel": "5", "DexAdd": "216", "IngAdd": "88", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "86", "StaAdd": "150", "StrAdd": "190", "MaxHPAdd": "9540", "MaxMPAdd": "2150", "MaxParryAdd": "6360", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_tm_006", "BufferLevel": "5", "DexAdd": "234", "IngAdd": "142", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "121", "StaAdd": "151", "StrAdd": "272", "MaxHPAdd": "11490", "MaxMPAdd": "2840", "MaxParryAdd": "8520", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Âm Nhu";
const buffer = { "buf_ng_tm_003_4": '<span style="color:#FF3030">Đường Môn Kỳ Độc</span>：Mỗi lần tấn công đều có tỷ lệ tích lũy độc tố vào đôi tay, khi độc tố tích lũy đủ 3 lần, thông qua đòn đánh tiếp theo tiêm vào cơ thể kẻ địch: Mỗi giây 39 điểm sát thương Âm, khi kết thúc độc phát gây 312 điểm sát thương Âm và không thể di chuyển<span style="color:#00FF00">（Sát thương nhận tăng thêm từ uy lực tầm xa）</span><br/><span style="color:#FF3030">Thức Độc Cao Thủ</span>：10% tỷ lệ miễn dịch hiệu quả trúng độc', "buf_ng_tm_004_5": 'Mỗi lần tấn công, đều có tỷ lệ nhất định truyền vào kẻ địch một luồng “Âm Độc”, gây sát thương vi lượng, duy trì 16 giây.<br/><span style="color:#FF3030">Âm Độc Bộc Phát：</span>Khi tấn công có tỷ lệ nhất định kích nổ “Âm Độc”, gây tổng sát thương của tất cả độc tố (độc tố không biến mất).<br/>Sau khi Âm Độc bộc phát, mục tiêu khựng ngắn đồng thời tổn thất 30% ứ huyết, sau đó tốc độ di chuyển giảm xuống cực hạn (hồi phục dần trong 6 giây) và cấm khinh công 4 giây.', "buf_ng_tm_005_5": '<span style="color:#FF3030">Cực Nhu Hàn Độc</span>：Tấn công có tỷ lệ gieo một tầng độc dược chí mạng lên người mục tiêu, mục tiêu mỗi lần vận khí xuất chiêu hoặc thi triển khinh công đều sẽ tổn thất khí huyết, duy trì 30 giây, tối đa cộng dồn 5 tầng, mỗi tầng giảm thêm 3% sát thương chiêu thức.<br><span style="color:#9932CD">Âm Cực Thấp Độc</span>：Khi “Cực Nhu Hàn Độc” được làm mới, khiến kẻ địch phong chiêu 3 giây.', "buf_ng_tm_006_5": '<span style="color:#FF3030">Mãn Quán Yêu Đằng</span>：Khi tấn công có tỷ lệ nhất định tăng 6% tất cả sát thương bạo kích của bản thân, và giảm 6% tất cả sát thương bạo kích của đối phương, duy trì 30 giây, tối đa tồn tại 5 tầng。<br><span style="color:#9932CD">Nộ Cực Phác Sát</span>：Khi tấn công có tỷ lệ nhất định khiến tất cả tỷ lệ bạo kích của bản thân trong 10 giây tăng 6%, tất cả sát thương chiêu thức tăng 6%, trong thời gian đó tấn công mục tiêu có tỷ lệ cộng dồn một tầng, cộng dồn 5 tầng sẽ bị loại bỏ。<br><span style="color:#CFB53B">Thôi Hình Hóa Khí</span>：Khi tấn công có tỷ lệ nhất định loại bỏ hầu hết các hiệu quả loại hộ thể trên người mục tiêu như hấp thụ sát thương và các trạng thái miễn giảm sát thương trực tiếp.' };
const ng_tm_101 = {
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
  ng_tm_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
