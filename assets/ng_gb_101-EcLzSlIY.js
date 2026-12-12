const name = "Lĩnh Hội Nội Công Cái Bang";
const Photo = "icon/neigong/ng_gb_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_gb_003", "BufferLevel": "4", "DexAdd": "32", "IngAdd": "32", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "32", "StaAdd": "64", "StrAdd": "160", "MaxHPAdd": "4230", "MaxMPAdd": "930", "MaxParryAdd": "1910", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_gb_003", "BufferLevel": "4", "DexAdd": "38", "IngAdd": "38", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "38", "StaAdd": "77", "StrAdd": "192", "MaxHPAdd": "5100", "MaxMPAdd": "1120", "MaxParryAdd": "2320", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_gb_004", "BufferLevel": "5", "DexAdd": "81", "IngAdd": "58", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "63", "StaAdd": "119", "StrAdd": "273", "MaxHPAdd": "7890", "MaxMPAdd": "1720", "MaxParryAdd": "5550", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_gb_005", "BufferLevel": "5", "DexAdd": "128", "IngAdd": "88", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "85", "StaAdd": "131", "StrAdd": "298", "MaxHPAdd": "9420", "MaxMPAdd": "2180", "MaxParryAdd": "6690", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_gb_101", "BufferLevel": "1", "DexAdd": "149", "IngAdd": "129", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "112", "StaAdd": "160", "StrAdd": "370", "MaxHPAdd": "11670", "MaxMPAdd": "2790", "MaxParryAdd": "8400", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Dương Cương";
const buffer = { "buf_ng_gb_003_4": '<span style="color:#FF3030">Long Ngâm</span>：Mỗi lần tấn công đều có tỷ lệ gây ra sát thương Dương bằng 10% khí huyết <span style="color:#FF3030">hiện tại</span> của mục tiêu (tối đa gây 983 điểm)<br/><span style="color:#FF3030">Điều Tức</span>：Khi ngồi thiền điều tức có thể hồi phục 7 điểm khinh công mỗi giây; và có thể ép rượu đã uống ra, dần hồi phục tỉnh táo từ trạng thái say rượu', "buf_ng_gb_004_5": 'Khi bắt đầu tấn công, có tỷ lệ bắn ra một màn “Tửu Vũ”, mục tiêu bị “Tửu Vũ” chạm vào người trong 30 giây phòng ngự nội ngoại và né tránh bị giảm cực lớn đồng thời tỷ lệ bị bạo kích tăng 8%.<br/><span style="color:#FF3030">Tửu Túy：</span>Khi kích hoạt Tửu Vũ, bản thân nhận được “Tửu Túy”, liên tục cung cấp hiệu quả “Tửu Thần”, lúc này mỗi lần xuất chiêu tiêu hao một tầng “Tửu Thần”, hiệu quả “Tửu Thần” còn lại khi tấn công sẽ cung cấp thêm sát thương Dương đính kèm.<br/><span style="color:#9932CD">Tửu Tỉnh：</span>Tấn công khi đang có “Tửu Thần” đều có khả năng kích hoạt hiệu quả “Tửu Tỉnh”, tỷ lệ bạo kích bản thân tăng thêm 5% duy trì 12 giây.', "buf_ng_gb_005_5": '<span style="color:#FF3030">Thanh Long Xuất Thủy</span>：Khiến sát thương mỗi đòn của bản thân tăng một lượng nhỏ.<br><span style="color:#9932CD">Cầm Long Thức</span>：Xuất chiêu có tỷ lệ khiến tỷ lệ bạo kích của đòn này tăng cực lớn và đính kèm sát thương lan, đồng thời khiến tốc độ di chuyển của mục tiêu bị lan trúng giảm 40%.<br><span style="color:#CFB53B">Tướng Quân Lệnh</span>：Khi kích hoạt “Cầm Long Thức” khiến mục tiêu bị ảnh hưởng trong 3 giây không thể thi triển khinh công.', "buf_ng_gb_101_1": '<span style="color:#FF3030">Thạch Phá Thiên Kinh</span>: Khi tấn công có tỷ lệ nhất định khiến bản thân trong 15 giây tăng 30% bỏ qua giảm miễn phòng ngự, tăng 10% tất cả sát thương chiêu thức.<br><span style="color:#9932CD">Phẫn Nguyệt Quy Nguyên</span>: Khi tấn công có tỷ lệ nhất định gây thêm Dương sát thương cho mục tiêu và giảm 4 giây thời gian điều tức Thạch Phá Thiên Kinh.<br><span style="color:#CFB53B">Thiên Nguyên Phá Võ</span>: Khi bị tấn công có tỷ lệ nhất định loại bỏ một phần hiệu quả loại tấn công trên người đối phương như sát thương kèm theo, bỏ qua giảm miễn phòng ngự... các trạng thái có thể tăng sát thương trực tiếp hoặc gián tiếp, và khiến sát thương của đối phương giảm 30% trong 10 giây.' };
const ng_gb_101 = {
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
  ng_gb_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
