const name = "Lĩnh Hội Nội Công Quân Tử";
const Photo = "icon/neigong/ng_jz_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_jz_003", "BufferLevel": "4", "DexAdd": "64", "IngAdd": "96", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "32", "StaAdd": "63", "StrAdd": "64", "MaxHPAdd": "3810", "MaxMPAdd": "1030", "MaxParryAdd": "2450", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_jz_003", "BufferLevel": "4", "DexAdd": "77", "IngAdd": "115", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "38", "StaAdd": "77", "StrAdd": "77", "MaxHPAdd": "4590", "MaxMPAdd": "1245", "MaxParryAdd": "2950", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_jz_004", "BufferLevel": "5", "DexAdd": "127", "IngAdd": "206", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "105", "StaAdd": "72", "StrAdd": "84", "MaxHPAdd": "6690", "MaxMPAdd": "2030", "MaxParryAdd": "6690", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_jz_005", "BufferLevel": "5", "DexAdd": "131", "IngAdd": "241", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "137", "StaAdd": "99", "StrAdd": "121", "MaxHPAdd": "8310", "MaxMPAdd": "2460", "MaxParryAdd": "8460", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_jz_006", "BufferLevel": "5", "DexAdd": "158", "IngAdd": "313", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "149", "StaAdd": "153", "StrAdd": "147", "MaxHPAdd": "10650", "MaxMPAdd": "3050", "MaxParryAdd": "9540", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Âm Nhu";
const buffer = { "buf_ng_jz_003_4": '<span style="color:#FF3030">Kiếm Ngã Lưỡng Vong</span>：Mỗi lần tấn công đều có tỷ lệ tiến vào cảnh giới “Kiếm Ngã Lưỡng Vong”: Mỗi đòn sát thương tăng 5 điểm, và mỗi 2 giây tăng thêm 5 điểm, duy trì 20 giây<br/><span style="color:#FF3030">Kiếm Đạo Danh Gia</span>：Khiến sát thương vũ khí loại Kiếm đang cầm tăng 30 điểm', "buf_ng_jz_004_5": 'Khi tấn công có tỷ lệ nhất định tiêm vào mục tiêu một luồng “Phi Hoa Chân Khí”, ẩn nấp trong thân thể địch chờ ngày nở rộ, đồng thời gây một lượng nhỏ sát thương Nhu (tối đa tồn tại đồng thời 3 luồng chân khí).<br/><span style="color:#FF3030">Hoa Chi Loạn Sạn：</span>6 giây sau “Phi Hoa Chân Khí” nở rộ, làm rối loạn kinh mạch, ngắt chiêu thức mục tiêu, và gây khựng ngắn, gây lượng lớn sát thương Âm cho mục tiêu và kẻ địch xung quanh. Do kinh mạch bị tổn thương, mục tiêu trong 12 giây mỗi lần xuất chiêu đều sẽ tiêu hao khí huyết.', "buf_ng_jz_005_5": '<span style="color:#FF3030">Phượng Vũ Loan Ca</span>：Tấn công hoặc bị tấn công đều có tỷ lệ khiến bản thân trong một khoảng thời gian tăng 33% sát thương chiêu thức, hiệu quả miễn thương tăng 22%, duy trì 20 giây.<br><span style="color:#9932CD">Phượng Vũ Cửu Thiên</span>：Khi "Phượng Vũ Loan Ca" kích hoạt, gia tốc trọng lực bản thân giảm nhẹ, tấn công trên không sẽ đính kèm thêm sát thương. Trong thời gian duy trì miễn dịch một lần hiệu quả đánh bay, đánh ngã, đẩy lùi, khi miễn dịch đồng thời nhận được Hoàng Bá Thể ngắn hạn.', "buf_ng_jz_006_5": '<span style="color:#FF3030">Hàn Nguyệt Kinh Hồn</span>：Khi tấn công hoặc bị tấn công có tỷ lệ nhất định nhận được 5 tầng trạng thái “Hàn Nguyệt”, mỗi tầng tăng 10% tất cả sát thương chiêu thức, bị tấn công miễn giảm sát thương 10%, mỗi lần tấn công hoặc bị tấn công đều có tỷ lệ loại bỏ một tầng, duy trì 15 giây。<br><span style="color:#9932CD">Ám Hương Tẩm Cốt</span>：Khi đỡ đòn tấn công hoặc tấn công bị đỡ đòn có tỷ lệ nhất định nhận được 5 tầng trạng thái “Ám Hương”, mỗi tầng tăng 10% miễn giảm đỡ đòn, tăng 10% bỏ qua miễn giảm đỡ đòn, mỗi lần đỡ đòn tấn công hoặc tấn công bị đỡ đòn đều có tỷ lệ loại bỏ một tầng, duy trì 15 giây.' };
const ng_jz_101 = {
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
  ng_jz_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
