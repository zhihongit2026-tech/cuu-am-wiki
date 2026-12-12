const name = "Khí thung công";
const Photo = "icon/neigong/ng_em_001.png";
const summary = "Nga Mi cơ sở nội công tâm pháp, vì núi Nga Mi Bạch Vân Thiện sư sáng tạo, lấy âm dương chi hư thực cùng nhân thể thịnh suy cơ hội lý, tại võ học bên trong động tĩnh công pháp tướng chi vò tạp, dung hợp lẫn nhau, thành chi đại đạo công pháp.";
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "0", "sum": 0, "data": { "DexAdd": "17", "IngAdd": "50", "Level": "1", "NeiGongLevel": "40", "SpiAdd": "50", "StaAdd": "33", "StrAdd": "17", "MaxHPAdd": "1990", "MaxMPAdd": "540", "MaxParryAdd": "1810", "MinMagicDefAdd": "50", "BufferID": "buf_ng_emqj_001", "BufferLevel": "1" }, "level": "Kỳ Tài Xuất Chúng" }, { "now": "0", "sum": 0, "data": { "DexAdd": "25", "IngAdd": "74", "Level": "2", "NeiGongLevel": "55", "SpiAdd": "74", "StaAdd": "49", "StrAdd": "25", "MaxHPAdd": "2950", "MaxMPAdd": "805", "MaxParryAdd": "2740", "MinMagicDefAdd": "70", "BufferID": "buf_ng_emqj_001", "BufferLevel": "2" }, "level": "Ngạo Thị Quần Hùng" }, { "now": 0, "sum": 0, "data": { "DexAdd": "34", "IngAdd": "102", "Level": "3", "NeiGongLevel": "70", "SpiAdd": "102", "StaAdd": "68", "StrAdd": "34", "MaxHPAdd": "4050", "MaxMPAdd": "1100", "MaxParryAdd": "3750", "MinMagicDefAdd": "100", "BufferID": "buf_ng_emqj_001", "BufferLevel": "3" }, "level": "Sở Hướng Phi Mị" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_emqj_001_1": "Khi đỡ đòn giảm thêm 58% nội công sát thương và 55% ngoại công sát thương", "buf_ng_emqj_001_2": "Khi đỡ đòn giảm thêm 68% nội công sát thương và 65% ngoại công sát thương", "buf_ng_emqj_001_3": "Khi đỡ đòn giảm thêm 90% nội công sát thương và 70% ngoại công sát thương đồng thời có 10% xác suất vào cảnh giới “Khí”, sát thương chiêu thức bản môn tăng 10%, duy trì 10 giây<br>Giới hạn nội lực tăng 100 điểm, Cương Khí tăng 5" };
const ng_emqj_001 = {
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
  ng_emqj_001 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
