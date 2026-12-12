import { _ as _export_sfc, o as onMounted, a as __vitePreload, c as createElementBlock, b as createBaseVNode, f as createTextVNode, t as toDisplayString, i as withDirectives, m as vModelSelect, F as Fragment, r as renderList, p as createCommentVNode, g as useRoute, d as ref, k as computed, e as openBlock } from "./index-C3-XkY2v.js";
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
const _hoisted_7 = {
  key: 1,
  class: "ng-icon-placeholder"
};
const _hoisted_8 = { class: "ng-text" };
const _hoisted_9 = { class: "ng-name" };
const _hoisted_10 = ["innerHTML"];
const _hoisted_11 = {
  key: 0,
  class: "level-card base-card"
};
const _hoisted_12 = { class: "level-row" };
const _hoisted_13 = ["value"];
const _hoisted_14 = { key: 1 };
const _hoisted_15 = { class: "stats-card base-card" };
const _hoisted_16 = { class: "stat-row" };
const _hoisted_17 = { class: "stat-value highlight" };
const _hoisted_18 = { class: "stat-row" };
const _hoisted_19 = { class: "stat-value" };
const _hoisted_20 = { class: "stats-card base-card" };
const _hoisted_21 = { class: "stats-grid" };
const _hoisted_22 = { class: "g-label" };
const _hoisted_23 = { class: "g-val" };
const _hoisted_24 = {
  key: 1,
  class: "no-data"
};
const _hoisted_25 = {
  key: 1,
  class: "loading-screen"
};
const _sfc_main = {
  __name: "JingmaiDetail",
  setup(__props) {
    const route = useRoute();
    const jingmaiData = ref(null);
    const selectedIndex = ref(0);
    onMounted(async () => {
      try {
        const id = route.params.id;
        const module = await __variableDynamicImportRuntimeHelper(/* @__PURE__ */ Object.assign({ "../assets/data/jingmai/jm_chong.json": () => __vitePreload(() => import("./jm_chong-CWpBeLXN.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_dai.json": () => __vitePreload(() => import("./jm_dai-B9wLesou.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_dantian.json": () => __vitePreload(() => import("./jm_dantian-T8ea4VxL.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoujueyin.json": () => __vitePreload(() => import("./jm_shoujueyin-B0_fyyrD.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoujueyin_ni.json": () => __vitePreload(() => import("./jm_shoujueyin_ni-BnasRGhm.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoushaoyang.json": () => __vitePreload(() => import("./jm_shoushaoyang-DWpEr1rs.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoushaoyang_ni.json": () => __vitePreload(() => import("./jm_shoushaoyang_ni-Bd9dNYvg.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoushaoyin.json": () => __vitePreload(() => import("./jm_shoushaoyin-Dx6mzaem.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoushaoyin_ni.json": () => __vitePreload(() => import("./jm_shoushaoyin_ni-yiA6Sa00.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoutaiyang.json": () => __vitePreload(() => import("./jm_shoutaiyang-tSQheff_.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoutaiyang_ni.json": () => __vitePreload(() => import("./jm_shoutaiyang_ni-CIVSFdsR.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoutaiyin.json": () => __vitePreload(() => import("./jm_shoutaiyin-azoObzjY.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shoutaiyin_ni.json": () => __vitePreload(() => import("./jm_shoutaiyin_ni-C230_uOA.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shouyangming.json": () => __vitePreload(() => import("./jm_shouyangming-CxP81aM0.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_shouyangming_ni.json": () => __vitePreload(() => import("./jm_shouyangming_ni-Dcxi_sSY.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_yangqiao.json": () => __vitePreload(() => import("./jm_yangqiao-CBfykAKo.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_yangqiao_wei.json": () => __vitePreload(() => import("./jm_yangqiao_wei-DkPEk9O9.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_yangwei.json": () => __vitePreload(() => import("./jm_yangwei-Cj-DEn3P.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_yinqiao.json": () => __vitePreload(() => import("./jm_yinqiao-xCpHeLL_.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_yinqiao_wei.json": () => __vitePreload(() => import("./jm_yinqiao_wei-DgvfvB2H.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_yinwei.json": () => __vitePreload(() => import("./jm_yinwei-xTQHVfZF.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zujueyin.json": () => __vitePreload(() => import("./jm_zujueyin-DWYoCOfr.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zujueyin_ni.json": () => __vitePreload(() => import("./jm_zujueyin_ni-VVzhYLuv.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zushaoyang.json": () => __vitePreload(() => import("./jm_zushaoyang-CRg6L3pG.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zushaoyang_ni.json": () => __vitePreload(() => import("./jm_zushaoyang_ni-pXmvt_f8.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zushaoyin.json": () => __vitePreload(() => import("./jm_zushaoyin-j0GrVu6j.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zushaoyin_ni.json": () => __vitePreload(() => import("./jm_zushaoyin_ni-DzudiJ38.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zutaiyang.json": () => __vitePreload(() => import("./jm_zutaiyang-By9M1mKP.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zutaiyang_jin.json": () => __vitePreload(() => import("./jm_zutaiyang_jin-BVKlQKOc.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zutaiyang_jin_ni.json": () => __vitePreload(() => import("./jm_zutaiyang_jin_ni-Dj02BIMj.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zutaiyang_ni.json": () => __vitePreload(() => import("./jm_zutaiyang_ni-Cs0iBM7a.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zutaiyin.json": () => __vitePreload(() => import("./jm_zutaiyin-D4i8RYNG.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zutaiyin_ni.json": () => __vitePreload(() => import("./jm_zutaiyin_ni-DEymVh3Q.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zuyangming.json": () => __vitePreload(() => import("./jm_zuyangming-BZnW4gR4.js"), true ? [] : void 0, import.meta.url), "../assets/data/jingmai/jm_zuyangming_ni.json": () => __vitePreload(() => import("./jm_zuyangming_ni-X50hRe5K.js"), true ? [] : void 0, import.meta.url) }), `../assets/data/jingmai/${id}.json`, 5);
        jingmaiData.value = module.default || module;
        if (jingmaiData.value && jingmaiData.value.level && jingmaiData.value.level.length > 0) {
          selectedIndex.value = jingmaiData.value.level.length - 1;
        }
      } catch (error) {
        console.error("Lỗi khi đọc file Kinh Mạch:", error);
      }
    });
    const currentTier = computed(() => {
      if (!jingmaiData.value || !jingmaiData.value.level) return null;
      return jingmaiData.value.level[selectedIndex.value];
    });
    return (_ctx, _cache) => {
      return jingmaiData.value ? (openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", {
            class: "back-btn",
            onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$router.back())
          }, [..._cache[3] || (_cache[3] = [
            createBaseVNode("span", { class: "back-arrow" }, "❮", -1),
            createTextVNode(" Trở lại ", -1)
          ])]),
          _cache[4] || (_cache[4] = createBaseVNode("div", { class: "nav-title" }, "Kinh Mạch", -1))
        ]),
        createBaseVNode("div", _hoisted_3, [
          createBaseVNode("div", _hoisted_4, [
            createBaseVNode("div", _hoisted_5, [
              jingmaiData.value.Photo ? (openBlock(), createElementBlock("img", {
                key: 0,
                src: `./${jingmaiData.value.Photo}`,
                class: "ng-icon",
                onError: _cache[1] || (_cache[1] = ($event) => $event.target.style.display = "none")
              }, null, 40, _hoisted_6)) : (openBlock(), createElementBlock("div", _hoisted_7, "Ảnh")),
              createBaseVNode("div", _hoisted_8, [
                createBaseVNode("h2", _hoisted_9, toDisplayString(jingmaiData.value.name || "Đang cập nhật"), 1)
              ])
            ]),
            createBaseVNode("div", {
              class: "ng-summary",
              innerHTML: jingmaiData.value.summary
            }, null, 8, _hoisted_10)
          ]),
          jingmaiData.value.level && jingmaiData.value.level.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_11, [
            createBaseVNode("div", _hoisted_12, [
              _cache[5] || (_cache[5] = createBaseVNode("span", { class: "row-label" }, "Chu thiên hiện tại", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => selectedIndex.value = $event),
                class: "level-select"
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(jingmaiData.value.level, (lvl, index) => {
                  return openBlock(), createElementBlock("option", {
                    key: index,
                    value: index
                  }, " Chu thiên " + toDisplayString(index + 1), 9, _hoisted_13);
                }), 128))
              ], 512), [
                [vModelSelect, selectedIndex.value]
              ])
            ])
          ])) : createCommentVNode("", true),
          currentTier.value ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createBaseVNode("div", _hoisted_15, [
              _cache[8] || (_cache[8] = createBaseVNode("div", { class: "card-title" }, "Tiêu hao Tu vi", -1)),
              createBaseVNode("div", _hoisted_16, [
                _cache[6] || (_cache[6] = createBaseVNode("span", { class: "stat-label" }, "Cần cho chu thiên này", -1)),
                createBaseVNode("span", _hoisted_17, toDisplayString(currentTier.value.now || 0), 1)
              ]),
              createBaseVNode("div", _hoisted_18, [
                _cache[7] || (_cache[7] = createBaseVNode("span", { class: "stat-label" }, "Tổng tích lũy", -1)),
                createBaseVNode("span", _hoisted_19, toDisplayString(currentTier.value.sum || 0), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_20, [
              _cache[9] || (_cache[9] = createBaseVNode("div", { class: "card-title" }, "Chỉ số cộng thêm", -1)),
              createBaseVNode("div", _hoisted_21, [
                currentTier.value.data && Array.isArray(currentTier.value.data) ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(currentTier.value.data, (stat, idx) => {
                  return openBlock(), createElementBlock("div", {
                    class: "grid-item",
                    key: idx
                  }, [
                    createBaseVNode("span", _hoisted_22, toDisplayString(stat.n), 1),
                    createBaseVNode("span", _hoisted_23, "+" + toDisplayString(stat.v), 1)
                  ]);
                }), 128)) : (openBlock(), createElementBlock("div", _hoisted_24, " Chưa có dữ liệu chỉ số cho chu thiên này. "))
              ])
            ])
          ])) : createCommentVNode("", true)
        ])
      ])) : (openBlock(), createElementBlock("div", _hoisted_25, " Đang tải dữ liệu kinh mạch... "));
    };
  }
};
const JingmaiDetail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d799a5c0"]]);
export {
  JingmaiDetail as default
};
