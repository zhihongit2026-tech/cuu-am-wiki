const name = "Lĩnh Hội Nội Công Nga Mi";
const Photo = "icon/neigong/ng_em_101.png";
const summary = 'Nghiên tu nội công, càng lên cao, càng truy cầu"Ôn Tập"-"Lĩnh Hội".Luyện tập nhiều, mới có mới được, sở học do bản thân, vô biên vô tận.';
const anger = "";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "560", "sum": 0, "data": { "BufferID": "buf_ng_em_003", "BufferLevel": "4", "DexAdd": "64", "IngAdd": "128", "Level": "1", "NeiGongLevel": "67", "SpiAdd": "32", "StaAdd": "63", "StrAdd": "32", "MaxHPAdd": "3720", "MaxMPAdd": "1060", "MaxParryAdd": "1800", "MinMagicDefAdd": "95" }, "level": "Sở Hướng Phi Mị" }, { "now": "840", "sum": 560, "data": { "BufferID": "buf_ng_em_003", "BufferLevel": "4", "DexAdd": "77", "IngAdd": "154", "Level": "2", "NeiGongLevel": "77", "SpiAdd": "38", "StaAdd": "77", "StrAdd": "38", "MaxHPAdd": "4470", "MaxMPAdd": "1275", "MaxParryAdd": "2150", "MinMagicDefAdd": "115" }, "level": "Thần Công Cái Thế" }, { "now": "1120", "sum": 1400, "data": { "BufferID": "buf_ng_em_004", "BufferLevel": "5", "DexAdd": "131", "IngAdd": "209", "Level": "3", "NeiGongLevel": "105", "SpiAdd": "53", "StaAdd": "97", "StrAdd": "103", "MaxHPAdd": "6870", "MaxMPAdd": "1980", "MaxParryAdd": "6030", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "1400", "sum": 2520, "data": { "BufferID": "buf_ng_em_005", "BufferLevel": "5", "DexAdd": "143", "IngAdd": "245", "Level": "4", "NeiGongLevel": "121", "SpiAdd": "95", "StaAdd": "115", "StrAdd": "131", "MaxHPAdd": "8430", "MaxMPAdd": "2430", "MaxParryAdd": "7710", "MinMagicDefAdd": "195" }, "level": "Thâm Tàng Bất Lộ" }, { "now": 0, "sum": 3920, "data": { "BufferID": "buf_ng_em_101", "BufferLevel": "1", "DexAdd": "166", "IngAdd": "322", "Level": "5", "NeiGongLevel": "141", "SpiAdd": "171", "StaAdd": "147", "StrAdd": "114", "MaxHPAdd": "10560", "MaxMPAdd": "3070", "MaxParryAdd": "9240", "MinMagicDefAdd": "235" }, "level": "Thâm Bất Khả Trắc" }];
const shuxing = "Âm Nhu";
const buffer = { "buf_ng_em_003_4": '<span style="color:#FF3030">Thư Hoạt Kinh Mạch</span>：Mỗi lần xuất chiêu tấn công đều có thể hồi phục 2% khí huyết tối đa trong 5 giây, có tỷ lệ hồi phục gấp đôi khí huyết<br/><span style="color:#FF3030">Lăng Không Hoán Khí</span>：Sau khi Xuyên Vân Túng có thể Lăng Không Hoán Khí, trong 3 giây có thể liên tục Xuyên Vân Túng<br>Giới hạn nội lực tăng 200 điểm, cương khí tăng 20', "buf_ng_em_004_5": 'Kẻ địch có ý đồ tấn công bản thân, có tỷ lệ nhất định bị “Hàn Ý Xâm Nhập” thấu xương, ngắt chiêu thức mục tiêu, và gây khựng ngắn.<br/>Khi bị tấn công, có tỷ lệ nhất định kích hoạt <span style="color:#FF3030">Ngọc Khiết Băng Thanh：</span> Loại bỏ phần lớn trạng thái tiêu cực của bản thân, hồi phục một lượng nhỏ sức bền đỡ đòn, đỡ đòn ngoại công và hóa giải nội công tăng 18, trong 15 giây tấn công đính kèm sát thương Âm.', "buf_ng_em_005_5": '<span style="color:#FF3030">Niết Bàn Hóa Cảnh</span>：Tấn công hoặc bị tấn công đều có thể nhận được khiên hộ thể, hấp thụ sát thương đồng thời gây sát thương Dương liên tục cho xung quanh, và giảm phòng ngự nội công của mục tiêu, duy trì 10 giây.<br><span style="color:#9932CD">Bất luận khiên hộ thể biến mất bằng cách nào, đều sẽ gây một lần sát thương nổ cho xung quanh, khiến sát thương tấn công của mục tiêu bị trúng phải giảm 30%, duy trì 10 giây.</span>', "buf_ng_em_101_1": '<span style="color:#FF3030">Hoa Khai Hữu Thời</span>: Mỗi lần tấn công có thể nhận một tầng trạng thái “Hoa Khai”, cộng dồn sau 6 tầng sẽ loại bỏ và nhận trạng thái “Hoa Khai Hữu Thời” khiến sát thương bản thân tăng 15%, sát thương bạo kích tăng 30%, bạo kích kẻ địch có thể hồi phục 5% khí huyết đã tổn thất cho bản thân, sau khi tổng số lần tấn công đạt 3 lần sẽ bị loại bỏ. (Sử dụng một số ít võ học giang hồ sẽ lập tức xóa bỏ “Hoa Khai” và “Hoa Khai Hữu Thời”)<br><span style="color:#FF3030">Hoa Lạc Vô Kỳ</span>: Mỗi lần bị tấn công có thể nhận một tầng trạng thái “Hoa Lạc”, cộng dồn sau 6 tầng sẽ loại bỏ và nhận trạng thái “Hoa Lạc Vô Kỳ” khiến bản thân khi bị tấn công có thể chống đỡ 30% sát thương, sau khi tổng số lần bị tấn công đạt 3 lần sẽ bị loại bỏ。<br><span style="color:#9932CD">Thanh Liên Tụ Hồn</span>: Chống đỡ một lần sát thương chí mạng, lập tức hồi phục 30% khí huyết, và thi triển một lần 【Kim Đỉnh Phật Quang】 cho bản thân cùng hiệu quả Hoàng Bá Thể 2 giây, đồng thời đẩy lui mục tiêu kẻ địch xung quanh và khiến chúng bị định thân 3 giây, thời gian điều tức 120 giây. (Mỗi khi định thân được một mục tiêu kẻ địch đều có thể khiến thời gian điều tức của Thanh Liên Tụ Hồn giảm 5 giây, giảm tối đa xuống còn 70 giây).' };
const ng_em_101 = {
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
  ng_em_101 as default,
  level,
  name,
  school,
  shuxing,
  summary
};
