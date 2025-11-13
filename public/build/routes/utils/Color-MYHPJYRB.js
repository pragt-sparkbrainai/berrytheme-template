import {
  SubCard_default
} from "/build/_shared/chunk-7TDVNIWZ.js";
import {
  gridSpacing
} from "/build/_shared/chunk-3NIJIK5B.js";
import {
  CardSecondaryAction_default
} from "/build/_shared/chunk-FOWXSGRD.js";
import {
  Box_default,
  Card_default,
  Grid_default,
  MainCard_default,
  Typography_default,
  require_prop_types
} from "/build/_shared/chunk-6MOZZVYU.js";
import {
  __toESM,
  require_jsx_dev_runtime
} from "/build/_shared/chunk-TFAVYZDK.js";

// app/routes/utils/Color.js
var import_prop_types = __toESM(require_prop_types());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var ColorBox = ({ bgcolor, title, data, dark }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Card_default, { sx: { mb: 3 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    Box_default,
    {
      sx: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        py: 4.5,
        bgcolor,
        color: dark ? "grey.800" : "#ffffff"
      },
      children: [
        title && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "subtitle1", color: "inherit", children: title }, void 0, false, {
          fileName: "app/routes/utils/Color.js",
          lineNumber: 28,
          columnNumber: 21
        }, this),
        !title && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Box_default, { sx: { p: 1.15 } }, void 0, false, {
          fileName: "app/routes/utils/Color.js",
          lineNumber: 32,
          columnNumber: 28
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 17,
      columnNumber: 13
    },
    this
  ) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 16,
    columnNumber: 9
  }, this),
  data && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, justifyContent: "space-between", alignItems: "center", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "subtitle2", children: data.label }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 38,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 37,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "subtitle1", sx: { textTransform: "uppercase" }, children: data.color }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 41,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 40,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 36,
    columnNumber: 13
  }, this)
] }, void 0, true, {
  fileName: "app/routes/utils/Color.js",
  lineNumber: 15,
  columnNumber: 5
}, this);
ColorBox.propTypes = {
  bgcolor: import_prop_types.default.string,
  title: import_prop_types.default.string,
  data: import_prop_types.default.object.isRequired,
  dark: import_prop_types.default.bool
};
var UIColor = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MainCard_default, { title: "Color Palette", secondary: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CardSecondaryAction_default, { link: "https://next.material-ui.com/system/palette/" }, void 0, false, {
  fileName: "app/routes/utils/Color.js",
  lineNumber: 60,
  columnNumber: 48
}, this), children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, children: [
  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SubCard_default, { title: "Primary Color", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "primary.light", data: { label: "Blue-50", color: "#E3F2FD" }, title: "primary.light", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 66,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 65,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "primary.200", data: { label: "Blue-200", color: "#90CAF9" }, title: "primary[200]", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 69,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 68,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "primary.main", data: { label: "Blue-500", color: "#2196F3" }, title: "primary.main" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 72,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 71,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "primary.dark", data: { label: "Blue-600", color: "#1E88E5" }, title: "primary.dark" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 75,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 74,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "primary.800", data: { label: "Blue-800", color: "#1565C0" }, title: "primary[800]" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 78,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 77,
      columnNumber: 25
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 64,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 63,
    columnNumber: 17
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 62,
    columnNumber: 13
  }, this),
  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SubCard_default, { title: "Secondary Color", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      ColorBox,
      {
        bgcolor: "secondary.light",
        data: { label: "DeepPurple-50", color: "#ede7f6" },
        title: "secondary.light",
        dark: true
      },
      void 0,
      false,
      {
        fileName: "app/routes/utils/Color.js",
        lineNumber: 87,
        columnNumber: 29
      },
      this
    ) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 86,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      ColorBox,
      {
        bgcolor: "secondary.200",
        data: { label: "DeepPurple-200", color: "#b39ddb" },
        title: "secondary[200]",
        dark: true
      },
      void 0,
      false,
      {
        fileName: "app/routes/utils/Color.js",
        lineNumber: 95,
        columnNumber: 29
      },
      this
    ) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 94,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      ColorBox,
      {
        bgcolor: "secondary.main",
        data: { label: "DeepPurple-500", color: "#673ab7" },
        title: "secondary.main"
      },
      void 0,
      false,
      {
        fileName: "app/routes/utils/Color.js",
        lineNumber: 103,
        columnNumber: 29
      },
      this
    ) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 102,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      ColorBox,
      {
        bgcolor: "secondary.dark",
        data: { label: "DeepPurple-600", color: "#5e35b1" },
        title: "secondary.dark"
      },
      void 0,
      false,
      {
        fileName: "app/routes/utils/Color.js",
        lineNumber: 110,
        columnNumber: 29
      },
      this
    ) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 109,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "secondary.800", data: { label: "DeepPurple-800", color: "#4527a0" }, title: "secondary[800]" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 117,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 116,
      columnNumber: 25
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 85,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 84,
    columnNumber: 17
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 83,
    columnNumber: 13
  }, this),
  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SubCard_default, { title: "Success Color", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "success.light", data: { label: "Green-A100", color: "#b9f6ca" }, title: "success.light", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 126,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 125,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "success.main", data: { label: "Green-A200", color: "#69f0ae" }, title: "success[200]" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 129,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 128,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "success.main", data: { label: "Green-A400", color: "#69f0ae" }, title: "success.main" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 132,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 131,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "success.dark", data: { label: "Green-A700", color: "#00c853" }, title: "success.dark" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 135,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 134,
      columnNumber: 25
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 124,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 123,
    columnNumber: 17
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 122,
    columnNumber: 13
  }, this),
  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SubCard_default, { title: "Orange Color", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      ColorBox,
      {
        bgcolor: "orange.light",
        data: { label: "DeepOrange-50", color: "#fbe9e7" },
        title: "orange.light",
        dark: true
      },
      void 0,
      false,
      {
        fileName: "app/routes/utils/Color.js",
        lineNumber: 144,
        columnNumber: 29
      },
      this
    ) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 143,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "orange.main", data: { label: "DeepOrange-200", color: "#ffab91" }, title: "orange.main" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 152,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 151,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "orange.dark", data: { label: "DeepOrange-800", color: "#d84315" }, title: "orange.dark" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 155,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 154,
      columnNumber: 25
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 142,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 141,
    columnNumber: 17
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 140,
    columnNumber: 13
  }, this),
  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SubCard_default, { title: "Error Color", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "error.light", data: { label: "Red-50", color: "#ef9a9a" }, title: "error.light", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 164,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 163,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "error.main", data: { label: "Red-200", color: "#f44336" }, title: "error.main" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 167,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 166,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "error.dark", data: { label: "Red-800", color: "#c62828" }, title: "error.dark" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 170,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 169,
      columnNumber: 25
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 162,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 161,
    columnNumber: 17
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 160,
    columnNumber: 13
  }, this),
  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SubCard_default, { title: "Warning Color", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "warning.light", data: { label: "Amber-50", color: "#b9f6ca" }, title: "warning.light", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 179,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 178,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "warning.main", data: { label: "Amber-100", color: "#ffe57f" }, title: "warning.main", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 182,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 181,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "warning.dark", data: { label: "Amber-500", color: "#FFC107" }, title: "warning.dark" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 185,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 184,
      columnNumber: 25
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 177,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 176,
    columnNumber: 17
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 175,
    columnNumber: 13
  }, this),
  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SubCard_default, { title: "Grey Color", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "grey.50", data: { label: "Grey-50", color: "#fafafa" }, title: "grey[50]", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 194,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 193,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "grey.100", data: { label: "Grey-100", color: "#f5f5f5" }, title: "grey[100]", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 197,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 196,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "grey.200", data: { label: "Grey-200", color: "#eeeeee" }, title: "grey[200]", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 200,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 199,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "grey.300", data: { label: "Grey-300", color: "#e0e0e0" }, title: "grey[300]", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 203,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 202,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "grey.500", data: { label: "Grey-500", color: "#9e9e9e" }, title: "grey[500]" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 206,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 205,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "grey.700", data: { label: "Grey-600", color: "#757575" }, title: "grey[600]" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 209,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 208,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "grey.700", data: { label: "Grey-700", color: "#616161" }, title: "grey[700]" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 212,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 211,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "grey.900", data: { label: "Grey-900", color: "#212121" }, title: "grey[900]" }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 215,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 214,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, md: 4, lg: 2, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ColorBox, { bgcolor: "#fff", data: { label: "Pure White", color: "#ffffff" }, title: "Pure White", dark: true }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 218,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/utils/Color.js",
      lineNumber: 217,
      columnNumber: 25
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 192,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 191,
    columnNumber: 17
  }, this) }, void 0, false, {
    fileName: "app/routes/utils/Color.js",
    lineNumber: 190,
    columnNumber: 13
  }, this)
] }, void 0, true, {
  fileName: "app/routes/utils/Color.js",
  lineNumber: 61,
  columnNumber: 9
}, this) }, void 0, false, {
  fileName: "app/routes/utils/Color.js",
  lineNumber: 60,
  columnNumber: 5
}, this);
var Color_default = UIColor;
export {
  Color_default as default
};
//# sourceMappingURL=/build/routes/utils/Color-MYHPJYRB.js.map
