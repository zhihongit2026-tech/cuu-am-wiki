const name = "Thiền định công";
const Photo = "icon/neigong/ng_sl_001.png";
const summary = "Thiếu Lâm cơ sở nội công tâm pháp, thiền định cũng dừng xem, Lục Tổ ngồi thiền mà ngộ, thiền định người, bên ngoài không ở không nhiễm trơn mượt dùng là thiền, trong nội tâm rõ ràng sáng tỏ chi an ở là định, cái gọi là bên ngoài thiền dự định, chính là thiền định giống nhau là cũng, tu tập người siêu nhiên nhập cảnh, nhưng dùng thuốc lưu thông khí huyết lưu thông máu, di dưỡng tâm thần, coi đây là trúc cơ.";
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "0", "sum": 0, "data": { "DexAdd": "17", "IngAdd": "17", "Level": "1", "NeiGongLevel": "40", "SpiAdd": "17", "StaAdd": "66", "StrAdd": "50", "MaxHPAdd": "2320", "MaxMPAdd": "460", "MaxParryAdd": "1150", "MinMagicDefAdd": "50", "BufferID": "buf_ng_slqj_001", "BufferLevel": "1" }, "level": "Kỳ Tài Xuất Chúng" }, { "now": "0", "sum": 0, "data": { "DexAdd": "25", "IngAdd": "25", "Level": "2", "NeiGongLevel": "55", "SpiAdd": "25", "StaAdd": "99", "StrAdd": "74", "MaxHPAdd": "3450", "MaxMPAdd": "680", "MaxParryAdd": "1740", "MinMagicDefAdd": "70", "BufferID": "buf_ng_slqj_001", "BufferLevel": "2" }, "level": "Ngạo Thị Quần Hùng" }, { "now": 0, "sum": 0, "data": { "DexAdd": "34", "IngAdd": "34", "Level": "3", "NeiGongLevel": "70", "SpiAdd": "34", "StaAdd": "136", "StrAdd": "102", "MaxHPAdd": "4740", "MaxMPAdd": "935", "MaxParryAdd": "2390", "MinMagicDefAdd": "100", "BufferID": "buf_ng_slqj_001", "BufferLevel": "3" }, "level": "Sở Hướng Phi Mị" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_slqj_001_1": "Tấn công có 30% xác suất hồi phục khí huyết", "buf_ng_slqj_001_2": "Tấn công có 30% xác suất hồi phục khí huyết", "buf_ng_slqj_001_3": "Tấn công có 30% xác suất hồi phục khí huyết, và có 10% xác suất hồi phục gấp đôi khí huyết" };
const ng_slqj_001 = {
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
  ng_slqj_001 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
