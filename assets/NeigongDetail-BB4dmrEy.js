import { _ as _export_sfc, o as onMounted, a as __vitePreload, c as createElementBlock, b as createBaseVNode, t as toDisplayString, n as normalizeClass, i as withDirectives, m as vModelSelect, F as Fragment, r as renderList, p as createCommentVNode, g as useRoute, d as ref, k as computed, e as openBlock } from "./index-C3-XkY2v.js";
import { _ as __variableDynamicImportRuntimeHelper } from "./dynamic-import-helper-psHdmR6l.js";
const _hoisted_1 = {
  key: 0,
  class: "app-container"
};
const _hoisted_2 = { class: "nav-bar" };
const _hoisted_3 = { class: "scroll-content" };
const _hoisted_4 = { class: "info-card base-card" };
const _hoisted_5 = { class: "main-profile" };
const _hoisted_6 = ["src"];
const _hoisted_7 = { class: "ng-text" };
const _hoisted_8 = { class: "ng-name" };
const _hoisted_9 = { class: "ng-tags" };
const _hoisted_10 = { class: "tag tag-school" };
const _hoisted_11 = ["innerHTML"];
const _hoisted_12 = { class: "level-card base-card" };
const _hoisted_13 = { class: "level-row" };
const _hoisted_14 = ["value"];
const _hoisted_15 = {
  key: 0,
  class: "stats-card base-card"
};
const _hoisted_16 = { class: "wiki-table" };
const _hoisted_17 = { class: "s-label" };
const _hoisted_18 = { class: "s-base txt-center" };
const _hoisted_19 = { class: "s-max txt-right" };
const _hoisted_20 = {
  key: 1,
  class: "stats-card base-card"
};
const _hoisted_21 = { class: "wiki-table" };
const _hoisted_22 = { class: "s-label" };
const _hoisted_23 = { class: "s-val-fixed txt-right" };
const _hoisted_24 = {
  key: 2,
  class: "buffer-card base-card"
};
const _hoisted_25 = ["innerHTML"];
const _hoisted_26 = {
  key: 3,
  class: "stats-card base-card"
};
const _hoisted_27 = { class: "cost-row" };
const _hoisted_28 = { class: "c-red" };
const _hoisted_29 = { class: "cost-row" };
const _hoisted_30 = {
  key: 1,
  class: "loading-screen"
};
const _sfc_main = {
  __name: "NeigongDetail",
  setup(__props) {
    const route = useRoute();
    const neigongData = ref(null);
    const selectedIndex = ref(0);
    onMounted(async () => {
      try {
        const id = route.params.id;
        const module = await __variableDynamicImportRuntimeHelper(/* @__PURE__ */ Object.assign({ "../assets/data/neigong/_list.json": () => __vitePreload(() => import("./_list-BSuQew2m.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_bg_001.json": () => __vitePreload(() => import("./ng_bg_001-C4OFUzau.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_bg_002.json": () => __vitePreload(() => import("./ng_bg_002-DYGTKkwq.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_bh_001.json": () => __vitePreload(() => import("./ng_bh_001-CrP8q5Eg.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_bh_002.json": () => __vitePreload(() => import("./ng_bh_002-BSUUZ2fs.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_bh_003.json": () => __vitePreload(() => import("./ng_bh_003-BoTkQV_X.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_cf_001.json": () => __vitePreload(() => import("./ng_cf_001-DeucwLxs.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_cf_002.json": () => __vitePreload(() => import("./ng_cf_002-CtRNjJuc.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_dm_001.json": () => __vitePreload(() => import("./ng_dm_001-Bd4ZIw15.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_dm_002.json": () => __vitePreload(() => import("./ng_dm_002-BeLrK07d.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_dth_001.json": () => __vitePreload(() => import("./ng_dth_001-Vx5-wDJH.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_em_001.json": () => __vitePreload(() => import("./ng_em_001-9qvirsNl.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_em_002.json": () => __vitePreload(() => import("./ng_em_002-Cefcej0q.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_em_003.json": () => __vitePreload(() => import("./ng_em_003-DMh0z5LP.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_em_004.json": () => __vitePreload(() => import("./ng_em_004-DijzHCgF.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_em_005.json": () => __vitePreload(() => import("./ng_em_005-W1FFuUhT.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_em_006.json": () => __vitePreload(() => import("./ng_em_006-Bb0v8a_R.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_em_101.json": () => __vitePreload(() => import("./ng_em_101-CxiAgZ51.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_emqj_001.json": () => __vitePreload(() => import("./ng_emqj_001-DFfN_5r9.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gb_001.json": () => __vitePreload(() => import("./ng_gb_001-COoSA3_p.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gb_002.json": () => __vitePreload(() => import("./ng_gb_002-DGe8nqMy.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gb_003.json": () => __vitePreload(() => import("./ng_gb_003-C4gpmaw2.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gb_004.json": () => __vitePreload(() => import("./ng_gb_004-B7C3MSnj.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gb_005.json": () => __vitePreload(() => import("./ng_gb_005-BPYlYO91.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gb_006.json": () => __vitePreload(() => import("./ng_gb_006-DmVxksld.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gb_101.json": () => __vitePreload(() => import("./ng_gb_101-EcLzSlIY.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gbqj_001.json": () => __vitePreload(() => import("./ng_gbqj_001-yhoPMPMW.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gm_001.json": () => __vitePreload(() => import("./ng_gm_001-7_o0pHu7.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_gm_002.json": () => __vitePreload(() => import("./ng_gm_002-ClL0agqa.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_hs_001.json": () => __vitePreload(() => import("./ng_hs_001-CpdFN14i.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_hs_002.json": () => __vitePreload(() => import("./ng_hs_002-BA162oYS.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_001.json": () => __vitePreload(() => import("./ng_jh_001-BEQxXHnf.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_101.json": () => __vitePreload(() => import("./ng_jh_101-CI_1xQu0.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_102.json": () => __vitePreload(() => import("./ng_jh_102-CDX_mQk3.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_103.json": () => __vitePreload(() => import("./ng_jh_103-kHVhvT2Z.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_104.json": () => __vitePreload(() => import("./ng_jh_104-Cye0sSNb.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_105.json": () => __vitePreload(() => import("./ng_jh_105-CfkPrGKa.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_106.json": () => __vitePreload(() => import("./ng_jh_106-DG5ClJZR.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_107.json": () => __vitePreload(() => import("./ng_jh_107-N2ky7YWj.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_108.json": () => __vitePreload(() => import("./ng_jh_108-VRuY0UWD.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_201.json": () => __vitePreload(() => import("./ng_jh_201-Cwb7FT4q.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_202.json": () => __vitePreload(() => import("./ng_jh_202-o9gSu8th.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_203.json": () => __vitePreload(() => import("./ng_jh_203-ClcLE1zD.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_204.json": () => __vitePreload(() => import("./ng_jh_204-CSSF-Rv1.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_205.json": () => __vitePreload(() => import("./ng_jh_205-DpTwpmG1.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_206.json": () => __vitePreload(() => import("./ng_jh_206-Ba4K0zoh.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_207.json": () => __vitePreload(() => import("./ng_jh_207-CgjN1RKy.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_208.json": () => __vitePreload(() => import("./ng_jh_208-D4j-DoR7.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_209.json": () => __vitePreload(() => import("./ng_jh_209-PRqQSxuU.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_210.json": () => __vitePreload(() => import("./ng_jh_210-Dw6EutTT.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_211.json": () => __vitePreload(() => import("./ng_jh_211-DWjnM_Fe.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_212.json": () => __vitePreload(() => import("./ng_jh_212-D9ni9xiH.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_213.json": () => __vitePreload(() => import("./ng_jh_213-GzDdyqo_.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_214.json": () => __vitePreload(() => import("./ng_jh_214-C6bIwdad.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_216.json": () => __vitePreload(() => import("./ng_jh_216-CJm3Ijch.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_217.json": () => __vitePreload(() => import("./ng_jh_217-BgQKmM4I.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_218.json": () => __vitePreload(() => import("./ng_jh_218-B0u-cHcx.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_219.json": () => __vitePreload(() => import("./ng_jh_219-CtwUSLsG.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_301.json": () => __vitePreload(() => import("./ng_jh_301-BeJJsoN7.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_302.json": () => __vitePreload(() => import("./ng_jh_302-DpjOBgen.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_303.json": () => __vitePreload(() => import("./ng_jh_303-B2T-bmIX.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_304.json": () => __vitePreload(() => import("./ng_jh_304-B4jPO7cL.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_305.json": () => __vitePreload(() => import("./ng_jh_305-CsxxvN3o.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_306.json": () => __vitePreload(() => import("./ng_jh_306-CaQ31sJ2.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_307.json": () => __vitePreload(() => import("./ng_jh_307-BYrZMjGl.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_401.json": () => __vitePreload(() => import("./ng_jh_401-BdRUoxKf.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_402.json": () => __vitePreload(() => import("./ng_jh_402-BVmsmv3l.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_403.json": () => __vitePreload(() => import("./ng_jh_403-KGNFhW4E.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_404.json": () => __vitePreload(() => import("./ng_jh_404-DuqEvLUg.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_405.json": () => __vitePreload(() => import("./ng_jh_405-4wG8Ldmg.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_406.json": () => __vitePreload(() => import("./ng_jh_406-DhXHsf99.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_407.json": () => __vitePreload(() => import("./ng_jh_407-CCurHbjY.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_501.json": () => __vitePreload(() => import("./ng_jh_501-B2TZhsZe.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_502.json": () => __vitePreload(() => import("./ng_jh_502-CJXLzT-O.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_503.json": () => __vitePreload(() => import("./ng_jh_503-aX524Kma.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_504.json": () => __vitePreload(() => import("./ng_jh_504-Bg48Yxm8.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_505.json": () => __vitePreload(() => import("./ng_jh_505-XHBSEb3D.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_506.json": () => __vitePreload(() => import("./ng_jh_506-CGLr_70o.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jh_507.json": () => __vitePreload(() => import("./ng_jh_507-yruyLndC.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jl_001.json": () => __vitePreload(() => import("./ng_jl_001-Ub-8RlCi.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jl_002.json": () => __vitePreload(() => import("./ng_jl_002-MzJTRyJi.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jl_003.json": () => __vitePreload(() => import("./ng_jl_003-COc3iMd5.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jl_004.json": () => __vitePreload(() => import("./ng_jl_004-BZ10F7m3.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jl_005.json": () => __vitePreload(() => import("./ng_jl_005-C05mEUKU.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jl_006.json": () => __vitePreload(() => import("./ng_jl_006-rxTtAYcQ.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jl_101.json": () => __vitePreload(() => import("./ng_jl_101-DMSsUIrF.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jlqj_001.json": () => __vitePreload(() => import("./ng_jlqj_001-DlA5FUxB.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_01.json": () => __vitePreload(() => import("./ng_jm_01-xDTo8Aq6.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_02.json": () => __vitePreload(() => import("./ng_jm_02-BytUSJyJ.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_03.json": () => __vitePreload(() => import("./ng_jm_03-hC6y9Wpq.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_04.json": () => __vitePreload(() => import("./ng_jm_04-DNoGWdJ6.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_05.json": () => __vitePreload(() => import("./ng_jm_05-BIgMRAz6.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_06.json": () => __vitePreload(() => import("./ng_jm_06-DcANW5Sf.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_07.json": () => __vitePreload(() => import("./ng_jm_07-D7DA5t2h.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_08.json": () => __vitePreload(() => import("./ng_jm_08-CjPiIMNd.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_09.json": () => __vitePreload(() => import("./ng_jm_09-D7Tj9Wme.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_10.json": () => __vitePreload(() => import("./ng_jm_10-mlVeL9fx.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_11.json": () => __vitePreload(() => import("./ng_jm_11-0U4uBuqw.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_12.json": () => __vitePreload(() => import("./ng_jm_12-KnqYkrmw.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_13.json": () => __vitePreload(() => import("./ng_jm_13-Cnsh1TQf.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_14.json": () => __vitePreload(() => import("./ng_jm_14-C7ej1lgN.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_15.json": () => __vitePreload(() => import("./ng_jm_15-Bci8UyOE.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_16.json": () => __vitePreload(() => import("./ng_jm_16-CcV_Iwb_.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_17.json": () => __vitePreload(() => import("./ng_jm_17-v7nro98z.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_18.json": () => __vitePreload(() => import("./ng_jm_18-E1s1tmfu.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jm_19.json": () => __vitePreload(() => import("./ng_jm_19-kn6LTou3.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jy_001.json": () => __vitePreload(() => import("./ng_jy_001-7TvrCDE6.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jy_002.json": () => __vitePreload(() => import("./ng_jy_002-CPWHRXjW.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jy_003.json": () => __vitePreload(() => import("./ng_jy_003-FrlhfBDq.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jy_004.json": () => __vitePreload(() => import("./ng_jy_004-CTiEk57B.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jy_005.json": () => __vitePreload(() => import("./ng_jy_005-BmSjr84P.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jy_006.json": () => __vitePreload(() => import("./ng_jy_006-Cy3Wtg_R.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jy_101.json": () => __vitePreload(() => import("./ng_jy_101-Ckf2AMfe.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jyqj_001.json": () => __vitePreload(() => import("./ng_jyqj_001-Be-4bygd.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jysg.json": () => __vitePreload(() => import("./ng_jysg-Q3mYtGRc.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jyzj.json": () => __vitePreload(() => import("./ng_jyzj-BjuXCEnr.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jz_001.json": () => __vitePreload(() => import("./ng_jz_001-B95GDc5r.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jz_002.json": () => __vitePreload(() => import("./ng_jz_002-CuGx6SXs.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jz_003.json": () => __vitePreload(() => import("./ng_jz_003-wZL1ejQ8.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jz_004.json": () => __vitePreload(() => import("./ng_jz_004-C0FdFzOt.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jz_005.json": () => __vitePreload(() => import("./ng_jz_005-Rsgf9XUf.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jz_006.json": () => __vitePreload(() => import("./ng_jz_006-CTSDdiit.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jz_101.json": () => __vitePreload(() => import("./ng_jz_101-Dzr1RK_O.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_jzqj_001.json": () => __vitePreload(() => import("./ng_jzqj_001-B9eyepj6.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_kl_001.json": () => __vitePreload(() => import("./ng_kl_001-nELGzBug.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_kl_002.json": () => __vitePreload(() => import("./ng_kl_002-DwU1uHWR.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_kl_003.json": () => __vitePreload(() => import("./ng_kl_003-BPUHCw_q.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_kl_004.json": () => __vitePreload(() => import("./ng_kl_004-DuSlkLI9.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_kl_005.json": () => __vitePreload(() => import("./ng_kl_005-CMe6L5w0.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_kl_006.json": () => __vitePreload(() => import("./ng_kl_006-DGqhVwZ_.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_kl_101.json": () => __vitePreload(() => import("./ng_kl_101-BW3JFvyt.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_mj_001.json": () => __vitePreload(() => import("./ng_mj_001-N8YXA6dz.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_mj_002.json": () => __vitePreload(() => import("./ng_mj_002-7MVTBGVI.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_mj_003.json": () => __vitePreload(() => import("./ng_mj_003-DuFTmQ_4.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_mj_004.json": () => __vitePreload(() => import("./ng_mj_004-DuyoI_Gx.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_mj_005.json": () => __vitePreload(() => import("./ng_mj_005-BLozVAEY.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_mj_006.json": () => __vitePreload(() => import("./ng_mj_006-D5gIIjq2.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_mj_101.json": () => __vitePreload(() => import("./ng_mj_101-DvmQQEsN.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_nl_001.json": () => __vitePreload(() => import("./ng_nl_001-B2jfiNYb.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_nl_002.json": () => __vitePreload(() => import("./ng_nl_002-R0T8eGEB.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_qfg_001.json": () => __vitePreload(() => import("./ng_qfg_001-BhhvJVxz.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_qy_001.json": () => __vitePreload(() => import("./ng_qy_001-ByRvT7_4.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sj_001.json": () => __vitePreload(() => import("./ng_sj_001-DUsEj_GQ.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sjy_001.json": () => __vitePreload(() => import("./ng_sjy_001-DRW59rPM.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sjy_002.json": () => __vitePreload(() => import("./ng_sjy_002-DqRSR82k.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sl_001.json": () => __vitePreload(() => import("./ng_sl_001-DfGMqdja.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sl_002.json": () => __vitePreload(() => import("./ng_sl_002-BpD_Sm2k.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sl_003.json": () => __vitePreload(() => import("./ng_sl_003-BlisRLCF.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sl_004.json": () => __vitePreload(() => import("./ng_sl_004-D9EbISo9.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sl_005.json": () => __vitePreload(() => import("./ng_sl_005-BSPNJiHd.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sl_006.json": () => __vitePreload(() => import("./ng_sl_006-BBgcODfl.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_sl_101.json": () => __vitePreload(() => import("./ng_sl_101-g_kgR6oY.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_slqj_001.json": () => __vitePreload(() => import("./ng_slqj_001-CYwihnuI.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ssg_001.json": () => __vitePreload(() => import("./ng_ssg_001-CuLpa-rp.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ssg_002.json": () => __vitePreload(() => import("./ng_ssg_002-42-n8FlL.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_task_001.json": () => __vitePreload(() => import("./ng_task_001-Bzl8NfRU.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_th_001.json": () => __vitePreload(() => import("./ng_th_001-CZTeu7GW.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tl_001.json": () => __vitePreload(() => import("./ng_tl_001-DErXT3Ta.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tm_001.json": () => __vitePreload(() => import("./ng_tm_001-54WhDvgA.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tm_002.json": () => __vitePreload(() => import("./ng_tm_002-DJ-zfKI8.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tm_003.json": () => __vitePreload(() => import("./ng_tm_003-ChHpeHTM.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tm_004.json": () => __vitePreload(() => import("./ng_tm_004-c6570DBW.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tm_005.json": () => __vitePreload(() => import("./ng_tm_005-C88qHdS4.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tm_006.json": () => __vitePreload(() => import("./ng_tm_006-hT_HBnno.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tm_101.json": () => __vitePreload(() => import("./ng_tm_101-BTyyJeTM.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tmqj_001.json": () => __vitePreload(() => import("./ng_tmqj_001-BN5NmXCe.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ts_001.json": () => __vitePreload(() => import("./ng_ts_001-BnlhQlRj.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ts_002.json": () => __vitePreload(() => import("./ng_ts_002-DQswjfv7.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ts_003.json": () => __vitePreload(() => import("./ng_ts_003-CZM-mBhn.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ts_004.json": () => __vitePreload(() => import("./ng_ts_004-DFhYyA4p.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ts_005.json": () => __vitePreload(() => import("./ng_ts_005-Pn_bw0Y4.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ts_006.json": () => __vitePreload(() => import("./ng_ts_006-Eavzvz-a.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ts_101.json": () => __vitePreload(() => import("./ng_ts_101-CQxuRMFV.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tyhg_001.json": () => __vitePreload(() => import("./ng_tyhg_001-B4vkdjwo.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_tyhg_002.json": () => __vitePreload(() => import("./ng_tyhg_002-tHZsSRAz.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wd_001.json": () => __vitePreload(() => import("./ng_wd_001-lwFXjWns.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wd_002.json": () => __vitePreload(() => import("./ng_wd_002-DXKrMdw9.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wd_003.json": () => __vitePreload(() => import("./ng_wd_003-DydeeR6p.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wd_004.json": () => __vitePreload(() => import("./ng_wd_004-DfjTj-vf.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wd_005.json": () => __vitePreload(() => import("./ng_wd_005-Dp6q6-OL.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wd_006.json": () => __vitePreload(() => import("./ng_wd_006-BpytCVre.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wd_101.json": () => __vitePreload(() => import("./ng_wd_101-ftJDjLEN.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wdqj_001.json": () => __vitePreload(() => import("./ng_wdqj_001-J_Q8UcFQ.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wg_001.json": () => __vitePreload(() => import("./ng_wg_001-BjAhsaz2.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_whz_001.json": () => __vitePreload(() => import("./ng_whz_001-EmPOQonc.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_whz_002.json": () => __vitePreload(() => import("./ng_whz_002-Bk2FkT46.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_ws_001.json": () => __vitePreload(() => import("./ng_ws_001-Cnt8QWiZ.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wx_001.json": () => __vitePreload(() => import("./ng_wx_001-DdDRDuiV.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wx_002.json": () => __vitePreload(() => import("./ng_wx_002-Ci9bC7gz.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wxp_001.json": () => __vitePreload(() => import("./ng_wxp_001-Ca-ut8yR.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wxp_002.json": () => __vitePreload(() => import("./ng_wxp_002-BDW_ZqGr.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wxp_003.json": () => __vitePreload(() => import("./ng_wxp_003-Btvjav3z.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wxp_004.json": () => __vitePreload(() => import("./ng_wxp_004-DnzCHpXE.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wxp_005.json": () => __vitePreload(() => import("./ng_wxp_005-DxD1Gf4b.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wxp_006.json": () => __vitePreload(() => import("./ng_wxp_006-C4SYi9La.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_wxp_101.json": () => __vitePreload(() => import("./ng_wxp_101-CiiwnVSR.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xd_001.json": () => __vitePreload(() => import("./ng_xd_001-BCFw1v1d.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xd_002.json": () => __vitePreload(() => import("./ng_xd_002-CoCNIRyG.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xj_001.json": () => __vitePreload(() => import("./ng_xj_001-CszEUEoh.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xmg_001.json": () => __vitePreload(() => import("./ng_xmg_001-BPdPLg5y.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xmg_002.json": () => __vitePreload(() => import("./ng_xmg_002-BJDUBL9m.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xt_001.json": () => __vitePreload(() => import("./ng_xt_001-CyvUdbke.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xt_002.json": () => __vitePreload(() => import("./ng_xt_002-LK7kz86l.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xt_003.json": () => __vitePreload(() => import("./ng_xt_003-Biu8boTh.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xt_004.json": () => __vitePreload(() => import("./ng_xt_004-BcqSEX0i.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xt_005.json": () => __vitePreload(() => import("./ng_xt_005-CvaipsBk.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xt_006.json": () => __vitePreload(() => import("./ng_xt_006-fXI_HJuH.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_xt_101.json": () => __vitePreload(() => import("./ng_xt_101-DQMst3ND.js"), true ? [] : void 0, import.meta.url), "../assets/data/neigong/ng_yh_001.json": () => __vitePreload(() => import("./ng_yh_001-B0BHVpLu.js"), true ? [] : void 0, import.meta.url) }), `../assets/data/neigong/${id}.json`, 5);
        neigongData.value = module.default || module;
        if (neigongData.value?.level) {
          selectedIndex.value = neigongData.value.level.length - 1;
        }
      } catch (error) {
        console.error("Lỗi:", error);
      }
    });
    const currentTier = computed(() => neigongData.value?.level?.[selectedIndex.value]);
    const primaryStats = computed(() => {
      if (!currentTier.value) return [];
      const d = currentTier.value.data;
      return [
        { label: "Lực tay", value: d.StrAdd || 0 },
        { label: "Thân pháp", value: d.DexAdd || 0 },
        { label: "Nội tức", value: d.IngAdd || 0 },
        { label: "Cang khí", value: d.SpiAdd || 0 },
        { label: "Thể phách", value: d.StaAdd || 0 }
      ].filter((s) => s.value > 0);
    });
    const secondaryStats = computed(() => {
      if (!currentTier.value) return [];
      const d = currentTier.value.data;
      return [
        { label: "Khí huyết tối đa", value: d.MaxHPAdd || 0 },
        { label: "Nội lực tối đa", value: d.MaxMPAdd || 0 },
        { label: "Đỡ đòn tối đa", value: d.MaxParryAdd || 0 },
        { label: "Nội giải (Phòng ngự)", value: d.MinMagicDefAdd || 0 }
      ].filter((s) => s.value > 0);
    });
    const currentEffect = computed(() => {
      if (!currentTier.value || !neigongData.value.buffer) return null;
      const { BufferID, BufferLevel } = currentTier.value.data;
      return neigongData.value.buffer[`${BufferID}_${BufferLevel}`] || null;
    });
    const cleanSchool = (s) => s ? s.replace("归属：", "") : "Giang Hồ";
    const formatEffect = (t) => t.replace(/<br>/g, "<br/>").replace(/(\d+层:)/g, '<br/><b style="color:#d32f2f">$1</b>');
    const handleImgError = (e) => {
      e.target.style.display = "none";
    };
    return (_ctx, _cache) => {
      return neigongData.value ? (openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", {
            class: "back-btn",
            onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$router.back())
          }, "❮ Trở lại"),
          _cache[2] || (_cache[2] = createBaseVNode("div", { class: "nav-title" }, "Nội Công Chi Tiết", -1))
        ]),
        createBaseVNode("div", _hoisted_3, [
          createBaseVNode("div", _hoisted_4, [
            createBaseVNode("div", _hoisted_5, [
              createBaseVNode("img", {
                src: `./${neigongData.value.Photo}`,
                class: "ng-icon",
                onError: handleImgError
              }, null, 40, _hoisted_6),
              createBaseVNode("div", _hoisted_7, [
                createBaseVNode("h2", _hoisted_8, toDisplayString(neigongData.value.name), 1),
                createBaseVNode("div", _hoisted_9, [
                  createBaseVNode("span", _hoisted_10, toDisplayString(cleanSchool(neigongData.value.school)), 1),
                  createBaseVNode("span", {
                    class: normalizeClass(["tag tag-element", neigongData.value.shuxing])
                  }, toDisplayString(neigongData.value.shuxing), 3)
                ])
              ])
            ]),
            createBaseVNode("div", {
              class: "ng-summary",
              innerHTML: neigongData.value.summary
            }, null, 8, _hoisted_11)
          ]),
          createBaseVNode("div", _hoisted_12, [
            createBaseVNode("div", _hoisted_13, [
              _cache[3] || (_cache[3] = createBaseVNode("span", { class: "row-label" }, "Cảnh giới hiện tại", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedIndex.value = $event),
                class: "level-select"
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(neigongData.value.level, (lvl, index) => {
                  return openBlock(), createElementBlock("option", {
                    key: index,
                    value: index
                  }, toDisplayString(lvl.level) + " (Tầng " + toDisplayString(lvl.data.Level) + ") ", 9, _hoisted_14);
                }), 128))
              ], 512), [
                [vModelSelect, selectedIndex.value]
              ])
            ])
          ]),
          currentTier.value ? (openBlock(), createElementBlock("div", _hoisted_15, [
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "card-title" }, "THUỘC TÍNH CƠ BẢN (1.5x Max)", -1)),
            createBaseVNode("table", _hoisted_16, [
              _cache[4] || (_cache[4] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Chỉ số"),
                  createBaseVNode("th", { class: "txt-center" }, "Gốc"),
                  createBaseVNode("th", { class: "txt-right" }, "Trang bị (Max)")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(primaryStats.value, (s) => {
                  return openBlock(), createElementBlock("tr", {
                    key: s.label
                  }, [
                    createBaseVNode("td", _hoisted_17, toDisplayString(s.label), 1),
                    createBaseVNode("td", _hoisted_18, "+" + toDisplayString(s.value), 1),
                    createBaseVNode("td", _hoisted_19, "+" + toDisplayString(Math.floor(s.value * 1.5)), 1)
                  ]);
                }), 128))
              ])
            ])
          ])) : createCommentVNode("", true),
          currentTier.value ? (openBlock(), createElementBlock("div", _hoisted_20, [
            _cache[7] || (_cache[7] = createBaseVNode("div", { class: "card-title" }, "THUỘC TÍNH PHỤ (Cố định)", -1)),
            createBaseVNode("table", _hoisted_21, [
              _cache[6] || (_cache[6] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "Chỉ số"),
                  createBaseVNode("th", { class: "txt-right" }, "Giá trị cộng thêm")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(secondaryStats.value, (s) => {
                  return openBlock(), createElementBlock("tr", {
                    key: s.label
                  }, [
                    createBaseVNode("td", _hoisted_22, toDisplayString(s.label), 1),
                    createBaseVNode("td", _hoisted_23, "+" + toDisplayString(s.value), 1)
                  ]);
                }), 128))
              ])
            ])
          ])) : createCommentVNode("", true),
          currentEffect.value ? (openBlock(), createElementBlock("div", _hoisted_24, [
            _cache[8] || (_cache[8] = createBaseVNode("div", { class: "card-title" }, "HIỆU ỨNG ĐẶC HIỆU", -1)),
            createBaseVNode("div", {
              class: "buffer-content",
              innerHTML: formatEffect(currentEffect.value)
            }, null, 8, _hoisted_25)
          ])) : createCommentVNode("", true),
          currentTier.value ? (openBlock(), createElementBlock("div", _hoisted_26, [
            _cache[11] || (_cache[11] = createBaseVNode("div", { class: "card-title" }, "TIÊU HAO TU VI", -1)),
            createBaseVNode("div", _hoisted_27, [
              _cache[9] || (_cache[9] = createBaseVNode("span", null, "Tu vi tầng này:", -1)),
              createBaseVNode("b", _hoisted_28, toDisplayString(currentTier.value.now), 1)
            ]),
            createBaseVNode("div", _hoisted_29, [
              _cache[10] || (_cache[10] = createBaseVNode("span", null, "Tổng tu vi tích lũy:", -1)),
              createBaseVNode("b", null, toDisplayString(currentTier.value.sum), 1)
            ])
          ])) : createCommentVNode("", true)
        ])
      ])) : (openBlock(), createElementBlock("div", _hoisted_30, "Đang tải dữ liệu..."));
    };
  }
};
const NeigongDetail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d691877f"]]);
export {
  NeigongDetail as default
};
