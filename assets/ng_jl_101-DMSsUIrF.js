const name = "Lĩnh Hội Nội Công Cực Lạc";
const Photo = "icon/neigong/ng_jl_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_jl_003", "BufferLevel": "4", "DexAdd": "64", "IngAdd": "64", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "32", "StaAdd": "31", "StrAdd": "128", "MaxHPAdd": "3720", "MaxMPAdd": "1060", "MaxParryAdd": "2440", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_jl_003", "BufferLevel": "4", "DexAdd": "77", "IngAdd": "77", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "38", "StaAdd": "38", "StrAdd": "154", "MaxHPAdd": "4470", "MaxMPAdd": "1275", "MaxParryAdd": "2930", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_jl_004", "BufferLevel": "5", "DexAdd": "90", "IngAdd": "182", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "102", "StaAdd": "99", "StrAdd": "121", "MaxHPAdd": "6960", "MaxMPAdd": "1960", "MaxParryAdd": "6930", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_jl_005", "BufferLevel": "5", "DexAdd": "117", "IngAdd": "206", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "131", "StaAdd": "136", "StrAdd": "140", "MaxHPAdd": "8700", "MaxMPAdd": "2360", "MaxParryAdd": "8430", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_jl_006", "BufferLevel": "5", "DexAdd": "134", "IngAdd": "272", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "138", "StaAdd": "177", "StrAdd": "199", "MaxHPAdd": "10950", "MaxMPAdd": "2980", "MaxParryAdd": "9150", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Thái Cực";
const buffer = { "buf_ng_jl_003_4": '<span style="color:#FF3030">Kinh Tâm Động Phách</span>：Mỗi tấn công 6 lần, 4 lần tấn công tiếp theo đều khiến bản thân hồi phục khí huyết (giá trị hồi phục bằng 50% sát thương vũ khí hiện tại, có tỷ lệ hồi phục 100% sát thương vũ khí hiện tại)<br/><span style="color:#FF3030">Hợp Hoan Mật</span>：Vận hành Hợp Hoan Quyết hoàn thành luyện nhóm, khiến bản thân mỗi giây hồi phục thêm 2 điểm khinh công, duy trì 60 phút', "buf_ng_jl_004_5": 'Khi tấn công, có tỷ lệ nhất định nhập ma, nhận được hiệu quả “Vạn Tượng Giai Ma” và 4 tầng hiệu quả “Ma Tướng”.<br/><span style="color:#FF3030">Vạn Tượng Giai Ma：</span>Khi bạo kích hút 150% sát thương vũ khí bản thân thành khí huyết, duy trì 12 giây.<br/><span style="color:#9932CD">Ma Tướng：</span>Sát thương bạo kích tăng 30%, sau mỗi lần bạo kích loại bỏ một tầng “Ma Tướng”, duy trì 15 giây.', "buf_ng_jl_005_5": '<span style="color:#FF3030">Hệ Phong Điệp Huyết</span>：Tấn công có tỷ lệ nhất định khiến mục tiêu liên tục chảy máu, duy trì 10 giây.<br><span style="color:#9932CD">Bộ Ảnh Thị Huyết</span>：Khi tấn công mục tiêu đang trúng “Hệ Phong Điệp Huyết”, hút khí huyết (mỗi 0.5 giây kích hoạt tối đa một lần, giá trị bằng 200% sát thương vũ khí hiện tại), trong thời gian duy trì tỷ lệ bạo kích bản thân tăng 6%.', "buf_ng_jl_006_5": '<span style="color:#FF3030">Cô Lang Thôn Nguyệt</span>：Trong thời gian ngắn liên tục tấn công cùng một mục tiêu 6 lần, 3 lần tấn công tiếp theo vào hắn có thể hút 60% sát thương thành khí huyết。<br><span style="color:#9932CD">Phệ Quang Lưu Ảnh</span>：Khi lượng máu bản thân cao hơn 70%, tấn công mục tiêu có tỷ lệ nhất định nhận được một tầng trạng thái “Ngưng Huyết”, khiến tiêu hao nội lực khi xuất chiêu giảm 2%, duy trì 100 giây, tối đa có thể cộng dồn 15 tầng, dưới trạng thái đó và khi lượng máu bản thân thấp hơn 30% bị tấn công sẽ tiêu hao tất cả trạng thái Ngưng Huyết để hồi phục khí huyết và nộ khí, tầng số càng nhiều, lượng hồi phục càng nhiều.' };
const ng_jl_101 = {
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
  ng_jl_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
