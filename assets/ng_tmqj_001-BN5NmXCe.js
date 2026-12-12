const name = "Thất tuyệt trải qua";
const Photo = "icon/neigong/ng_tm_001.png";
const summary = "Đường Môn cơ sở nội công tâm pháp.Chấm dứt âm, tuyệt dương, tuyệt tâm, tuyệt khí, tuyệt mục, tuyệt chi, tuyệt xương, vì thất tuyệt cũng.Bảy người làm một thể, có vinh cùng vinh, có nhục cùng nhục.";
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "0", "sum": 0, "data": { "DexAdd": "66", "IngAdd": "17", "Level": "1", "NeiGongLevel": "40", "SpiAdd": "17", "StaAdd": "33", "StrAdd": "33", "MaxHPAdd": "2210", "MaxMPAdd": "485", "MaxParryAdd": "820", "MinMagicDefAdd": "50", "BufferID": "buf_ng_tmqj_001", "BufferLevel": "1" }, "level": "Kỳ Tài Xuất Chúng" }, { "now": "0", "sum": 0, "data": { "DexAdd": "99", "IngAdd": "25", "Level": "2", "NeiGongLevel": "55", "SpiAdd": "25", "StaAdd": "49", "StrAdd": "49", "MaxHPAdd": "3300", "MaxMPAdd": "720", "MaxParryAdd": "1200", "MinMagicDefAdd": "70", "BufferID": "buf_ng_tmqj_001", "BufferLevel": "2" }, "level": "Ngạo Thị Quần Hùng" }, { "now": 0, "sum": 0, "data": { "DexAdd": "136", "IngAdd": "34", "Level": "3", "NeiGongLevel": "70", "SpiAdd": "34", "StaAdd": "68", "StrAdd": "68", "MaxHPAdd": "4500", "MaxMPAdd": "990", "MaxParryAdd": "1620", "MinMagicDefAdd": "100", "BufferID": "buf_ng_tmqj_001", "BufferLevel": "3" }, "level": "Sở Hướng Phi Mị" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_tmqj_001_1": "Mỗi khi ra chiêu 5 lần, lần tấn công tiếp theo hồi phục 5% giới hạn nội lực và có thể bỏ qua 30% giảm miễn phòng ngự nội ngoại công", "buf_ng_tmqj_001_2": "Mỗi khi ra chiêu 4 lần, lần tấn công tiếp theo hồi phục 6% giới hạn nội lực và có thể bỏ qua 50% giảm miễn phòng ngự nội ngoại công", "buf_ng_tmqj_001_3": "Mỗi khi ra chiêu 3 lần, lần tấn công tiếp theo hồi phục 7% giới hạn nội lực và có thể bỏ qua 80% giảm miễn phòng ngự nội ngoại công, nếu đánh trúng kẻ địch chưa đỡ đòn, có thể khiến mục tiêu định thân" };
const ng_tmqj_001 = {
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
  ng_tmqj_001 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
