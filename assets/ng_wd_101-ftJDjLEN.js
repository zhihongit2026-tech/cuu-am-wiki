const name = "Lĩnh Hội Nội Công Võ Đang";
const Photo = "icon/neigong/ng_wd_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_wd_003", "BufferLevel": "4", "DexAdd": "32", "IngAdd": "64", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "32", "StaAdd": "63", "StrAdd": "128", "MaxHPAdd": "3990", "MaxMPAdd": "990", "MaxParryAdd": "1930", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_wd_003", "BufferLevel": "4", "DexAdd": "38", "IngAdd": "77", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "38", "StaAdd": "77", "StrAdd": "154", "MaxHPAdd": "4800", "MaxMPAdd": "1195", "MaxParryAdd": "2300", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_wd_004", "BufferLevel": "5", "DexAdd": "38", "IngAdd": "221", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "74", "StaAdd": "95", "StrAdd": "166", "MaxHPAdd": "6810", "MaxMPAdd": "2000", "MaxParryAdd": "5670", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_wd_005", "BufferLevel": "5", "DexAdd": "74", "IngAdd": "258", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "105", "StaAdd": "105", "StrAdd": "187", "MaxHPAdd": "8310", "MaxMPAdd": "2460", "MaxParryAdd": "7110", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_wd_101", "BufferLevel": "1", "DexAdd": "94", "IngAdd": "346", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "112", "StaAdd": "147", "StrAdd": "221", "MaxHPAdd": "10500", "MaxMPAdd": "3090", "MaxParryAdd": "8040", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_wd_003_4": '<span style="color:#FF3030">Kim Đan Độ Kiếp</span>：Khi khí huyết thấp hơn 30% bị tấn công, trong 5 giây hồi phục nhanh 30% giá trị khí huyết tối đa, giãn cách 100 giây<br/><span style="color:#FF3030">Thượng Thanh Vô Cực</span>：Tốc độ bật nhảy Phù Diêu Bộ Pháp +3<br>Khi chuyển sang vận hành nội công này, Kim Đan Độ Kiếp sẽ tiến vào thời gian hồi khí 15 giây', "buf_ng_wd_004_5": 'Khi tấn công, có tỷ lệ nhất định khiến mục tiêu bị “Chấn Thương”: Mỗi lần bị tấn công đều chịu thêm sát thương Dương, duy trì 16 giây.<br/><span style="color:#FF3030">Thuần Dương Vô Cực：</span>Trong thời gian mục tiêu bị “Chấn Thương”, sau khi xuất chiêu 3 lần, nếu cưỡng ép xuất chiêu lần nữa sẽ bị “Nội Thương Gia Trọng”: Phong chiêu và cấm khinh công 3 giây.<br/>Kích hoạt “Nội Thương Gia Trọng” sẽ loại bỏ “Chấn Thương”; nếu chưa kích hoạt “Nội Thương Gia Trọng”, khi “Chấn Thương” kết thúc sẽ truy gia một lần hiệu quả “Nội Thương Gia Trọng”.', "buf_ng_wd_005_5": '<span style="color:#FF3030">Hào Lệnh Thiên Hạ</span>：Khi tấn công có tỷ lệ tăng 30% sát thương tất cả chiêu thức bản thân, duy trì 15 giây.<br><span style="color:#9932CD">Thùy Dữ Tranh Phong</span>：Khi bị tấn công có tỷ lệ khiến bản thân trong một khoảng thời gian tăng 30% miễn thương, và liên tục hồi phục khí huyết, duy trì 15 giây.<br><span style="color:#CFB53B">Võ Lâm Chí Tôn</span>：Trong một khoảng thời gian, có thể đồng thời kích hoạt hiệu quả “Thùy Dữ Tranh Phong” và “Hào Lệnh Thiên Hạ”.', "buf_ng_wd_101_1": '<span style="color:#FF3030">Hóa Khí</span>: Khi bị tấn công có tỷ lệ nhất định hóa kình hấp thụ 30% sát thương, và hồi phục một lượng khí huyết nhất định cho bản thân.<br><span style="color:#9932CD">Dẫn Kình</span>: Khi bị tấn công có tỷ lệ nhất định dẫn dắt triệt tiêu 30% sát thương, và gây cho đối phương một lượng Nhu sát thương nhất định.<br><span style="color:#CFB53B">Thái Cực Vi Đạo</span>: Khi “Hóa Khí” và “Dẫn Kình” kích hoạt khiến tất cả sát thương chiêu thức của bản thân tăng 10%, tối đa cộng dồn 5 tầng, sau khi tấn công sẽ bị loại bỏ, duy trì 10 giây.<br>Khi chuyển sang vận hành nội công này, Thái Cực Vi Đạo sẽ vào thời gian hồi khí 15 giây' };
const ng_wd_101 = {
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
  ng_wd_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
