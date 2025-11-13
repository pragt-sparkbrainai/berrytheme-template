import {
  Avatar_default,
  ButtonBase_default,
  Link_default,
  Tooltip_default,
  require_prop_types,
  useTheme
} from "/build/_shared/chunk-6MOZZVYU.js";
import {
  __toESM,
  require_jsx_dev_runtime
} from "/build/_shared/chunk-TFAVYZDK.js";

// app/ui-component/extended/Avatar.js
var import_prop_types = __toESM(require_prop_types());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var Avatar = ({ color, outline, size, sx, ...others }) => {
  const theme = useTheme();
  const colorSX = color && !outline && { color: theme.palette.background.paper, bgcolor: `${color}.main` };
  const outlineSX = outline && {
    color: color ? `${color}.main` : `primary.main`,
    bgcolor: theme.palette.background.paper,
    border: "2px solid",
    borderColor: color ? `${color}.main` : `primary.main`
  };
  let sizeSX = {};
  switch (size) {
    case "badge":
      sizeSX = {
        width: theme.spacing(3.5),
        height: theme.spacing(3.5)
      };
      break;
    case "xs":
      sizeSX = {
        width: theme.spacing(4.25),
        height: theme.spacing(4.25)
      };
      break;
    case "sm":
      sizeSX = {
        width: theme.spacing(5),
        height: theme.spacing(5)
      };
      break;
    case "lg":
      sizeSX = {
        width: theme.spacing(9),
        height: theme.spacing(9)
      };
      break;
    case "xl":
      sizeSX = {
        width: theme.spacing(10.25),
        height: theme.spacing(10.25)
      };
      break;
    case "md":
      sizeSX = {
        width: theme.spacing(7.5),
        height: theme.spacing(7.5)
      };
      break;
    default:
      sizeSX = {};
  }
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Avatar_default, { sx: { ...colorSX, ...outlineSX, ...sizeSX, ...sx }, ...others }, void 0, false, {
    fileName: "app/ui-component/extended/Avatar.js",
    lineNumber: 62,
    columnNumber: 12
  }, this);
};
Avatar.propTypes = {
  className: import_prop_types.default.string,
  color: import_prop_types.default.string,
  outline: import_prop_types.default.bool,
  size: import_prop_types.default.string,
  sx: import_prop_types.default.object
};
var Avatar_default2 = Avatar;

// app/ui-component/cards/CardSecondaryAction.js
var import_prop_types2 = __toESM(require_prop_types());
var import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime());
var CardSecondaryAction = ({ title, link, icon }) => {
  const theme = useTheme();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Tooltip_default, { title: title || "Reference", placement: "left", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(ButtonBase_default, { disableRipple: true, children: [
    !icon && /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Avatar_default2, { component: Link_default, href: link, target: "_blank", alt: "MUI Logo", size: "badge", color: "primary", outline: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("svg", { width: "500", height: "500", viewBox: "0 0 500 500", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("g", { clipPath: "url(#clip0)", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "path",
          {
            d: "M100 260.9V131L212.5 195.95V239.25L137.5 195.95V282.55L100 260.9Z",
            fill: theme.palette.primary[800]
          },
          void 0,
          false,
          {
            fileName: "app/ui-component/cards/CardSecondaryAction.js",
            lineNumber: 23,
            columnNumber: 33
          },
          this
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "path",
          {
            d: "M212.5 195.95L325 131V260.9L250 304.2L212.5 282.55L287.5 239.25V195.95L212.5 239.25V195.95Z",
            fill: theme.palette.primary.main
          },
          void 0,
          false,
          {
            fileName: "app/ui-component/cards/CardSecondaryAction.js",
            lineNumber: 27,
            columnNumber: 33
          },
          this
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("path", { d: "M212.5 282.55V325.85L287.5 369.15V325.85L212.5 282.55Z", fill: theme.palette.primary[800] }, void 0, false, {
          fileName: "app/ui-component/cards/CardSecondaryAction.js",
          lineNumber: 31,
          columnNumber: 33
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "path",
          {
            d: "M287.5 369.15L400 304.2V217.6L362.5 239.25V282.55L287.5 325.85V369.15ZM362.5 195.95V152.65L400 131V174.3L362.5 195.95Z",
            fill: theme.palette.primary.main
          },
          void 0,
          false,
          {
            fileName: "app/ui-component/cards/CardSecondaryAction.js",
            lineNumber: 32,
            columnNumber: 33
          },
          this
        )
      ] }, void 0, true, {
        fileName: "app/ui-component/cards/CardSecondaryAction.js",
        lineNumber: 22,
        columnNumber: 29
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("defs", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("clipPath", { id: "clip0", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)("rect", { width: "300", height: "238.3", fill: "white", transform: "translate(100 131)" }, void 0, false, {
        fileName: "app/ui-component/cards/CardSecondaryAction.js",
        lineNumber: 39,
        columnNumber: 37
      }, this) }, void 0, false, {
        fileName: "app/ui-component/cards/CardSecondaryAction.js",
        lineNumber: 38,
        columnNumber: 33
      }, this) }, void 0, false, {
        fileName: "app/ui-component/cards/CardSecondaryAction.js",
        lineNumber: 37,
        columnNumber: 29
      }, this)
    ] }, void 0, true, {
      fileName: "app/ui-component/cards/CardSecondaryAction.js",
      lineNumber: 21,
      columnNumber: 25
    }, this) }, void 0, false, {
      fileName: "app/ui-component/cards/CardSecondaryAction.js",
      lineNumber: 20,
      columnNumber: 21
    }, this),
    icon && /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Avatar_default2, { component: Link_default, href: link, target: "_blank", size: "badge", color: "primary", outline: true, children: icon }, void 0, false, {
      fileName: "app/ui-component/cards/CardSecondaryAction.js",
      lineNumber: 46,
      columnNumber: 21
    }, this)
  ] }, void 0, true, {
    fileName: "app/ui-component/cards/CardSecondaryAction.js",
    lineNumber: 18,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "app/ui-component/cards/CardSecondaryAction.js",
    lineNumber: 17,
    columnNumber: 9
  }, this);
};
CardSecondaryAction.propTypes = {
  icon: import_prop_types2.default.node,
  link: import_prop_types2.default.string,
  title: import_prop_types2.default.string
};
var CardSecondaryAction_default = CardSecondaryAction;

export {
  CardSecondaryAction_default
};
//# sourceMappingURL=/build/_shared/chunk-FOWXSGRD.js.map
