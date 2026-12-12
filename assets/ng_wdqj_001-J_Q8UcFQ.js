const name = "Lưỡng Nghi hộ tâm công";
const Photo = "icon/neigong/ng_wd_001.png";
const summary = "Võ Đang cơ sở nội công tâm pháp, nguồn gốc từ 《 Dịch kinh 》, dịch có Thái Cực, thủy sinh Lưỡng Nghi, công pháp này tập âm dương vào một thân, dã cương nhu tại một lò, hai hợp như một, công pháp đại thành lúc, thân giống như Kim Cương Bất Hoại, thế như không gì không phá, đều Lưỡng Nghi chi lực cũng.";
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "0", "sum": 0, "data": { "DexAdd": "17", "IngAdd": "50", "Level": "1", "NeiGongLevel": "40", "SpiAdd": "17", "StaAdd": "33", "StrAdd": "50", "MaxHPAdd": "1990", "MaxMPAdd": "540", "MaxParryAdd": "1000", "MinMagicDefAdd": "50", "BufferID": "buf_ng_wdqj_001", "BufferLevel": "1" }, "level": "Kỳ Tài Xuất Chúng" }, { "now": "0", "sum": 0, "data": { "DexAdd": "25", "IngAdd": "74", "Level": "2", "NeiGongLevel": "55", "SpiAdd": "25", "StaAdd": "49", "StrAdd": "74", "MaxHPAdd": "2950", "MaxMPAdd": "805", "MaxParryAdd": "1500", "MinMagicDefAdd": "70", "BufferID": "buf_ng_wdqj_001", "BufferLevel": "2" }, "level": "Ngạo Thị Quần Hùng" }, { "now": 0, "sum": 0, "data": { "DexAdd": "34", "IngAdd": "102", "Level": "3", "NeiGongLevel": "70", "SpiAdd": "34", "StaAdd": "68", "StrAdd": "102", "MaxHPAdd": "4050", "MaxMPAdd": "1100", "MaxParryAdd": "2030", "MinMagicDefAdd": "100", "BufferID": "buf_ng_wdqj_001", "BufferLevel": "3" }, "level": "Sở Hướng Phi Mị" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_wdqj_001_1": "Bị tấn công có 10% xác suất kích phát chân khí trong cơ thể, lượng hấp thụ tương đương 10% khí huyết tối đa bản thân, khi chân khí bị đánh tan hoặc tự tan đi, một phần sẽ hồi phục giá trị nội lực bản thân", "buf_ng_wdqj_001_2": "Bị tấn công có 10% xác suất kích phát chân khí trong cơ thể, lượng hấp thụ tương đương 15% khí huyết tối đa bản thân, khi chân khí bị đánh tan hoặc tự tan đi, một phần sẽ hồi phục giá trị nội lực bản thân", "buf_ng_wdqj_001_3": "Bị tấn công có 10% xác suất kích phát chân khí trong cơ thể, lượng hấp thụ tương đương 20% khí huyết tối đa bản thân, khi chân khí bị đánh tan hoặc tự tan đi, một phần sẽ hồi phục giá trị nội lực bản thân, phần khác sẽ xung kích mục tiêu xung quanh khiến chúng bị định thân và phong chiêu" };
const ng_wdqj_001 = {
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
  ng_wdqj_001 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
