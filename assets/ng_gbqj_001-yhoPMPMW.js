const name = "Tiêu dao tâm pháp";
const Photo = "icon/neigong/ng_gb_001.png";
const summary = "Cái Bang cơ sở nội công tâm pháp, trừ năm muốn, đau nhức vưu giải thoát, tiêu dao tự tại.Đệ tử Cái Bang xưa nay vô câu vô thúc, thoải mái tự tại, lấy tiêu dao đi thế gian.";
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "0", "sum": 0, "data": { "DexAdd": "17", "IngAdd": "17", "Level": "1", "NeiGongLevel": "40", "SpiAdd": "17", "StaAdd": "50", "StrAdd": "66", "MaxHPAdd": "2280", "MaxMPAdd": "470", "MaxParryAdd": "1000", "MinMagicDefAdd": "50", "BufferID": "buf_ng_gbqj_001", "BufferLevel": "1" }, "level": "Kỳ Tài Xuất Chúng" }, { "now": "0", "sum": 0, "data": { "DexAdd": "25", "IngAdd": "25", "Level": "2", "NeiGongLevel": "55", "SpiAdd": "25", "StaAdd": "74", "StrAdd": "99", "MaxHPAdd": "3390", "MaxMPAdd": "695", "MaxParryAdd": "1490", "MinMagicDefAdd": "70", "BufferID": "buf_ng_gbqj_001", "BufferLevel": "2" }, "level": "Ngạo Thị Quần Hùng" }, { "now": 0, "sum": 0, "data": { "DexAdd": "34", "IngAdd": "34", "Level": "3", "NeiGongLevel": "70", "SpiAdd": "34", "StaAdd": "102", "StrAdd": "136", "MaxHPAdd": "4650", "MaxMPAdd": "955", "MaxParryAdd": "2040", "MinMagicDefAdd": "100", "BufferID": "buf_ng_gbqj_001", "BufferLevel": "3" }, "level": "Sở Hướng Phi Mị" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_gbqj_001_1": "Mỗi cách 15 giây, lần tấn công tiếp theo sẽ gây 2 lần sát thương và kèm theo Dương sát thương, nếu đánh trúng kẻ địch chưa đỡ đòn, có thể khiến mục tiêu tàn phế (định thân) 2 giây", "buf_ng_gbqj_001_2": "Mỗi cách 10 giây, lần tấn công tiếp theo sẽ gây 2 lần sát thương và kèm theo Dương sát thương, nếu đánh trúng kẻ địch chưa đỡ đòn, có thể khiến mục tiêu tàn phế (định thân) 2.5 giây", "buf_ng_gbqj_001_3": "Mỗi cách 5 giây, lần tấn công tiếp theo sẽ gây 2.5 lần sát thương và kèm theo Dương sát thương, nếu đánh trúng kẻ địch chưa đỡ đòn, có thể khiến mục tiêu tàn phế (định thân) 3 giây, mục tiêu tàn phế sẽ khiến kẻ địch xung quanh tăng tốc 25%, duy trì 15 giây" };
const ng_gbqj_001 = {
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
  ng_gbqj_001 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
