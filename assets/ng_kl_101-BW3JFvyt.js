const name = "Lĩnh Hội Nội Công Côn Lôn";
const Photo = "icon/neigong/ng_kl_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_kl_003", "BufferLevel": "4", "DexAdd": "96", "IngAdd": "96", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "64", "StaAdd": "32", "StrAdd": "32", "MaxHPAdd": "3570", "MaxMPAdd": "1095", "MaxParryAdd": "2290", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_kl_003", "BufferLevel": "4", "DexAdd": "115", "IngAdd": "115", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "77", "StaAdd": "38", "StrAdd": "38", "MaxHPAdd": "4290", "MaxMPAdd": "1320", "MaxParryAdd": "2790", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_kl_004", "BufferLevel": "5", "DexAdd": "167", "IngAdd": "184", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "103", "StaAdd": "73", "StrAdd": "68", "MaxHPAdd": "6750", "MaxMPAdd": "2010", "MaxParryAdd": "6180", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_kl_005", "BufferLevel": "5", "DexAdd": "168", "IngAdd": "248", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "140", "StaAdd": "86", "StrAdd": "88", "MaxHPAdd": "8190", "MaxMPAdd": "2490", "MaxParryAdd": "7620", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_kl_006", "BufferLevel": "5", "DexAdd": "184", "IngAdd": "362", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "166", "StaAdd": "107", "StrAdd": "101", "MaxHPAdd": "10170", "MaxMPAdd": "3170", "MaxParryAdd": "8820", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Âm Nhu";
const buffer = { "buf_ng_kl_003_4": 'Dùng nội lực phòng ngự bản thân, có tỷ lệ làm chấn thương kẻ địch tấn công mình, khiến kinh mạch huyệt đạo hạ bàn đối phương hỗn loạn, chịu hiệu quả xấu “Bộ Lý Bàn San”.<br><span style="color:#FF3030">Bộ Lý Bàn San</span>: Mục tiêu bị ảnh hưởng mỗi lần ra chiêu đều sẽ tự chấn thương bản thân gây ra một lượng Âm sát thương nhất định (mỗi 2 giây kích hoạt tối đa một lần); và mỗi lần di chuyển đều khiến hành động của bản thân trở nên chậm chạp hơn, ngừng di chuyển có thể từ từ giảm bớt triệu chứng.<br><span style="color:#FF3030">Kiểu Kiện Thân Tư</span>: Bản thân khi sử dụng khinh công có 30% xác suất hồi lại 18 điểm giá trị khinh công.', "buf_ng_kl_004_5": '<span style="color:#FF3030">Thất Điều Âm Luật</span>: Mỗi lần tấn công mục tiêu, có tỷ lệ gây Âm sát thương cho mục tiêu và kẻ địch trong phạm vi 4 mét xung quanh (sau khi có hiệu quả sẽ vào trạng thái điều tức ngắn).<br><span style="color:#FF3030">Duyệt Nhĩ Âm Luật</span>: Mỗi lần bị tấn công, có tỷ lệ hồi phục khí huyết cho bản thân và đồng đội trong phạm vi 4 mét xung quanh (sau khi có hiệu quả sẽ vào trạng thái điều tức ngắn).<br><span style="color:#CFB53B">Cầm Sắt Điều Hòa</span>: Trong vòng 10 giây sau khi kích hoạt một loại âm luật, tăng nhẹ tỷ lệ kích hoạt âm luật thứ hai và giảm mạnh thời gian điều tức của nó, nếu kích hoạt thành công âm luật thứ hai, hiệu quả âm luật thứ hai tăng 100% (hiệu quả tăng tối đa 10 lần), đồng thời trong thời gian kích hoạt tùy theo loại âm luật mà tăng thêm cho bản thân 10% sát thương chiêu thức hoặc 10% phòng ngự, hiệu quả kết thúc vào trạng thái điều tức.', "buf_ng_kl_005_5": '<span style="color:#FF3030">Thanh Phong Phất Diện</span>: Khi bạo kích người khác hoặc bị bạo kích, nhận 1 tầng “Thanh Phong Phất Diện”, giúp bản thân giảm 10% sát thương bạo kích phải chịu, duy trì 15 giây, trong thời gian đó mỗi lần bạo kích người khác hoặc bị bạo kích tăng thêm 1 tầng, tối đa 5 tầng. (Cộng dồn tầng không tăng thời gian duy trì, hiệu quả kết thúc vào trạng thái điều tức)<br><span style="color:#FF3030">Ý Khí Phong Phát</span>: “Thanh Phong Phất Diện” kết thúc, dựa theo số tầng bị loại bỏ mà nhận hiệu quả số tầng tương ứng, mỗi tầng tăng 10% sát thương chiêu thức và sát thương bạo kích của bản thân, bạo kích kẻ địch 1 lần loại bỏ 1 tầng, hoặc biến mất sau 10 giây。<br><span style="color:#CFB53B">Tiên Phong Đạo Cốt</span>: “Ý Khí Phong Phát” kết thúc bình thường, thì mỗi tầng “Ý Khí Phong Phát” chưa bị tiêu hao đều có thể khiến thời gian điều tức “Thanh Phong Phất Diện” giảm 5 giây.', "buf_ng_kl_006_5": 'Mỗi lần tấn công mục tiêu chưa đỡ đòn có tỷ lệ quán nội lực vào mục tiêu, gieo xuống “Côn Luân Kình”, giữa hai bên hình thành một sợi dây dẫn Côn Luân, khiến đối phương không thể thoát khỏi sự khống chế của mình, duy trì 10 giây. (Tấn công càng gần mục tiêu, tỷ lệ kích hoạt càng cao)<br><span style="color:#FF3030">Côn Luân Kình</span>: Mỗi giây gây Âm sát thương và giảm tốc 50%; đồng thời khi gây sát thương có tỷ lệ kéo dài “Côn Luân Kình” thêm 2 giây.<br><span style="color:#FF3030">Côn Luân Dẫn - Hóa Kình Vi Khí</span>: Khi dây dẫn tồn tại, có thể liên tục hồi phục khí huyết bản thân。<br><span style="color:#CFB53B">Côn Luân Dẫn - Tiến Thoái Duy Cốc</span>: Khi khoảng cách hai bên lớn hơn 12 mét, dây dẫn Côn Luân mất hiệu lực, mục tiêu chịu sát thương một lần và bị cứng đờ 3 giây; còn khi khoảng cách hai bên nhỏ hơn 4 mét, sẽ khiến mục tiêu bị định thân.' };
const ng_kl_101 = {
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
  ng_kl_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
