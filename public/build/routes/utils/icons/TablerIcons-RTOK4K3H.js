import {
  CardSecondaryAction_default
} from "/build/_shared/chunk-FOWXSGRD.js";
import {
  require_createSvgIcon,
  require_interopRequireDefault
} from "/build/_shared/chunk-VKOHRCUQ.js";
import {
  Card_default,
  MainCard_default,
  require_jsx_runtime,
  styled_default
} from "/build/_shared/chunk-6MOZZVYU.js";
import {
  __commonJS,
  __toESM,
  require_jsx_dev_runtime
} from "/build/_shared/chunk-TFAVYZDK.js";

// node_modules/@mui/icons-material/Link.js
var require_Link = __commonJS({
  "node_modules/@mui/icons-material/Link.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _createSvgIcon = _interopRequireDefault(require_createSvgIcon());
    var _jsxRuntime = require_jsx_runtime();
    var _default = (0, _createSvgIcon.default)(/* @__PURE__ */ (0, _jsxRuntime.jsx)("path", {
      d: "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"
    }), "Link");
    exports.default = _default;
  }
});

// app/routes/utils/icons/TablerIcons.js
var import_Link = __toESM(require_Link());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var IFrameWrapper = styled_default("iframe")(({ theme }) => ({
  height: "calc(100vh - 210px)",
  border: "1px solid",
  borderColor: theme.palette.primary.light
}));
var TablerIcons = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MainCard_default, { title: "Tabler Icons", secondary: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CardSecondaryAction_default, { icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_Link.default, { fontSize: "small" }, void 0, false, {
  fileName: "app/routes/utils/icons/TablerIcons.js",
  lineNumber: 22,
  columnNumber: 70
}, this), link: "https://tablericons.com/" }, void 0, false, {
  fileName: "app/routes/utils/icons/TablerIcons.js",
  lineNumber: 22,
  columnNumber: 47
}, this), children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Card_default, { sx: { overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(IFrameWrapper, { title: "Tabler Icons", width: "100%", src: "https://tablericons.com/" }, void 0, false, {
  fileName: "app/routes/utils/icons/TablerIcons.js",
  lineNumber: 24,
  columnNumber: 13
}, this) }, void 0, false, {
  fileName: "app/routes/utils/icons/TablerIcons.js",
  lineNumber: 23,
  columnNumber: 9
}, this) }, void 0, false, {
  fileName: "app/routes/utils/icons/TablerIcons.js",
  lineNumber: 22,
  columnNumber: 5
}, this);
var TablerIcons_default = TablerIcons;
export {
  TablerIcons_default as default
};
//# sourceMappingURL=/build/routes/utils/icons/TablerIcons-RTOK4K3H.js.map
