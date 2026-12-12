const name = "Lĩnh Hội Nội Công Cẩm Y";
const Photo = "icon/neigong/ng_jy_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_jy_003", "BufferLevel": "4", "DexAdd": "64", "IngAdd": "64", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "32", "StaAdd": "63", "StrAdd": "96", "MaxHPAdd": "3990", "MaxMPAdd": "990", "MaxParryAdd": "2450", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_jy_003", "BufferLevel": "4", "DexAdd": "77", "IngAdd": "77", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "38", "StaAdd": "77", "StrAdd": "115", "MaxHPAdd": "4800", "MaxMPAdd": "1195", "MaxParryAdd": "2950", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_jy_004", "BufferLevel": "5", "DexAdd": "113", "IngAdd": "70", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "99", "StaAdd": "84", "StrAdd": "228", "MaxHPAdd": "7530", "MaxMPAdd": "1820", "MaxParryAdd": "6360", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_jy_005", "BufferLevel": "5", "DexAdd": "175", "IngAdd": "102", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "88", "StaAdd": "147", "StrAdd": "218", "MaxHPAdd": "9390", "MaxMPAdd": "2190", "MaxParryAdd": "6840", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_jy_101", "BufferLevel": "1", "DexAdd": "138", "IngAdd": "138", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "138", "StaAdd": "169", "StrAdd": "337", "MaxHPAdd": "11640", "MaxMPAdd": "2800", "MaxParryAdd": "9210", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Dương Cương";
const buffer = { "buf_ng_jy_003_4": '<span style="color:#FF3030">Túc Sát Nhất Kích</span>：Mỗi lần xuất chiêu tấn công đều có tỷ lệ tích lũy một luồng sát khí: Tăng 18 điểm tí lực, sau khi tích lũy 7 lần do khí cơ dẫn dắt, giải phóng toàn bộ sát khí, gây sát thương ngoại công tương đương tí lực, đối với kẻ địch có khí huyết thấp hơn 30% gây thêm sát thương ngoại công bằng (8% sinh mệnh mục tiêu đã mất)<br/><span style="color:#FF3030">Nhân Mã Như Nhất</span>：Khi cưỡi ngựa thời gian duy trì “Tật Bôn” kéo dài 100%', "buf_ng_jy_004_5": 'Mỗi cách 25 giây nhận được hiệu quả “Truy Sát”: 12 lần tấn công tiếp theo bỏ qua đỡ đòn tăng 28%, và đính kèm lượng lớn sát thương Cương.<br/><span style="color:#FF3030">Huyền Thiên Nghịch Lân：</span>Khi bị tấn công trực tiếp, có tỷ lệ nhất định khiến bản thân phẫn nộ, sát thương chiêu thức phải chịu giảm 18%, duy trì 16 giây.', "buf_ng_jy_005_5": '<span style="color:#FF3030">Âm Hồn Phụ Thể</span>：Khi bị tấn công có khả năng trong 3 giây miễn dịch tất cả sát thương chiêu thức, và trong 7 giây sau đó giảm miễn 35% tất cả sát thương đính kèm (bao gồm nội công và chiêu thức), khi tấn công có tỷ lệ trong 10 giây tăng 20% sát thương.', "buf_ng_jy_101_1": '<span style="color:#FF3030">Điệp Huyết Hung Linh</span>: Khi tấn công có xác suất nhất định khiến bản thân trong 10 giây tăng 20% sát thương chiêu thức và 10% sát thương bạo kích (kết thúc vào thời gian hồi khí 20 giây).<br><span style="color:#FF3030">Hung Linh Hộ Thể</span>: Khi bị tấn công có xác suất nhất định khiến bản thân trong 10 giây giảm 25% sát thương chiêu thức (kết thúc vào thời gian hồi khí 25 giây).<br><span style="color:#9932CD">Tu La Lâm Thế</span>: Tấn công dưới trạng thái Điệp Huyết Hung Linh sẽ thêm cho đối phương trạng thái “Huyết Tế” duy trì 5 giây và khi trạng thái kết thúc sẽ chịu Dương sát thương bằng 30% tổng lượng sát thương nhận được trong trạng thái “Huyết Tế” hoặc khi bị tấn công dưới trạng thái Hung Linh Hộ Thể sẽ thêm cho bản thân 5 tầng trạng thái “Tu La” duy trì 5 giây: Khi bị tấn công sẽ hồi phục 350 điểm khí huyết (nhận thêm từ giá trị ác hành của bản thân, hồi phục tối đa 1000 điểm, mỗi lần hồi phục khấu trừ một tầng “Tu La”) (Sau khi bất kỳ hiệu quả nào của trạng thái “Huyết Tế” và trạng thái “Tu La” kích hoạt sẽ vào thời gian hồi khí 75 giây)' };
const ng_jy_101 = {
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
  ng_jy_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
