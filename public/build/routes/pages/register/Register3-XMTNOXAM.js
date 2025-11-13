import {
  AuthCardWrapper_default,
  AuthFooter_default,
  AuthWrapper1_default,
  Formik,
  create$3,
  create$6,
  require_Visibility,
  require_VisibilityOff,
  social_google_default,
  useScriptRef_default
} from "/build/_shared/chunk-4NC2SGVJ.js";
import {
  AnimateButton_default,
  Logo_default
} from "/build/_shared/chunk-G5IXLA6K.js";
import {
  Link
} from "/build/_shared/chunk-PMNVYCUQ.js";
import {
  useSelector
} from "/build/_shared/chunk-M6XQ3NFR.js";
import "/build/_shared/chunk-SALAQIKH.js";
import "/build/_shared/chunk-VKOHRCUQ.js";
import {
  Box_default,
  Button_default,
  Checkbox_default,
  Divider_default,
  FormControlLabel_default,
  FormControl_default,
  FormHelperText_default,
  Grid_default,
  IconButton_default,
  InputAdornment_default,
  InputLabel_default,
  OutlinedInput_default,
  Stack_default,
  TextField_default,
  Typography_default,
  useMediaQuery,
  useTheme
} from "/build/_shared/chunk-6MOZZVYU.js";
import {
  __toESM,
  require_jsx_dev_runtime,
  require_react
} from "/build/_shared/chunk-TFAVYZDK.js";

// app/components/authentication/auth-forms/AuthRegister.js
var import_react2 = __toESM(require_react());

// app/utils/password-strength.js
var value = {
  paper: "#ffffff",
  primaryLight: "#eef2f6",
  primary200: "#90caf9",
  primaryMain: "#2196f3",
  primaryDark: "#1e88e5",
  primary800: "#1565c0",
  secondaryLight: "#ede7f6",
  secondary200: "#b39ddb",
  secondaryMain: "#673ab7",
  secondaryDark: "#5e35b1",
  secondary800: "#4527a0",
  successLight: "#b9f6ca",
  success200: "#69f0ae",
  successMain: "#00e676",
  successDark: "#00c853",
  errorLight: "#ef9a9a",
  errorMain: "#f44336",
  errorDark: "#c62828",
  orangeLight: "#fbe9e7",
  orangeMain: "#ffab91",
  orangeDark: "#d84315",
  warningLight: "#fff8e1",
  warningMain: "#ffe57f",
  warningDark: "#ffc107",
  grey50: "#F8FAFC",
  grey100: "#EEF2F6",
  grey200: "#E3E8EF",
  grey300: "#CDD5DF",
  grey500: "#697586",
  grey600: "#4B5565",
  grey700: "#364152",
  grey900: "#121926",
  darkPaper: "#111936",
  darkBackground: "#1a223f",
  darkLevel1: "#29314f",
  darkLevel2: "#212946",
  darkTextTitle: "#d7dcec",
  darkTextPrimary: "#bdc8f0",
  darkTextSecondary: "#8492c4",
  darkPrimaryLight: "#eef2f6",
  darkPrimaryMain: "#2196f3",
  darkPrimaryDark: "#1e88e5",
  darkPrimary200: "#90caf9",
  darkPrimary800: "#1565c0",
  darkSecondaryLight: "#d1c4e9",
  darkSecondaryMain: "#7c4dff",
  darkSecondaryDark: "#651fff",
  darkSecondary200: "#b39ddb",
  darkSecondary800: "#6200ea"
};
var hasNumber = (number) => new RegExp(/[0-9]/).test(number);
var hasMixed = (number) => new RegExp(/[a-z]/).test(number) && new RegExp(/[A-Z]/).test(number);
var hasSpecial = (number) => new RegExp(/[!#@$%^&*)(+=._-]/).test(number);
var strengthColor = (count) => {
  if (count < 2)
    return { label: "Poor", color: value.errorMain };
  if (count < 3)
    return { label: "Weak", color: value.warningDark };
  if (count < 4)
    return { label: "Normal", color: value.orangeMain };
  if (count < 5)
    return { label: "Good", color: value.successMain };
  if (count < 6)
    return { label: "Strong", color: value.successDark };
  return { label: "Poor", color: value.errorMain };
};
var strengthIndicator = (number) => {
  let strengths = 0;
  if (number.length > 5)
    strengths += 1;
  if (number.length > 7)
    strengths += 1;
  if (hasNumber(number))
    strengths += 1;
  if (hasSpecial(number))
    strengths += 1;
  if (hasMixed(number))
    strengths += 1;
  return strengths;
};

// app/components/authentication/auth-forms/AuthRegister.js
var import_Visibility = __toESM(require_Visibility());
var import_VisibilityOff = __toESM(require_VisibilityOff());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var FirebaseRegister = ({ ...others }) => {
  const theme = useTheme();
  const scriptedRef = useScriptRef_default();
  const matchDownSM = useMediaQuery(theme.breakpoints.down("md"));
  const customization = useSelector((state) => state.customization);
  const [showPassword, setShowPassword] = (0, import_react2.useState)(false);
  const [checked, setChecked] = (0, import_react2.useState)(true);
  const [strength, setStrength] = (0, import_react2.useState)(0);
  const [level, setLevel] = (0, import_react2.useState)();
  const googleHandler = async () => {
    console.error("Register");
  };
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };
  const changePassword = (value2) => {
    const temp = strengthIndicator(value2);
    setStrength(temp);
    setLevel(strengthColor(temp));
  };
  (0, import_react2.useEffect)(() => {
    changePassword("123456");
  }, []);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, direction: "column", justifyContent: "center", spacing: 2, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimateButton_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        Button_default,
        {
          variant: "outlined",
          fullWidth: true,
          onClick: googleHandler,
          size: "large",
          sx: {
            color: "grey.700",
            backgroundColor: theme.palette.grey[50],
            borderColor: theme.palette.grey[100]
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Box_default, { sx: { mr: { xs: 1, sm: 2, width: 20 } }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", { src: social_google_default, alt: "google", width: 16, height: 16, style: { marginRight: matchDownSM ? 8 : 16 } }, void 0, false, {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 91,
              columnNumber: 33
            }, this) }, void 0, false, {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 90,
              columnNumber: 29
            }, this),
            "Sign up with Google"
          ]
        },
        void 0,
        true,
        {
          fileName: "app/components/authentication/auth-forms/AuthRegister.js",
          lineNumber: 79,
          columnNumber: 25
        },
        this
      ) }, void 0, false, {
        fileName: "app/components/authentication/auth-forms/AuthRegister.js",
        lineNumber: 78,
        columnNumber: 21
      }, this) }, void 0, false, {
        fileName: "app/components/authentication/auth-forms/AuthRegister.js",
        lineNumber: 77,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Box_default, { sx: { alignItems: "center", display: "flex" }, children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Divider_default, { sx: { flexGrow: 1 }, orientation: "horizontal" }, void 0, false, {
          fileName: "app/components/authentication/auth-forms/AuthRegister.js",
          lineNumber: 99,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          Button_default,
          {
            variant: "outlined",
            sx: {
              cursor: "unset",
              m: 2,
              py: 0.5,
              px: 7,
              borderColor: `${theme.palette.grey[100]} !important`,
              color: `${theme.palette.grey[900]}!important`,
              fontWeight: 500,
              borderRadius: `${customization.borderRadius}px`
            },
            disableRipple: true,
            disabled: true,
            children: "OR"
          },
          void 0,
          false,
          {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 100,
            columnNumber: 25
          },
          this
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Divider_default, { sx: { flexGrow: 1 }, orientation: "horizontal" }, void 0, false, {
          fileName: "app/components/authentication/auth-forms/AuthRegister.js",
          lineNumber: 117,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "app/components/authentication/auth-forms/AuthRegister.js",
        lineNumber: 98,
        columnNumber: 21
      }, this) }, void 0, false, {
        fileName: "app/components/authentication/auth-forms/AuthRegister.js",
        lineNumber: 97,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, container: true, alignItems: "center", justifyContent: "center", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Box_default, { sx: { mb: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "subtitle1", children: "Sign up with Email address" }, void 0, false, {
        fileName: "app/components/authentication/auth-forms/AuthRegister.js",
        lineNumber: 122,
        columnNumber: 25
      }, this) }, void 0, false, {
        fileName: "app/components/authentication/auth-forms/AuthRegister.js",
        lineNumber: 121,
        columnNumber: 21
      }, this) }, void 0, false, {
        fileName: "app/components/authentication/auth-forms/AuthRegister.js",
        lineNumber: 120,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "app/components/authentication/auth-forms/AuthRegister.js",
      lineNumber: 76,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      Formik,
      {
        initialValues: {
          email: "",
          password: "",
          submit: null
        },
        validationSchema: create$3().shape({
          email: create$6().email("Must be a valid email").max(255).required("Email is required"),
          password: create$6().max(255).required("Password is required")
        }),
        onSubmit: async (values, { setErrors, setStatus, setSubmitting }) => {
          try {
            if (scriptedRef.current) {
              setStatus({ success: true });
              setSubmitting(false);
            }
          } catch (err) {
            console.error(err);
            if (scriptedRef.current) {
              setStatus({ success: false });
              setErrors({ submit: err.message });
              setSubmitting(false);
            }
          }
        },
        children: ({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", { noValidate: true, onSubmit: handleSubmit, ...others, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: matchDownSM ? 0 : 2, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              TextField_default,
              {
                fullWidth: true,
                label: "First Name",
                margin: "normal",
                name: "fname",
                type: "text",
                defaultValue: "",
                sx: { ...theme.typography.customInput }
              },
              void 0,
              false,
              {
                fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                lineNumber: 157,
                columnNumber: 33
              },
              this
            ) }, void 0, false, {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 156,
              columnNumber: 29
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, xs: 12, sm: 6, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              TextField_default,
              {
                fullWidth: true,
                label: "Last Name",
                margin: "normal",
                name: "lname",
                type: "text",
                defaultValue: "",
                sx: { ...theme.typography.customInput }
              },
              void 0,
              false,
              {
                fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                lineNumber: 168,
                columnNumber: 33
              },
              this
            ) }, void 0, false, {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 167,
              columnNumber: 29
            }, this)
          ] }, void 0, true, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 155,
            columnNumber: 25
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FormControl_default, { fullWidth: true, error: Boolean(touched.email && errors.email), sx: { ...theme.typography.customInput }, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InputLabel_default, { htmlFor: "outlined-adornment-email-register", children: "Email Address / Username" }, void 0, false, {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 180,
              columnNumber: 29
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              OutlinedInput_default,
              {
                id: "outlined-adornment-email-register",
                type: "email",
                value: values.email,
                name: "email",
                onBlur: handleBlur,
                onChange: handleChange,
                inputProps: {}
              },
              void 0,
              false,
              {
                fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                lineNumber: 181,
                columnNumber: 29
              },
              this
            ),
            touched.email && errors.email && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FormHelperText_default, { error: true, id: "standard-weight-helper-text--register", children: errors.email }, void 0, false, {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 191,
              columnNumber: 33
            }, this)
          ] }, void 0, true, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 179,
            columnNumber: 25
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            FormControl_default,
            {
              fullWidth: true,
              error: Boolean(touched.password && errors.password),
              sx: { ...theme.typography.customInput },
              children: [
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InputLabel_default, { htmlFor: "outlined-adornment-password-register", children: "Password" }, void 0, false, {
                  fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                  lineNumber: 202,
                  columnNumber: 29
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  OutlinedInput_default,
                  {
                    id: "outlined-adornment-password-register",
                    type: showPassword ? "text" : "password",
                    value: values.password,
                    name: "password",
                    label: "Password",
                    onBlur: handleBlur,
                    onChange: (e) => {
                      handleChange(e);
                      changePassword(e.target.value);
                    },
                    endAdornment: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(InputAdornment_default, { position: "end", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                      IconButton_default,
                      {
                        "aria-label": "toggle password visibility",
                        onClick: handleClickShowPassword,
                        onMouseDown: handleMouseDownPassword,
                        edge: "end",
                        size: "large",
                        children: showPassword ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_Visibility.default, {}, void 0, false, {
                          fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                          lineNumber: 223,
                          columnNumber: 61
                        }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_VisibilityOff.default, {}, void 0, false, {
                          fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                          lineNumber: 223,
                          columnNumber: 78
                        }, this)
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                        lineNumber: 216,
                        columnNumber: 41
                      },
                      this
                    ) }, void 0, false, {
                      fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                      lineNumber: 215,
                      columnNumber: 37
                    }, this),
                    inputProps: {}
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                    lineNumber: 203,
                    columnNumber: 29
                  },
                  this
                ),
                touched.password && errors.password && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FormHelperText_default, { error: true, id: "standard-weight-helper-text-password-register", children: errors.password }, void 0, false, {
                  fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                  lineNumber: 230,
                  columnNumber: 33
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 197,
              columnNumber: 25
            },
            this
          ),
          strength !== 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FormControl_default, { fullWidth: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Box_default, { sx: { mb: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, spacing: 2, alignItems: "center", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              Box_default,
              {
                style: { backgroundColor: level?.color },
                sx: { width: 85, height: 8, borderRadius: "7px" }
              },
              void 0,
              false,
              {
                fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                lineNumber: 241,
                columnNumber: 45
              },
              this
            ) }, void 0, false, {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 240,
              columnNumber: 41
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "subtitle1", fontSize: "0.75rem", children: level?.label }, void 0, false, {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 247,
              columnNumber: 45
            }, this) }, void 0, false, {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 246,
              columnNumber: 41
            }, this)
          ] }, void 0, true, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 239,
            columnNumber: 37
          }, this) }, void 0, false, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 238,
            columnNumber: 33
          }, this) }, void 0, false, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 237,
            columnNumber: 29
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { container: true, alignItems: "center", justifyContent: "space-between", children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            FormControlLabel_default,
            {
              control: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Checkbox_default,
                {
                  checked,
                  onChange: (event) => setChecked(event.target.checked),
                  name: "checked",
                  color: "primary"
                },
                void 0,
                false,
                {
                  fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                  lineNumber: 260,
                  columnNumber: 41
                },
                this
              ),
              label: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "subtitle1", children: [
                "Agree with \xA0",
                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "subtitle1", component: Link, to: "#", children: "Terms & Condition." }, void 0, false, {
                  fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                  lineNumber: 270,
                  columnNumber: 45
                }, this)
              ] }, void 0, true, {
                fileName: "app/components/authentication/auth-forms/AuthRegister.js",
                lineNumber: 268,
                columnNumber: 41
              }, this)
            },
            void 0,
            false,
            {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 258,
              columnNumber: 33
            },
            this
          ) }, void 0, false, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 257,
            columnNumber: 29
          }, this) }, void 0, false, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 256,
            columnNumber: 25
          }, this),
          errors.submit && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Box_default, { sx: { mt: 3 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FormHelperText_default, { error: true, children: errors.submit }, void 0, false, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 280,
            columnNumber: 33
          }, this) }, void 0, false, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 279,
            columnNumber: 29
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Box_default, { sx: { mt: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnimateButton_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            Button_default,
            {
              disableElevation: true,
              disabled: isSubmitting,
              fullWidth: true,
              size: "large",
              type: "submit",
              variant: "contained",
              color: "secondary",
              children: "Sign up"
            },
            void 0,
            false,
            {
              fileName: "app/components/authentication/auth-forms/AuthRegister.js",
              lineNumber: 286,
              columnNumber: 33
            },
            this
          ) }, void 0, false, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 285,
            columnNumber: 29
          }, this) }, void 0, false, {
            fileName: "app/components/authentication/auth-forms/AuthRegister.js",
            lineNumber: 284,
            columnNumber: 25
          }, this)
        ] }, void 0, true, {
          fileName: "app/components/authentication/auth-forms/AuthRegister.js",
          lineNumber: 154,
          columnNumber: 21
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/components/authentication/auth-forms/AuthRegister.js",
        lineNumber: 127,
        columnNumber: 13
      },
      this
    )
  ] }, void 0, true, {
    fileName: "app/components/authentication/auth-forms/AuthRegister.js",
    lineNumber: 75,
    columnNumber: 9
  }, this);
};
var AuthRegister_default = FirebaseRegister;

// app/routes/pages/register/Register3.js
var import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime());
var Register = () => {
  const theme = useTheme();
  const matchDownSM = useMediaQuery(theme.breakpoints.down("md"));
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(AuthWrapper1_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { container: true, direction: "column", justifyContent: "flex-end", sx: { minHeight: "100vh" }, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { container: true, justifyContent: "center", alignItems: "center", sx: { minHeight: "calc(100vh - 68px)" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, sx: { m: { xs: 1, sm: 3 }, mb: 0 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(AuthCardWrapper_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { container: true, spacing: 2, alignItems: "center", justifyContent: "center", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, sx: { mb: 3 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Link, { to: "#", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Logo_default, {}, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 32,
        columnNumber: 45
      }, this) }, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 31,
        columnNumber: 41
      }, this) }, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 30,
        columnNumber: 37
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        Grid_default,
        {
          container: true,
          direction: matchDownSM ? "column-reverse" : "row",
          alignItems: "center",
          justifyContent: "center",
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Stack_default, { alignItems: "center", justifyContent: "center", spacing: 1, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              Typography_default,
              {
                color: theme.palette.secondary.main,
                gutterBottom: true,
                variant: matchDownSM ? "h3" : "h2",
                children: "Sign up"
              },
              void 0,
              false,
              {
                fileName: "app/routes/pages/register/Register3.js",
                lineNumber: 44,
                columnNumber: 53
              },
              this
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              Typography_default,
              {
                variant: "caption",
                fontSize: "16px",
                textAlign: matchDownSM ? "center" : "inherit",
                children: "Enter your credentials to continue"
              },
              void 0,
              false,
              {
                fileName: "app/routes/pages/register/Register3.js",
                lineNumber: 51,
                columnNumber: 53
              },
              this
            )
          ] }, void 0, true, {
            fileName: "app/routes/pages/register/Register3.js",
            lineNumber: 43,
            columnNumber: 49
          }, this) }, void 0, false, {
            fileName: "app/routes/pages/register/Register3.js",
            lineNumber: 42,
            columnNumber: 45
          }, this)
        },
        void 0,
        false,
        {
          fileName: "app/routes/pages/register/Register3.js",
          lineNumber: 36,
          columnNumber: 41
        },
        this
      ) }, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 35,
        columnNumber: 37
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(AuthRegister_default, {}, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 63,
        columnNumber: 41
      }, this) }, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 62,
        columnNumber: 37
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Divider_default, {}, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 66,
        columnNumber: 41
      }, this) }, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 65,
        columnNumber: 37
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, container: true, direction: "column", alignItems: "center", xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        Typography_default,
        {
          component: Link,
          to: "/pages/login/login3",
          variant: "subtitle1",
          sx: { textDecoration: "none" },
          children: "Already have an account?"
        },
        void 0,
        false,
        {
          fileName: "app/routes/pages/register/Register3.js",
          lineNumber: 70,
          columnNumber: 45
        },
        this
      ) }, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 69,
        columnNumber: 41
      }, this) }, void 0, false, {
        fileName: "app/routes/pages/register/Register3.js",
        lineNumber: 68,
        columnNumber: 37
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/pages/register/Register3.js",
      lineNumber: 29,
      columnNumber: 33
    }, this) }, void 0, false, {
      fileName: "app/routes/pages/register/Register3.js",
      lineNumber: 28,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/routes/pages/register/Register3.js",
      lineNumber: 27,
      columnNumber: 25
    }, this) }, void 0, false, {
      fileName: "app/routes/pages/register/Register3.js",
      lineNumber: 26,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "app/routes/pages/register/Register3.js",
      lineNumber: 25,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: 12, sx: { m: 3, mt: 1 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(AuthFooter_default, {}, void 0, false, {
      fileName: "app/routes/pages/register/Register3.js",
      lineNumber: 86,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "app/routes/pages/register/Register3.js",
      lineNumber: 85,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/pages/register/Register3.js",
    lineNumber: 24,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "app/routes/pages/register/Register3.js",
    lineNumber: 23,
    columnNumber: 9
  }, this);
};
var Register3_default = Register;
export {
  Register3_default as default
};
//# sourceMappingURL=/build/routes/pages/register/Register3-XMTNOXAM.js.map
