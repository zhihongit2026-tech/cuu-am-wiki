const name = "Huyền Nguyên trải qua";
const Photo = "icon/neigong/ng_jy_001.png";
const summary = "Cẩm Y Vệ cơ sở nội công tâm pháp.Thiên địa chưa phân, hỗn độn một thể, huyền là Ngày cũng, nguyên vì khí cũng, lấy Huyền Nguyên chi lực, nạp ở đan điền bên trong, lấy tráng năng lượng giá trị.";
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "0", "sum": 0, "data": { "DexAdd": "17", "IngAdd": "17", "Level": "1", "NeiGongLevel": "40", "SpiAdd": "17", "StaAdd": "50", "StrAdd": "66", "MaxHPAdd": "2280", "MaxMPAdd": "470", "MaxParryAdd": "1000", "MinMagicDefAdd": "50", "BufferID": "buf_ng_jyqj_001", "BufferLevel": "1" }, "level": "Kỳ Tài Xuất Chúng" }, { "now": "0", "sum": 0, "data": { "DexAdd": "25", "IngAdd": "25", "Level": "2", "NeiGongLevel": "55", "SpiAdd": "25", "StaAdd": "74", "StrAdd": "99", "MaxHPAdd": "3390", "MaxMPAdd": "695", "MaxParryAdd": "1490", "MinMagicDefAdd": "70", "BufferID": "buf_ng_jyqj_001", "BufferLevel": "2" }, "level": "Ngạo Thị Quần Hùng" }, { "now": 0, "sum": 0, "data": { "DexAdd": "34", "IngAdd": "34", "Level": "3", "NeiGongLevel": "70", "SpiAdd": "34", "StaAdd": "102", "StrAdd": "136", "MaxHPAdd": "4650", "MaxMPAdd": "955", "MaxParryAdd": "2040", "MinMagicDefAdd": "100", "BufferID": "buf_ng_jyqj_001", "BufferLevel": "3" }, "level": "Sở Hướng Phi Mị" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_jyqj_001_1": "Khiến mục tiêu chịu sát thương duy trì và giảm 50% lượng hồi phục khí huyết của mục tiêu, duy trì 10 giây", "buf_ng_jyqj_001_2": "Khiến mục tiêu chịu sát thương duy trì và tổn hao nội lực đồng thời giảm 70% lượng hồi phục khí huyết của mục tiêu, duy trì 10 giây", "buf_ng_jyqj_001_3": "Khiến mục tiêu chịu sát thương duy trì và tổn hao nội lực đồng thời khiến mục tiêu không thể hồi máu hồi mana, duy trì 10 giây" };
const ng_jyqj_001 = {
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
  ng_jyqj_001 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
