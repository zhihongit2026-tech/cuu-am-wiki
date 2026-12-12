import { _ as _export_sfc, o as onMounted, a as __vitePreload, c as createElementBlock, b as createBaseVNode, F as Fragment, r as renderList, d as ref, u as useRouter, e as openBlock, f as createTextVNode, t as toDisplayString } from "./index-C3-XkY2v.js";
const _hoisted_1 = { class: "school-container" };
const _hoisted_2 = { class: "nav-bar" };
const _hoisted_3 = { class: "scroll-content" };
const _hoisted_4 = { class: "category-title" };
const _hoisted_5 = { class: "school-grid" };
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "icon-frame" };
const _hoisted_8 = ["src"];
const _hoisted_9 = { class: "school-name" };
const _sfc_main = {
  __name: "SchoolList",
  setup(__props) {
    const router = useRouter();
    const schoolData = ref({ list: [] });
    onMounted(async () => {
      try {
        const module = await __vitePreload(() => import("./schools-Dvmyc82F.js"), true ? [] : void 0, import.meta.url);
        schoolData.value = module.default || module;
      } catch (error) {
        console.error("Lỗi tải dữ liệu môn phái:", error);
      }
    });
    const getLocalImage = (url) => {
      if (!url) return "";
      const fileName = url.split("/").pop();
      return `./school/${fileName}`;
    };
    const goToSchool = (name) => {
      router.push(`/school/detail/${encodeURIComponent(name)}`);
    };
    const handleImgError = (e) => {
      e.target.style.display = "none";
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", {
            class: "back-btn",
            onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$router.push("/"))
          }, "❮ Trang chủ"),
          _cache[1] || (_cache[1] = createBaseVNode("div", { class: "nav-title" }, "Danh Mục Môn Phái", -1))
        ]),
        createBaseVNode("div", _hoisted_3, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(schoolData.value.list, (category, index) => {
            return openBlock(), createElementBlock("div", {
              key: index,
              class: "category-section"
            }, [
              createBaseVNode("h2", _hoisted_4, [
                _cache[2] || (_cache[2] = createBaseVNode("span", { class: "title-bar" }, null, -1)),
                createTextVNode(" " + toDisplayString(category.name), 1)
              ]),
              createBaseVNode("div", _hoisted_5, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(category.data, (school) => {
                  return openBlock(), createElementBlock("div", {
                    key: school.name,
                    class: "school-item",
                    onClick: ($event) => goToSchool(school.name)
                  }, [
                    createBaseVNode("div", _hoisted_7, [
                      createBaseVNode("img", {
                        src: getLocalImage(school.icon),
                        class: "school-icon",
                        onError: handleImgError
                      }, null, 40, _hoisted_8)
                    ]),
                    createBaseVNode("span", _hoisted_9, toDisplayString(school.name), 1)
                  ], 8, _hoisted_6);
                }), 128))
              ])
            ]);
          }), 128))
        ])
      ]);
    };
  }
};
const SchoolList = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-31d0dec3"]]);
export {
  SchoolList as default
};
