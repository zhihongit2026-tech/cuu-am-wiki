const name = "Lĩnh Hội Nội Công Thiếu Lâm";
const Photo = "icon/neigong/ng_sl_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "Buf_ng_sl_003", "BufferLevel": "4", "DexAdd": "64", "IngAdd": "32", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "32", "StaAdd": "95", "StrAdd": "96", "MaxHPAdd": "4380", "MaxMPAdd": "890", "MaxParryAdd": "1810", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "Buf_ng_sl_003", "BufferLevel": "4", "DexAdd": "77", "IngAdd": "38", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "38", "StaAdd": "115", "StrAdd": "115", "MaxHPAdd": "5280", "MaxMPAdd": "1080", "MaxParryAdd": "2190", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_sl_004", "BufferLevel": "5", "DexAdd": "67", "IngAdd": "113", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "55", "StaAdd": "122", "StrAdd": "238", "MaxHPAdd": "7470", "MaxMPAdd": "1830", "MaxParryAdd": "5580", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_sl_005", "BufferLevel": "5", "DexAdd": "98", "IngAdd": "127", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "79", "StaAdd": "146", "StrAdd": "280", "MaxHPAdd": "9210", "MaxMPAdd": "2240", "MaxParryAdd": "6870", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_sl_006", "BufferLevel": "5", "DexAdd": "105", "IngAdd": "129", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "105", "StaAdd": "221", "StrAdd": "361", "MaxHPAdd": "12030", "MaxMPAdd": "2710", "MaxParryAdd": "7950", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Dương Cương";
const buffer = { "buf_ng_sl_003_4": 'Công hàm Phật pháp, cảnh thị chúng sinh. Mỗi lần tấn công đều có tỷ lệ khiến bản thân tiến vào cảnh giới “Chư Tướng Phi Tướng”, đốn ngộ một trong tứ tướng<br/><span style="color:#FF0000">（Chỉ có người hiệp nghĩa mới có thể lĩnh ngộ cảnh giới này）</span><br/>Khi bị tấn công có tỷ lệ nhất định loại bỏ phần lớn trạng thái hôn mê và phong chiêu trên người. Đồng thời khi loại bỏ cũng có xác suất chuyển dời trạng thái tiêu cực này sang người tấn công, thời gian duy trì sau khi chuyển dời là 1 giây', "buf_ng_sl_004_5": 'Khi bị tấn công, có tỷ lệ nhất định giảm miễn 25% sát thương đó, đồng thời nhận được một luồng Chiên Đàn Hương Khí.<br/>Khi bị tấn công có tỷ lệ nhất định loại bỏ phần lớn trạng thái hôn mê và phong chiêu trên người. Đồng thời khi loại bỏ cũng có xác suất chuyển dời trạng thái tiêu cực này sang người tấn công, thời gian duy trì sau khi chuyển dời là 1 giây<br/><span style="color:#FF3030">Hóa Ứ：</span>Khi Chiên Đàn Hương Khí vây quanh thân thể, bị tấn công có tỷ lệ nhất định đả thông một phần tử huyết (phần thanh máu màu đen), hóa thành ứ huyết.<br/><span style="color:#9932CD">Hoạt Huyết：</span>Sau khi nhận được 4 luồng Chiên Đàn Hương Khí, chuyển 50% ứ huyết hồi phục thành khí huyết bình thường.', "buf_ng_sl_005_5": '<span style="color:#FF3030">Vô Sử Chung Khí</span>：Khi tấn công có tỷ lệ tăng 4% sát thương bạo kích bản thân, duy trì 20 giây, tối đa có thể cộng dồn 6 tầng.<br><span style="color:#9932CD">Tẩy Tủy Hoàn Nguyên</span>：Bị tấn công có tỷ lệ hồi phục khí huyết bản thân và phản chấn kẻ tấn công.<br><span style="color:#9932CD">Dịch Tủy</span>：Bị tấn công có tỷ lệ xóa bỏ phần lớn trạng thái tiêu cực của bản thân, và miễn dịch ngắn hạn các hiệu quả này (thời gian hồi khí 90 giây).', "buf_ng_sl_006_5": '<span style="color:#FF3030">Khổ Độ Chúng Sinh</span>：Khi tấn công có tỷ lệ nhất định khiến tất cả sát thương chiêu thức của bản thân trong 15 giây tăng 15%, bỏ qua miễn giảm phòng ngự tăng 15%。<br><span style="color:#9932CD">Khô Thiền Độc Ẩm</span>：Khi đỡ đòn thành công có tỷ lệ nhất định khiến bản thân trong 15 giây liên tục hồi phục khí huyết và giá trị đỡ đòn。<br><span style="color:#CFB53B">Hành Giả Vô Cương</span>：Khi bị tấn công có tỷ lệ nhất định loại bỏ hầu hết trạng thái hôn mê và phong chiêu trên người mình. Đồng thời khi loại bỏ cũng có xác suất chuyển trạng thái tiêu cực này sang kẻ tấn công, sau khi chuyển thời gian duy trì là 2 giây' };
const ng_sl_101 = {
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
  ng_sl_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
