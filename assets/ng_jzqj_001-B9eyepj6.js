const name = "Thông tuệ công";
const Photo = "icon/neigong/ng_jz_001.png";
const summary = "Quân tử đường cơ sở nội công tâm pháp, tương truyền vì thần y Hoa Đà sáng tạo, hậu truyện nhập quân tử đường.Thông tuệ người, trước phải thông tại vũ trụ, sau tuệ tại sao Ngày, nạp âm dương chi linh khí, định vào càn khôn vũ nội, mới có thể đạt đến đạo, thông tại tuệ.";
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "0", "sum": 0, "data": { "DexAdd": "17", "IngAdd": "66", "Level": "1", "NeiGongLevel": "40", "SpiAdd": "17", "StaAdd": "33", "StrAdd": "33", "MaxHPAdd": "1930", "MaxMPAdd": "555", "MaxParryAdd": "1020", "MinMagicDefAdd": "50", "BufferID": "buf_ng_jzqj_001", "BufferLevel": "1" }, "level": "Kỳ Tài Xuất Chúng" }, { "now": "0", "sum": 0, "data": { "DexAdd": "25", "IngAdd": "99", "Level": "2", "NeiGongLevel": "55", "SpiAdd": "25", "StaAdd": "49", "StrAdd": "49", "MaxHPAdd": "2860", "MaxMPAdd": "825", "MaxParryAdd": "1500", "MinMagicDefAdd": "70", "BufferID": "buf_ng_jzqj_001", "BufferLevel": "2" }, "level": "Ngạo Thị Quần Hùng" }, { "now": 0, "sum": 0, "data": { "DexAdd": "34", "IngAdd": "136", "Level": "3", "NeiGongLevel": "70", "SpiAdd": "34", "StaAdd": "68", "StrAdd": "68", "MaxHPAdd": "3930", "MaxMPAdd": "1130", "MaxParryAdd": "2030", "MinMagicDefAdd": "100", "BufferID": "buf_ng_jzqj_001", "BufferLevel": "3" }, "level": "Sở Hướng Phi Mị" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_jzqj_001_1": "Khi tấn công có 40% xác suất hồi phục nội lực, nội tức càng cao hồi phục càng nhiều, mỗi lần hồi phục thêm một tầng “Ngộ” duy trì 30 giây, khiến tỷ lệ bạo kích bản thân tăng 1%, tối đa cộng dồn đến 5 tầng", "buf_ng_jzqj_001_2": "Khi tấn công có 40% xác suất hồi phục nội lực, nội tức càng cao hồi phục càng nhiều, mỗi lần hồi phục thêm một tầng “Ngộ” duy trì 30 giây, khiến tỷ lệ bạo kích bản thân tăng 1.5%, tối đa cộng dồn đến 6 tầng", "buf_ng_jzqj_001_3": "Khi tấn công có 40% xác suất hồi phục nội lực, nội tức càng cao hồi phục càng nhiều, mỗi lần hồi phục thêm một tầng “Ngộ” duy trì 30 giây, khiến tỷ lệ bạo kích bản thân tăng 2%, tối đa cộng dồn đến 6 tầng. Đôi khi thậm chí sẽ hồi phục liên tục, trong thời gian hồi phục liên tục, sát thương bạo kích bản thân tăng 10%." };
const ng_jzqj_001 = {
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
  ng_jzqj_001 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
