import {
  CardContent_default,
  CardHeader_default,
  Card_default,
  Divider_default,
  Typography_default,
  require_prop_types,
  useTheme
} from "/build/_shared/chunk-6MOZZVYU.js";
import {
  __toESM,
  require_jsx_dev_runtime,
  require_react
} from "/build/_shared/chunk-TFAVYZDK.js";

// app/ui-component/cards/SubCard.js
var import_react = __toESM(require_react());
var import_prop_types = __toESM(require_prop_types());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var SubCard = (0, import_react.forwardRef)(({ children, content, contentClass, darkTitle, secondary, sx = {}, contentSX = {}, title, ...others }, ref) => {
  const theme = useTheme();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    Card_default,
    {
      ref,
      sx: {
        border: "1px solid",
        borderColor: theme.palette.primary.light,
        ":hover": {
          boxShadow: "0 2px 14px 0 rgb(32 40 45 / 8%)"
        },
        ...sx
      },
      ...others,
      children: [
        !darkTitle && title && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CardHeader_default, { sx: { p: 2.5 }, title: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "h5", children: title }, void 0, false, {
          fileName: "app/ui-component/cards/SubCard.js",
          lineNumber: 29,
          columnNumber: 72
        }, this), action: secondary }, void 0, false, {
          fileName: "app/ui-component/cards/SubCard.js",
          lineNumber: 29,
          columnNumber: 37
        }, this),
        darkTitle && title && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CardHeader_default, { sx: { p: 2.5 }, title: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "h4", children: title }, void 0, false, {
          fileName: "app/ui-component/cards/SubCard.js",
          lineNumber: 30,
          columnNumber: 71
        }, this), action: secondary }, void 0, false, {
          fileName: "app/ui-component/cards/SubCard.js",
          lineNumber: 30,
          columnNumber: 36
        }, this),
        title && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          Divider_default,
          {
            sx: {
              opacity: 1,
              borderColor: theme.palette.primary.light
            }
          },
          void 0,
          false,
          {
            fileName: "app/ui-component/cards/SubCard.js",
            lineNumber: 34,
            columnNumber: 17
          },
          this
        ),
        content && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CardContent_default, { sx: { p: 2.5, ...contentSX }, className: contentClass || "", children }, void 0, false, {
          fileName: "app/ui-component/cards/SubCard.js",
          lineNumber: 44,
          columnNumber: 17
        }, this),
        !content && children
      ]
    },
    void 0,
    true,
    {
      fileName: "app/ui-component/cards/SubCard.js",
      lineNumber: 16,
      columnNumber: 9
    },
    this
  );
});
SubCard.propTypes = {
  children: import_prop_types.default.node,
  content: import_prop_types.default.bool,
  contentClass: import_prop_types.default.string,
  darkTitle: import_prop_types.default.bool,
  secondary: import_prop_types.default.oneOfType([import_prop_types.default.node, import_prop_types.default.string, import_prop_types.default.object]),
  sx: import_prop_types.default.object,
  contentSX: import_prop_types.default.object,
  title: import_prop_types.default.oneOfType([import_prop_types.default.node, import_prop_types.default.string, import_prop_types.default.object])
};
SubCard.defaultProps = {
  content: true
};
var SubCard_default = SubCard;

export {
  SubCard_default
};
//# sourceMappingURL=/build/_shared/chunk-7TDVNIWZ.js.map
