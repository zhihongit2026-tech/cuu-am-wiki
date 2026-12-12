const name = "Cửu Dương Thần Công";
const Photo = "icon/neigong/ng_jysg.png";
const anger = "150";
const school = "Thuộc về: Giang Hồ";
const level = [{ "now": "427050", "sum": 0, "data": { "DexAdd": "37", "IngAdd": "44", "Level": "1", "NeiGongLevel": "48", "SpiAdd": "39", "StaAdd": "47", "StrAdd": "41", "MaxHPAdd": "2590", "MaxMPAdd": "650", "MaxParryAdd": "2060", "MinMagicDefAdd": "60" }, "level": "Xuất Thần Nhập Hóa" }, { "now": "508250", "sum": 427050, "data": { "DexAdd": "51", "IngAdd": "61", "Level": "2", "NeiGongLevel": "62", "SpiAdd": "54", "StaAdd": "64", "StrAdd": "57", "MaxHPAdd": "3570", "MaxMPAdd": "895", "MaxParryAdd": "2850", "MinMagicDefAdd": "85" }, "level": "Vô Dữ Luận Tỉ" }, { "now": "596450", "sum": 935300, "data": { "DexAdd": "68", "IngAdd": "80", "Level": "3", "NeiGongLevel": "76", "SpiAdd": "71", "StaAdd": "84", "StrAdd": "75", "MaxHPAdd": "4740", "MaxMPAdd": "1185", "MaxParryAdd": "3780", "MinMagicDefAdd": "110" }, "level": "Thần Công Cái Thế" }, { "now": "691750", "sum": 1531750, "data": { "DexAdd": "86", "IngAdd": "102", "Level": "4", "NeiGongLevel": "90", "SpiAdd": "90", "StaAdd": "105", "StrAdd": "95", "MaxHPAdd": "5940", "MaxMPAdd": "1485", "MaxParryAdd": "4740", "MinMagicDefAdd": "140" }, "level": "Kinh Thế Hãi Tục" }, { "now": "794100", "sum": 2223500, "data": { "DexAdd": "106", "IngAdd": "125", "Level": "5", "NeiGongLevel": "104", "SpiAdd": "110", "StaAdd": "129", "StrAdd": "117", "MaxHPAdd": "7290", "MaxMPAdd": "1830", "MaxParryAdd": "5850", "MinMagicDefAdd": "165" }, "level": "Siêu Phàm Nhập Thánh" }, { "now": "903500", "sum": 3017600, "data": { "DexAdd": "127", "IngAdd": "150", "Level": "6", "NeiGongLevel": "118", "SpiAdd": "132", "StaAdd": "154", "StrAdd": "140", "MaxHPAdd": "8760", "MaxMPAdd": "2190", "MaxParryAdd": "7110", "MinMagicDefAdd": "190" }, "level": "Thiên Nhân Hợp Nhất" }, { "now": "1019950", "sum": 3921100, "data": { "DexAdd": "151", "IngAdd": "178", "Level": "7", "NeiGongLevel": "132", "SpiAdd": "157", "StaAdd": "182", "StrAdd": "166", "MaxHPAdd": "10380", "MaxMPAdd": "2590", "MaxParryAdd": "8370", "MinMagicDefAdd": "215" }, "level": "Thâm Tàng Bất Lộ" }, { "now": "1143500", "sum": 4941050, "data": { "DexAdd": "175", "IngAdd": "206", "Level": "8", "NeiGongLevel": "146", "SpiAdd": "182", "StaAdd": "211", "StrAdd": "193", "MaxHPAdd": "12030", "MaxMPAdd": "3010", "MaxParryAdd": "9690", "MinMagicDefAdd": "240" }, "level": "Thâm Bất Khả Trắc" }, { "now": "1274050", "sum": 6084550, "data": { "DexAdd": "199", "IngAdd": "235", "Level": "9", "NeiGongLevel": "160", "SpiAdd": "207", "StaAdd": "240", "StrAdd": "219", "MaxHPAdd": "13650", "MaxMPAdd": "3410", "MaxParryAdd": "11040", "MinMagicDefAdd": "270" }, "level": "Phản Phác Quy Chân" }];
const shuxing = "Dương Cương";
const buffer = {};
const ng_jysg = {
  name,
  Photo,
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
  ng_jysg as default,
  level,
  name,
  school,
  shuxing
};
