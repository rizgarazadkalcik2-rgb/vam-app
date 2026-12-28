/* @ds-bundle: {"format":3,"namespace":"VAMDesignSystem_4dbd3a","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"BundleCard","sourcePath":"components/experience/BundleCard.jsx"},{"name":"ExperienceCard","sourcePath":"components/experience/ExperienceCard.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Navbar","sourcePath":"components/navigation/Navbar.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"b0945b617b9a","components/core/Button.jsx":"e668524dd219","components/core/Card.jsx":"f189da59e9ad","components/core/Tag.jsx":"f84d2261942f","components/experience/BundleCard.jsx":"e00c1eddd4a8","components/experience/ExperienceCard.jsx":"4aa5c120fb0b","components/forms/Input.jsx":"e03df710f8eb","components/forms/Select.jsx":"0749201a397c","components/navigation/Navbar.jsx":"c51238a85f5e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.VAMDesignSystem_4dbd3a = window.VAMDesignSystem_4dbd3a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Badge({
  variant = 'default',
  size = 'md',
  dot = false,
  children,
  ...props
}) {
  const variants = {
    default: {
      bg: 'var(--sand-100)',
      color: 'var(--ink-600)',
      border: 'var(--sand-300)'
    },
    primary: {
      bg: 'var(--color-primary-subtle)',
      color: 'var(--terracotta-700)',
      border: 'var(--terracotta-200)'
    },
    secondary: {
      bg: 'var(--color-secondary-subtle)',
      color: 'var(--lapis-700)',
      border: 'var(--lapis-200)'
    },
    gold: {
      bg: 'var(--color-accent-subtle)',
      color: 'var(--gold-700)',
      border: 'var(--gold-200)'
    },
    success: {
      bg: 'var(--color-success-subtle)',
      color: 'var(--color-success)',
      border: '#b8dfc9'
    },
    warning: {
      bg: 'var(--color-warning-subtle)',
      color: 'var(--gold-700)',
      border: 'var(--gold-200)'
    },
    error: {
      bg: 'var(--color-error-subtle)',
      color: 'var(--color-error)',
      border: 'var(--terracotta-200)'
    },
    dark: {
      bg: 'var(--surface-dark)',
      color: 'var(--sand-200)',
      border: 'var(--ink-700)'
    }
  };
  const sizes = {
    sm: {
      fontSize: '9px',
      padding: '2px 6px',
      gap: '4px'
    },
    md: {
      fontSize: 'var(--text-xs)',
      padding: '3px 8px',
      gap: '5px'
    },
    lg: {
      fontSize: 'var(--text-sm)',
      padding: '4px 10px',
      gap: '5px'
    }
  };
  const v = variants[variant] || variants.default;
  const s = sizes[size] || sizes.md;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: s.gap,
      background: v.bg,
      color: v.color,
      border: `1px solid ${v.border}`,
      borderRadius: 'var(--radius-badge)',
      fontSize: s.fontSize,
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: 'var(--tracking-wider)',
      fontFamily: 'var(--font-label)',
      textTransform: 'uppercase',
      padding: s.padding,
      whiteSpace: 'nowrap',
      lineHeight: 1.4
    }
  }, props), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: 'currentColor',
      display: 'inline-block',
      flexShrink: 0
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Inject animation keyframe once
if (typeof document !== 'undefined' && !document.getElementById('vam-btn-kf')) {
  const s = document.createElement('style');
  s.id = 'vam-btn-kf';
  s.textContent = '@keyframes vam-spin{to{transform:rotate(360deg)}}';
  document.head.appendChild(s);
}
function Button({
  variant = 'primary',
  size = 'md',
  children,
  disabled = false,
  loading = false,
  leftIcon = null,
  rightIcon = null,
  fullWidth = false,
  onClick,
  type = 'button',
  href,
  ...props
}) {
  const [hov, setHov] = React.useState(false);
  const [prs, setPrs] = React.useState(false);
  const sizes = {
    sm: {
      fontSize: 'var(--text-xs)',
      padding: '0.375rem 0.875rem',
      height: '30px',
      gap: '5px'
    },
    md: {
      fontSize: 'var(--text-sm)',
      padding: '0.5rem 1.25rem',
      height: '38px',
      gap: '6px'
    },
    lg: {
      fontSize: 'var(--text-base)',
      padding: '0.6875rem 1.75rem',
      height: '46px',
      gap: '7px'
    },
    xl: {
      fontSize: 'var(--text-lg)',
      padding: '0.875rem 2.25rem',
      height: '56px',
      gap: '8px'
    }
  };
  const vMap = {
    primary: {
      bg: hov ? 'var(--color-primary-hover)' : 'var(--color-primary)',
      color: '#fff',
      border: 'var(--color-primary)',
      shadow: hov ? 'var(--shadow-terracotta)' : 'none'
    },
    secondary: {
      bg: hov ? 'var(--color-secondary-hover)' : 'var(--color-secondary)',
      color: '#fff',
      border: 'var(--color-secondary)',
      shadow: hov ? 'var(--shadow-lapis)' : 'none'
    },
    gold: {
      bg: hov ? 'var(--gold-400)' : 'var(--color-accent)',
      color: 'var(--ink-900)',
      border: 'var(--color-accent)',
      shadow: hov ? 'var(--shadow-gold)' : 'none'
    },
    outline: {
      bg: hov ? 'var(--color-primary-subtle)' : 'transparent',
      color: 'var(--color-primary)',
      border: 'var(--color-primary)',
      shadow: 'none'
    },
    ghost: {
      bg: hov ? 'var(--surface-alt)' : 'transparent',
      color: 'var(--text-primary)',
      border: 'transparent',
      shadow: 'none'
    },
    inverse: {
      bg: hov ? 'var(--sand-100)' : '#fff',
      color: 'var(--ink-900)',
      border: '#fff',
      shadow: 'none'
    }
  };
  const v = vMap[variant] || vMap.primary;
  const s = sizes[size] || sizes.md;
  const style = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    height: s.height,
    padding: s.padding,
    fontFamily: 'var(--font-body)',
    fontSize: s.fontSize,
    fontWeight: 'var(--weight-semibold)',
    letterSpacing: 'var(--tracking-wide)',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    background: disabled ? 'var(--ink-200)' : v.bg,
    color: disabled ? 'var(--ink-400)' : v.color,
    border: `1.5px solid ${disabled ? 'var(--ink-200)' : v.border}`,
    borderRadius: 'var(--radius-button)',
    boxShadow: disabled ? 'none' : v.shadow,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.65 : 1,
    width: fullWidth ? '100%' : undefined,
    textDecoration: 'none',
    transform: prs && !disabled ? 'scale(0.97)' : 'scale(1)',
    transition: 'background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-normal) var(--ease-standard), transform var(--duration-instant) ease',
    userSelect: 'none',
    outline: 'none'
  };
  const Tag = href ? 'a' : 'button';
  const extra = href ? {
    href
  } : {
    type,
    disabled: disabled || loading
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: style,
    onClick: !disabled && !loading ? onClick : undefined,
    onMouseEnter: () => setHov(true),
    onMouseLeave: () => {
      setHov(false);
      setPrs(false);
    },
    onMouseDown: () => setPrs(true),
    onMouseUp: () => setPrs(false),
    onFocus: e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-focus)';
    },
    onBlur: e => {
      e.currentTarget.style.boxShadow = disabled ? 'none' : v.shadow;
    }
  }, extra, props), leftIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, leftIcon), loading ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '12px',
      height: '12px',
      border: '2px solid currentColor',
      borderTopColor: 'transparent',
      borderRadius: '50%',
      animation: 'vam-spin 0.75s linear infinite',
      display: 'inline-block'
    }
  }), children) : children, rightIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, rightIcon));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  variant = 'default',
  padding = 'md',
  children,
  as: Tag = 'div',
  onClick,
  ...props
}) {
  const [hov, setHov] = React.useState(false);
  const clickable = !!onClick;
  const paddings = {
    none: '0',
    sm: 'var(--space-4)',
    md: 'var(--space-6)',
    lg: 'var(--space-8)',
    xl: 'var(--space-10)'
  };
  const variantStyles = {
    default: {
      background: 'var(--surface-card)',
      border: 'none',
      boxShadow: hov && clickable ? 'var(--shadow-md)' : 'var(--shadow-sm)'
    },
    elevated: {
      background: 'var(--surface-card)',
      border: 'none',
      boxShadow: hov ? 'var(--shadow-xl)' : 'var(--shadow-lg)'
    },
    outlined: {
      background: 'var(--surface-card)',
      border: '1.5px solid var(--border-default)',
      boxShadow: 'none'
    },
    dark: {
      background: 'var(--surface-dark)',
      border: 'none',
      boxShadow: hov ? 'var(--shadow-xl)' : 'var(--shadow-lg)'
    },
    heritage: {
      background: 'var(--sand-50)',
      border: '1px solid var(--sand-200)',
      boxShadow: hov && clickable ? 'var(--shadow-md)' : 'var(--shadow-sm)'
    }
  };
  const v = variantStyles[variant] || variantStyles.default;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    onMouseEnter: () => setHov(true),
    onMouseLeave: () => setHov(false),
    onClick: onClick,
    style: {
      background: v.background,
      border: v.border,
      borderRadius: 'var(--radius-card)',
      boxShadow: v.boxShadow,
      padding: paddings[padding] || paddings.md,
      cursor: clickable ? 'pointer' : 'default',
      transform: clickable && hov ? 'translateY(-3px)' : 'translateY(0)',
      transition: 'box-shadow var(--duration-normal) var(--ease-standard), transform var(--duration-normal) var(--ease-standard)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, props), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  variant = 'default',
  children,
  onRemove,
  ...props
}) {
  const [hov, setHov] = React.useState(false);
  const variants = {
    default: {
      bg: hov ? 'var(--sand-200)' : 'var(--sand-100)',
      color: 'var(--ink-700)',
      border: 'var(--sand-300)'
    },
    primary: {
      bg: hov ? 'var(--terracotta-100)' : 'var(--color-primary-subtle)',
      color: 'var(--terracotta-700)',
      border: 'var(--terracotta-200)'
    },
    secondary: {
      bg: hov ? 'var(--lapis-100)' : 'var(--color-secondary-subtle)',
      color: 'var(--lapis-700)',
      border: 'var(--lapis-200)'
    }
  };
  const v = variants[variant] || variants.default;
  return /*#__PURE__*/React.createElement("span", _extends({
    onMouseEnter: () => setHov(true),
    onMouseLeave: () => setHov(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '5px',
      background: v.bg,
      color: v.color,
      border: `1px solid ${v.border}`,
      borderRadius: 'var(--radius-tag)',
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      fontFamily: 'var(--font-body)',
      padding: '4px 12px',
      transition: 'background var(--duration-fast) var(--ease-standard)',
      whiteSpace: 'nowrap',
      lineHeight: 1.5
    }
  }, props), children, onRemove && /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '14px',
      height: '14px',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: 'inherit',
      opacity: 0.55,
      padding: 0,
      fontSize: '14px',
      lineHeight: 1,
      borderRadius: '50%'
    },
    "aria-label": "Remove"
  }, "\xD7"));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/experience/BundleCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BUNDLE_GRADIENTS = ['linear-gradient(160deg, #1c1a16 0%, #531f18 40%, #c4522a 70%, #e8bc44 100%)', 'linear-gradient(160deg, #091627 0%, #102340 40%, #2f5fa0 70%, #7aaee4 100%)', 'linear-gradient(160deg, #1c1410 0%, #37271b 40%, #835d3e 70%, #d2b793 100%)'];
const BUNDLE_CARD_I18N = {
  nightsSuffix: { TR: ' Gece', DE: ' Nächte', EN: ' Nights', KU: ' Şev', CKB: ' شەو' },
  eyebrow: { TR: 'Rota Paketi', DE: 'Routenpaket', EN: 'Route Package', KU: 'Pakêta Rê', CKB: 'پاکێتی ڕێگا' },
  perPerson: { TR: 'kişi başı', DE: 'pro Person', EN: 'per person', KU: 'ji bo kesekî', CKB: 'بۆ هەر کەسێک' },
  viewBtn: { TR: 'Paketi İncele', DE: 'Paket ansehen', EN: 'View Package', KU: 'Pakêtê Bibîne', CKB: 'پاکێت ببینە' },
};
function bcT(key, lang) {
  const entry = BUNDLE_CARD_I18N[key];
  return (entry && entry[lang]) || entry.TR;
}
function BundleCard({
  image,
  imageAlt = '',
  title = 'Bundle Title',
  description,
  nights,
  destinations = [],
  price,
  originalPrice,
  currency = '₺',
  includes = [],
  badge,
  gradientIndex = 0,
  lang = 'TR',
  onClick,
  ...props
}) {
  const [hov, setHov] = React.useState(false);
  const [imgFailed, setImgFailed] = React.useState(false);
  const cardStyle = {
    width: '100%',
    background: 'var(--surface-card)',
    borderRadius: 'var(--radius-card)',
    boxShadow: hov ? 'var(--shadow-xl)' : 'var(--shadow-md)',
    overflow: 'hidden',
    cursor: 'pointer',
    transform: hov ? 'translateY(-4px)' : 'translateY(0)',
    transition: 'box-shadow var(--duration-normal) var(--ease-standard), transform var(--duration-normal) var(--ease-standard)',
    fontFamily: 'var(--font-body)',
    display: 'flex',
    flexDirection: 'column'
  };
  const heroStyle = {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
    display: 'block',
    flexShrink: 0,
    background: image ? undefined : BUNDLE_GRADIENTS[gradientIndex % BUNDLE_GRADIENTS.length],
    position: 'relative'
  };
  const bodyStyle = {
    padding: '18px 20px 20px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: cardStyle,
    onMouseEnter: () => setHov(true),
    onMouseLeave: () => setHov(false),
    onClick: onClick
  }, props), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flexShrink: 0
    }
  }, image && !imgFailed ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt,
    style: {
      ...heroStyle
    },
    onError: () => setImgFailed(true)
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      ...heroStyle,
      background: BUNDLE_GRADIENTS[gradientIndex % BUNDLE_GRADIENTS.length]
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(to top, rgba(28,26,22,0.7) 0%, transparent 50%)'
    }
  }), nights && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '12px',
      left: '16px',
      background: 'rgba(28,26,22,0.75)',
      backdropFilter: 'blur(6px)',
      border: '1px solid rgba(255,255,255,0.15)',
      borderRadius: 'var(--radius-sm)',
      padding: '5px 10px',
      fontFamily: 'var(--font-label)',
      fontSize: '10px',
      fontWeight: 600,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--sand-100)'
    }
  }, nights, bcT('nightsSuffix', lang)), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: '12px',
      left: '12px',
      background: 'var(--gold-300)',
      color: 'var(--ink-900)',
      fontFamily: 'var(--font-label)',
      fontSize: '9px',
      fontWeight: 700,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      padding: '3px 8px',
      borderRadius: 'var(--radius-xs)'
    }
  }, badge)), /*#__PURE__*/React.createElement("div", {
    style: bodyStyle
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: '9px',
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'var(--color-primary)',
      marginBottom: '6px'
    }
  }, bcT('eyebrow', lang)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-xl)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-primary)',
      lineHeight: 1.25,
      marginBottom: '8px'
    }
  }, title), description && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-secondary)',
      lineHeight: 1.6,
      marginBottom: '12px'
    }
  }, description), destinations.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '5px',
      flexWrap: 'wrap',
      marginBottom: '12px'
    }
  }, destinations.map((d, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      fontSize: '10px',
      padding: '2px 8px',
      background: 'var(--lapis-50)',
      color: 'var(--lapis-700)',
      border: '1px solid var(--lapis-200)',
      borderRadius: 'var(--radius-pill)',
      fontWeight: 500
    }
  }, d))), includes.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
      marginBottom: '14px',
      borderTop: '1px solid var(--border-subtle)',
      paddingTop: '10px'
    }
  }, includes.map((item, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      fontSize: '11px',
      color: 'var(--text-muted)',
      display: 'flex',
      alignItems: 'center',
      gap: '3px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--color-success)',
      fontSize: '10px'
    }
  }, "\u2713"), item))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 'auto',
      paddingTop: '4px'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-3xl)',
      fontWeight: 700,
      color: 'var(--text-primary)',
      lineHeight: 1
    }
  }, currency, typeof price === 'number' ? price.toLocaleString() : price), originalPrice && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-sm)',
      color: 'var(--text-muted)',
      textDecoration: 'line-through',
      marginLeft: '8px'
    }
  }, currency, typeof originalPrice === 'number' ? originalPrice.toLocaleString() : originalPrice), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '10px',
      color: 'var(--text-muted)',
      marginTop: '2px'
    }
  }, bcT('perPerson', lang))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: '36px',
      padding: '0 16px',
      background: 'var(--color-primary)',
      color: '#fff',
      borderRadius: 'var(--radius-button)',
      fontFamily: 'var(--font-body)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase'
    }
  }, bcT('viewBtn', lang)))));
}
Object.assign(__ds_scope, { BundleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/experience/BundleCard.jsx", error: String((e && e.message) || e) }); }

// components/experience/ExperienceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const GRADIENTS = ['linear-gradient(145deg, #531f18 0%, #c4522a 55%, #e8bc44 100%)', 'linear-gradient(145deg, #102340 0%, #2f5fa0 55%, #7aaee4 100%)', 'linear-gradient(145deg, #37271b 0%, #a27450 60%, #e8bc44 100%)', 'linear-gradient(145deg, #1c1a16 0%, #2f5fa0 50%, #c4522a 100%)'];
function StarRating({
  rating
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '2px'
    }
  }, [1, 2, 3, 4, 5].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      color: i <= Math.round(rating) ? 'var(--gold-400)' : 'var(--sand-300)',
      fontSize: '11px'
    }
  }, "\u2605")));
}
function ExperienceCard({
  image,
  imageAlt = '',
  title = 'Experience Title',
  location,
  duration,
  price,
  originalPrice,
  currency = '₺',
  rating,
  reviewCount,
  tags = [],
  badge,
  gradientIndex = 0,
  featured = false,
  onClick,
  ...props
}) {
  const [hov, setHov] = React.useState(false);
  const [imgFailed, setImgFailed] = React.useState(false);
  const cardStyle = {
    width: '100%',
    background: 'var(--surface-card)',
    borderRadius: 'var(--radius-card)',
    boxShadow: hov ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
    overflow: 'hidden',
    cursor: 'pointer',
    transform: hov ? 'translateY(-4px)' : 'translateY(0)',
    transition: 'box-shadow var(--duration-normal) var(--ease-standard), transform var(--duration-normal) var(--ease-standard)',
    fontFamily: 'var(--font-body)'
  };
  const imgStyle = {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    display: 'block',
    background: image ? undefined : GRADIENTS[gradientIndex % GRADIENTS.length]
  };
  const bodyStyle = {
    padding: '14px 16px 16px'
  };
  const locationStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontFamily: 'var(--font-label)',
    fontSize: '9.5px',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'var(--color-primary)',
    marginBottom: '6px'
  };
  const titleStyle = {
    fontSize: 'var(--text-base)',
    fontWeight: 'var(--weight-semibold)',
    color: 'var(--text-primary)',
    lineHeight: 'var(--leading-snug)',
    marginBottom: '10px'
  };
  const metaStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px',
    flexWrap: 'wrap'
  };
  const metaItemStyle = {
    fontSize: 'var(--text-xs)',
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    gap: '3px'
  };
  const tagsStyle = {
    display: 'flex',
    gap: '5px',
    flexWrap: 'wrap',
    marginBottom: '12px'
  };
  const tagChipStyle = {
    fontSize: '10px',
    padding: '2px 8px',
    background: 'var(--sand-100)',
    color: 'var(--ink-600)',
    border: '1px solid var(--sand-200)',
    borderRadius: 'var(--radius-pill)',
    fontWeight: 'var(--weight-medium)'
  };
  const priceRowStyle = {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between'
  };
  const priceStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: 'var(--text-2xl)',
    fontWeight: 700,
    color: 'var(--text-primary)',
    lineHeight: 1
  };
  const origPriceStyle = {
    fontSize: 'var(--text-sm)',
    color: 'var(--text-muted)',
    textDecoration: 'line-through',
    marginLeft: '6px'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: cardStyle,
    onMouseEnter: () => setHov(true),
    onMouseLeave: () => setHov(false),
    onClick: onClick
  }, props), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, image && !imgFailed ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt,
    style: imgStyle,
    onError: () => setImgFailed(true)
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      ...imgStyle,
      background: GRADIENTS[gradientIndex % GRADIENTS.length]
    }
  }), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: '10px',
      left: '10px',
      background: 'var(--color-primary)',
      color: '#fff',
      fontFamily: 'var(--font-label)',
      fontSize: '9px',
      fontWeight: 600,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      padding: '3px 8px',
      borderRadius: 'var(--radius-xs)'
    }
  }, badge), featured && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: '10px',
      right: '10px',
      background: 'var(--gold-300)',
      color: 'var(--ink-900)',
      fontFamily: 'var(--font-label)',
      fontSize: '9px',
      fontWeight: 600,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      padding: '3px 8px',
      borderRadius: 'var(--radius-xs)'
    }
  }, "\xD6ne \xC7\u0131kan")), /*#__PURE__*/React.createElement("div", {
    style: bodyStyle
  }, location && /*#__PURE__*/React.createElement("div", {
    style: locationStyle
  }, "\u2299 ", location), /*#__PURE__*/React.createElement("div", {
    style: titleStyle
  }, title), /*#__PURE__*/React.createElement("div", {
    style: metaStyle
  }, duration && /*#__PURE__*/React.createElement("span", {
    style: metaItemStyle
  }, "\u25F7 ", duration), rating && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px'
    }
  }, /*#__PURE__*/React.createElement(StarRating, {
    rating: rating
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, rating.toFixed(1), reviewCount ? ` (${reviewCount})` : ''))), tags.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: tagsStyle
  }, tags.map((tag, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: tagChipStyle
  }, tag))), /*#__PURE__*/React.createElement("div", {
    style: priceRowStyle
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: priceStyle
  }, currency, typeof price === 'number' ? price.toLocaleString() : price), originalPrice && /*#__PURE__*/React.createElement("span", {
    style: origPriceStyle
  }, currency, typeof originalPrice === 'number' ? originalPrice.toLocaleString() : originalPrice), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)',
      display: 'block',
      marginTop: '1px'
    }
  }, "ki\u015Fi ba\u015F\u0131")))));
}
Object.assign(__ds_scope, { ExperienceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/experience/ExperienceCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  type = 'text',
  size = 'md',
  placeholder,
  leftIcon,
  rightIcon,
  disabled = false,
  value,
  onChange,
  id,
  ...props
}) {
  const [focused, setFocused] = React.useState(false);
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const sizes = {
    sm: {
      height: '32px',
      fontSize: 'var(--text-sm)',
      padding: '0 10px',
      iconPad: '30px'
    },
    md: {
      height: '40px',
      fontSize: 'var(--text-base)',
      padding: '0 12px',
      iconPad: '38px'
    },
    lg: {
      height: '48px',
      fontSize: 'var(--text-lg)',
      padding: '0 14px',
      iconPad: '44px'
    }
  };
  const s = sizes[size] || sizes.md;
  const borderColor = error ? 'var(--color-error)' : focused ? 'var(--border-focus)' : 'var(--border-default)';
  const boxShadow = error ? 'var(--shadow-focus)' // uses terracotta focus ring — fine for error
  : focused ? 'var(--shadow-focus)' : 'none';
  const wrapStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-1-5)',
    fontFamily: 'var(--font-body)'
  };
  const labelStyle = {
    fontSize: 'var(--text-sm)',
    fontWeight: 'var(--weight-medium)',
    color: error ? 'var(--color-error)' : 'var(--text-primary)'
  };
  const inputWrapStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
  };
  const inputStyle = {
    width: '100%',
    height: s.height,
    fontSize: s.fontSize,
    fontFamily: 'var(--font-body)',
    color: disabled ? 'var(--text-disabled)' : 'var(--text-primary)',
    background: disabled ? 'var(--sand-100)' : 'var(--surface-card)',
    border: `1.5px solid ${borderColor}`,
    borderRadius: 'var(--radius-input)',
    padding: s.padding,
    paddingLeft: leftIcon ? s.iconPad : s.padding.split(' ')[1] || s.padding,
    paddingRight: rightIcon ? s.iconPad : s.padding.split(' ')[1] || s.padding,
    outline: 'none',
    boxShadow,
    transition: 'border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)',
    cursor: disabled ? 'not-allowed' : 'text'
  };
  const iconStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    color: focused ? 'var(--color-primary)' : 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    pointerEvents: 'none',
    fontSize: '16px'
  };
  const hintStyle = {
    fontSize: 'var(--text-xs)',
    color: error ? 'var(--color-error)' : 'var(--text-muted)',
    lineHeight: 1.4
  };
  return /*#__PURE__*/React.createElement("div", {
    style: wrapStyle
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: labelStyle
  }, label), /*#__PURE__*/React.createElement("div", {
    style: inputWrapStyle
  }, leftIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      ...iconStyle,
      left: '10px'
    }
  }, leftIcon), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    placeholder: placeholder,
    disabled: disabled,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: inputStyle
  }, props)), rightIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      ...iconStyle,
      right: '10px'
    }
  }, rightIcon)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: hintStyle
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Select({
  label,
  hint,
  error,
  options = [],
  placeholder = 'Seçiniz…',
  disabled = false,
  value,
  onChange,
  size = 'md',
  id,
  ...props
}) {
  const [focused, setFocused] = React.useState(false);
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const sizes = {
    sm: {
      height: '32px',
      fontSize: 'var(--text-sm)',
      padding: '0 32px 0 10px'
    },
    md: {
      height: '40px',
      fontSize: 'var(--text-base)',
      padding: '0 36px 0 12px'
    },
    lg: {
      height: '48px',
      fontSize: 'var(--text-lg)',
      padding: '0 40px 0 14px'
    }
  };
  const s = sizes[size] || sizes.md;
  const borderColor = error ? 'var(--color-error)' : focused ? 'var(--border-focus)' : 'var(--border-default)';
  const boxShadow = focused ? 'var(--shadow-focus)' : 'none';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-1-5)',
      fontFamily: 'var(--font-body)'
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selectId,
    style: {
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-medium)',
      color: error ? 'var(--color-error)' : 'var(--text-primary)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selectId,
    disabled: disabled,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      width: '100%',
      height: s.height,
      fontSize: s.fontSize,
      fontFamily: 'var(--font-body)',
      color: value ? 'var(--text-primary)' : 'var(--text-muted)',
      background: disabled ? 'var(--sand-100)' : 'var(--surface-card)',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-input)',
      padding: s.padding,
      outline: 'none',
      boxShadow,
      appearance: 'none',
      WebkitAppearance: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)'
    }
  }, props), placeholder && /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true,
    hidden: true
  }, placeholder), options.map(opt => /*#__PURE__*/React.createElement("option", {
    key: opt.value,
    value: opt.value
  }, opt.label))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: 'var(--text-muted)',
      fontSize: '10px'
    }
  }, "\u25BE")), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--text-xs)',
      color: error ? 'var(--color-error)' : 'var(--text-muted)',
      lineHeight: 1.4
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Navbar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LANGS = ['TR', 'EN', 'AR', 'FA', 'KU', 'DE'];
function Navbar({
  variant = 'light',
  links = [{
    label: 'Destinations',
    href: '#'
  }, {
    label: 'Bundles',
    href: '#'
  }, {
    label: 'Experiences',
    href: '#'
  }, {
    label: 'About',
    href: '#'
  }],
  activeLang = 'EN',
  langOptions = LANGS,
  onLangChange,
  ctaLabel = 'Book Now',
  onCtaClick,
  logoSrc,
  activeLink,
  ...props
}) {
  const [langOpen, setLangOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [hovLink, setHovLink] = React.useState(null);
  const themes = {
    light: {
      bg: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      color: 'var(--text-primary)',
      linkColor: 'var(--text-secondary)',
      linkHov: 'var(--color-primary)',
      logoColor: 'var(--ink-900)',
      langBg: 'var(--sand-50)'
    },
    dark: {
      bg: 'var(--surface-dark)',
      border: 'none',
      color: 'var(--text-inverse)',
      linkColor: 'var(--sand-300)',
      linkHov: 'var(--color-accent)',
      logoColor: '#fff',
      langBg: 'var(--ink-800)'
    },
    transparent: {
      bg: 'transparent',
      border: 'none',
      color: '#fff',
      linkColor: 'rgba(255,255,255,0.8)',
      linkHov: '#fff',
      logoColor: '#fff',
      langBg: 'rgba(0,0,0,0.25)'
    }
  };
  const t = themes[variant] || themes.light;
  const navStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '64px',
    padding: '0 32px',
    background: t.bg,
    borderBottom: t.border,
    fontFamily: 'var(--font-body)',
    position: 'relative',
    zIndex: 100
  };
  const logoStyle = {
    fontFamily: 'var(--font-label)',
    fontSize: '22px',
    fontWeight: 700,
    letterSpacing: '0.08em',
    color: t.logoColor,
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  };
  const linkStyle = (isActive, isHov) => ({
    fontSize: 'var(--text-sm)',
    fontWeight: 'var(--weight-medium)',
    color: isActive ? variant === 'light' ? 'var(--color-primary)' : 'var(--color-accent)' : isHov ? t.linkHov : t.linkColor,
    textDecoration: 'none',
    letterSpacing: '0.01em',
    whiteSpace: 'nowrap',
    borderBottom: isActive ? `2px solid ${variant === 'light' ? 'var(--color-primary)' : 'var(--color-accent)'}` : '2px solid transparent',
    paddingBottom: '2px',
    transition: 'color var(--duration-fast) var(--ease-standard)',
    cursor: 'pointer'
  });
  const langBtnStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    background: t.langBg,
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    padding: '5px 10px',
    fontSize: 'var(--text-xs)',
    fontWeight: 'var(--weight-semibold)',
    fontFamily: 'var(--font-label)',
    letterSpacing: '0.1em',
    color: t.color,
    cursor: 'pointer'
  };
  const dropdownStyle = {
    position: 'absolute',
    top: '100%',
    right: 0,
    background: 'var(--surface-card)',
    border: '1px solid var(--border-subtle)',
    borderRadius: 'var(--radius-md)',
    boxShadow: 'var(--shadow-lg)',
    overflow: 'hidden',
    minWidth: '80px',
    zIndex: 200
  };
  const ctaStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    height: '36px',
    padding: '0 18px',
    background: 'var(--color-primary)',
    color: '#fff',
    border: '1.5px solid var(--color-primary)',
    borderRadius: 'var(--radius-button)',
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-xs)',
    fontWeight: 'var(--weight-semibold)',
    letterSpacing: 'var(--tracking-wide)',
    textTransform: 'uppercase',
    cursor: 'pointer',
    textDecoration: 'none'
  };
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: navStyle
  }, props), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: logoStyle
  }, logoSrc ? /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "VAM",
    style: {
      height: '36px',
      width: 'auto'
    }
  }) : 'VAM'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '28px'
    }
  }, links.map((link, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: link.href || '#',
    onMouseEnter: () => setHovLink(i),
    onMouseLeave: () => setHovLink(null),
    style: linkStyle(link.label === activeLink, hovLink === i)
  }, link.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: langBtnStyle,
    onClick: () => setLangOpen(!langOpen)
  }, activeLang, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: '8px',
      opacity: 0.7
    }
  }, "\u25BE")), langOpen && /*#__PURE__*/React.createElement("div", {
    style: dropdownStyle
  }, langOptions.map(lang => /*#__PURE__*/React.createElement("button", {
    key: lang,
    onClick: () => {
      onLangChange?.(lang);
      setLangOpen(false);
    },
    style: {
      display: 'block',
      width: '100%',
      padding: '8px 12px',
      background: lang === activeLang ? 'var(--sand-50)' : 'transparent',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'var(--font-label)',
      fontSize: 'var(--text-xs)',
      fontWeight: lang === activeLang ? 700 : 400,
      letterSpacing: '0.1em',
      textAlign: 'left',
      color: lang === activeLang ? 'var(--color-primary)' : 'var(--text-primary)'
    }
  }, lang)))), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: ctaStyle,
    onClick: onCtaClick
  }, ctaLabel)));
}
Object.assign(__ds_scope, { Navbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Navbar.jsx", error: String((e && e.message) || e) }); }


__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.BundleCard = __ds_scope.BundleCard;

__ds_ns.ExperienceCard = __ds_scope.ExperienceCard;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Navbar = __ds_scope.Navbar;

})();

;(function () {
const { Button, Badge, ExperienceCard, BundleCard } = window.VAMDesignSystem_4dbd3a;
const R = window.__resources || {};
const PHOTOS = {
    gobeklitepe: R.gobeklitepe,
    van: R.van,
    mardin: R.mardin,
    harran: R.harran,
    nemrut: R.nemrut,
    catalhoyuk: R.catalhoyuk,
    diyarbakir: R.diyarbakir,
};
const NAV_LINKS = [
    ['nav_home', '/', true],
    ['nav_destinations', '/destinations'],
    ['nav_bundles', '/paketler'],
    ['nav_experiences', '/experiences'],
    ['nav_matchweekends', '/match-weekends'],
    ['nav_about', '/about'],
];
const LANGS = ['TR', 'DE', 'EN', 'KU', 'CKB'];
const FILTERS = ['Tümü', 'Arkeoloji', 'Doğa', 'Tarih', 'Kültür', 'Gastronomi'];
const DESTS = ['Tümü', 'Göbeklitepe', 'Van Kalesi', 'Mardin', 'Nemrut', 'Harran', 'Çatalhöyük', 'Diyarbakır'];
const DEST_CHIP_IMG = {
    'Göbeklitepe': PHOTOS.gobeklitepe,
    'Van Kalesi': PHOTOS.van,
    'Mardin': PHOTOS.mardin,
    'Nemrut': PHOTOS.nemrut,
    'Harran': PHOTOS.harran,
    'Çatalhöyük': PHOTOS.catalhoyuk,
    'Diyarbakır': PHOTOS.diyarbakir,
};
const DEST_STRIP = [
    { name: 'Göbeklitepe', era: '12.000 yıl', eraDE: '12.000 Jahre', eraEN: '12,000 years', eraKU: '12.000 sal', eraCKB: '١٢،٠٠٠ ساڵ', img: PHOTOS.gobeklitepe },
    { name: 'Van Kalesi', era: 'Urartu 9. yy', eraDE: 'Urartu, 9. Jh. v. Chr.', eraEN: 'Urartu, 9th c. BC', eraKU: 'Urartu, sedsala 9. B.Z.', eraCKB: 'ئوراردۆ، سەدەی ٩ پێش زایین', img: PHOTOS.van },
    { name: 'Mardin', era: 'M.Ö. 4. yy', eraDE: '4. Jh. v. Chr.', eraEN: '4th c. BC', eraKU: 'Sedsala 4. B.Z.', eraCKB: 'سەدەی ٤ پێش زایین', img: PHOTOS.mardin },
    { name: 'Harran', era: 'Neolitik', eraDE: 'Neolithikum', eraEN: 'Neolithic', eraKU: 'Neolîtîk', eraCKB: 'نیۆلیتیک', img: PHOTOS.harran },
    { name: 'Nemrut Dağı', era: 'M.Ö. 62', eraDE: '62 v. Chr.', eraEN: '62 BC', eraKU: '62 B.Z.', eraCKB: 'ساڵی ٦٢ پێش زایین', img: PHOTOS.nemrut },
    { name: 'Diyarbakır', era: 'Roma–Ortaçağ', eraDE: 'Rom bis Mittelalter', eraEN: 'Roman–Medieval', eraKU: 'Roma–Serdema Navîn', eraCKB: 'ڕۆما – سەردەمی ناوەڕاست', img: PHOTOS.diyarbakir },
];
const DEFAULT_STATS = [
    { num: '12.000', label_tr: 'Yıllık Tarih', label_de: 'Jahre Geschichte', label_en: 'Years of History', label_ku: 'Salên Dîrokê', label_ckb: 'ساڵانی مێژوو' },
    { num: '5', label_tr: 'Dil Desteği', label_de: 'Sprachen', label_en: 'Languages Supported', label_ku: 'Piştgiriya Ziman', label_ckb: 'پشتگیریی زمان' },
    { num: '15', label_tr: 'Destinasyon', label_de: 'Destinationen', label_en: 'Destinations', label_ku: 'Cihên Gerê', label_ckb: 'شوێنی گەشتیاری' },
];
const DEFAULT_SECTIONS = [
    { section_key: 'stats', enabled: true },
    { section_key: 'dest_strip', enabled: true },
    { section_key: 'experiences', enabled: true },
    { section_key: 'bundles', enabled: true },
    { section_key: 'why_vam', enabled: true },
    { section_key: 'cta', enabled: true },
    { section_key: 'lang_strip', enabled: true },
];
const EXPERIENCES = [
    { id: 1, title: 'Göbeklitepe Gün Batımı Turu', image: PHOTOS.gobeklitepe, location: 'Şanlıurfa, TR', duration: '4 saat', price: 850, tags: ['Arkeoloji'], badge: 'UNESCO', gradientIndex: 0 },
    { id: 2, title: 'Van Gölü & Akdamar Adası', image: PHOTOS.van, location: 'Van, TR', duration: 'Tam Gün', price: 1200, tags: ['Doğa'], featured: true, gradientIndex: 1 },
    { id: 3, title: 'Mardin Eski Şehir Yürüyüşü', image: PHOTOS.mardin, location: 'Mardin, TR', duration: '3 saat', price: 650, tags: ['Tarih'], gradientIndex: 2 },
    { id: 4, title: 'Harran Köyü & Kule Evleri', image: PHOTOS.harran, location: 'Şanlıurfa, TR', duration: '5 saat', price: 780, tags: ['Kültür'], gradientIndex: 3 },
];
const PILLARS_TXT = {
    TR: [
        { num: '01', title: 'Yerel Uzmanlar', body: 'Bölgenin en deneyimli arkeolog rehberleri eşliğinde her deneyim.' },
        { num: '02', title: 'Küratörlü Rotalar', body: 'Arkeologlar ve tarihçilerle tasarlanmış özgün güzergahlar.' },
        { num: '03', title: '5 Dil Desteği', body: 'Diaspora, komşu ülkeler ve yurt içi ziyaretçiler için.' },
        { num: '04', title: 'Doğrudan Etki', body: 'Yaptığın her rezervasyon, ziyaret ettiğin bölgenin yerel ekonomisine doğrudan katkı sağlar.' },
    ],
    DE: [
        { num: '01', title: 'Lokale Experten', body: 'Jedes Erlebnis mit den erfahrensten Archäologie-Guides der Region.' },
        { num: '02', title: 'Kuratierte Routen', body: 'Originelle Reiserouten, entwickelt mit Archäologen und Historikern.' },
        { num: '03', title: '5 Sprachen', body: 'Für die Diaspora, Nachbarländer und Reisende im Inland.' },
        { num: '04', title: 'Direkte Wirkung', body: 'Jede Buchung unterstützt direkt die lokale Wirtschaft der besuchten Region.' },
    ],
    EN: [
        { num: '01', title: 'Local Experts', body: 'Every experience led by the region\'s most experienced archaeology guides.' },
        { num: '02', title: 'Curated Routes', body: 'Original itineraries designed with archaeologists and historians.' },
        { num: '03', title: '5 Languages', body: 'For the diaspora, neighboring countries, and domestic visitors.' },
        { num: '04', title: 'Direct Impact', body: 'Every booking you make directly supports the local economy of the region you visit.' },
    ],
    KU: [
        { num: '01', title: 'Pisporên Herêmî', body: 'Her ezmûn bi rêberên arkeolojiyê yên herî xwedî ezmûn ên herêmê.' },
        { num: '02', title: 'Rêyên Amadekirî', body: 'Rêyên orîjînal ên bi arkeolog û dîrokzanan hatine amadekirin.' },
        { num: '03', title: '5 Ziman', body: 'Ji bo diasporayê, welatên cîran û mêvanên hundir.' },
        { num: '04', title: 'Bandora Rasterast', body: 'Her rezervasyona te, li herêma ku tu serdana wê dikî, rasterast alîkariya aboriya herêmî dike.' },
    ],
    CKB: [
        { num: '01', title: 'پسپۆڕی ناوخۆیی', body: 'هەر ئەزموونێک لەگەڵ ڕابەرە ئارکیۆلۆژییە ئەزموونمەندەکانی هەرێمەکە.' },
        { num: '02', title: 'ڕێگای ئامادەکراو', body: 'ڕێگای ڕەسەن کە لەگەڵ ئارکیۆلۆژیستان و مێژوونووسان ئامادەکراون.' },
        { num: '03', title: 'پشتگیریی ٥ زمان', body: 'بۆ دیاسپۆرا، وڵاتانی دراوسێ و میوانی ناوخۆیی.' },
        { num: '04', title: 'کاریگەریی ڕاستەوخۆ', body: 'هەر ڕیزێرڤێکی تۆ، لە هەرێمی سەردانکراودا، ڕاستەوخۆ یارمەتی ئابووریی ناوخۆیی دەدات.' },
    ],
};
const PILLARS = PILLARS_TXT.TR;
const T = {
    nav_home: { TR: 'Ana Sayfa', DE: 'Startseite', EN: 'Home', KU: 'Serûpel', CKB: 'پەڕەی سەرەکی' },
    nav_destinations: { TR: 'Destinasyonlar', DE: 'Destinationen', EN: 'Destinations', KU: 'Cihên Gerê', CKB: 'شوێنی گەشتیاری' },
    nav_bundles: { TR: 'Paketler', DE: 'Pakete', EN: 'Packages', KU: 'Pakêt', CKB: 'پاکێت' },
    nav_experiences: { TR: 'Deneyimler', DE: 'Erlebnisse', EN: 'Experiences', KU: 'Ezmûn', CKB: 'ئەزموون' },
    nav_matchweekends: { TR: 'Match Weekends', DE: 'Match Weekends', EN: 'Match Weekends', KU: 'Match Weekends', CKB: 'Match Weekends' },
    nav_about: { TR: 'Hakkımızda', DE: 'Über uns', EN: 'About Us', KU: 'Der Barê Me De', CKB: 'دەربارەی ئێمە' },
    nav_cta: { TR: 'Rezervasyon', DE: 'Buchung', EN: 'Reservation', KU: 'Rezervasyon', CKB: 'ڕیزێرڤ' },
    hero_sub: {
        TR: "Göbeklitepe'den Çatalhöyük'e — 12.000 yıllık kültürel mirasın içinden küratörlü deneyimler ve uzman rehberli bundle paketleri.",
        DE: 'Von Göbeklitepe bis Çatalhöyük — kuratierte Erlebnisse und Reisepakete mit Expertenführung, mitten im 12.000 Jahre alten Kulturerbe.',
        EN: 'From Göbeklitepe to Çatalhöyük — curated experiences and expert-guided bundle packages within 12,000 years of cultural heritage.',
        KU: 'Ji Gobeklîtepeyê heta Çatalhöyükê — di nav mîrateya çandî ya 12.000 salî de ezmûnên hilbijartî û pakêtên bi rêberên pispor.',
        CKB: 'لە گۆبەکلیتەپەوە هەتا چاتالهۆیۆک — لەناو میراتی کەلتووریی ١٢،٠٠٠ ساڵەدا ئەزموونی هەڵبژێردراو و پاکێت لەگەڵ ڕابەری پسپۆڕ.',
    },
    sf_destination: { TR: 'Destinasyon', DE: 'Reiseziel', EN: 'Destination', KU: 'Cîh', CKB: 'شوێن' },
    sf_date: { TR: 'Tarih', DE: 'Datum', EN: 'Date', KU: 'Dîrok', CKB: 'بەروار' },
    sf_date_choose: { TR: 'Tarih Seçin', DE: 'Datum wählen', EN: 'Choose Date', KU: 'Dîrokê Hilbijêre', CKB: 'بەروار هەڵبژێرە' },
    sf_guests: { TR: 'Kişi Sayısı', DE: 'Personenanzahl', EN: 'Number of People', KU: 'Hejmara Kesan', CKB: 'ژمارەی کەس' },
    sf_guests_unit: { TR: 'Yetişkin', DE: 'Erwachsene', EN: 'Adults', KU: 'Mezin', CKB: 'گەورە' },
    sf_experience: { TR: 'Deneyim', DE: 'Erlebnis', EN: 'Experience', KU: 'Ezmûn', CKB: 'ئەزموون' },
    sf_search_btn: { TR: '⊙ Keşfet', DE: '⊙ Entdecken', EN: '⊙ Discover', KU: '⊙ Vedigere', CKB: '⊙ گەڕان' },
    sf_date_est: { TR: 'TAHMINI BAŞLANGIÇ', DE: 'GESCHÄTZTER START', EN: 'ESTIMATED START', KU: 'DESTPÊKA TEXMÎNÎ', CKB: 'دەستپێکی خەمڵێنراو' },
    sf_capacity_note: {
        TR: 'Kapasite 20+ kişi için lütfen info@visitvam.com adresinden iletişime geçin.',
        DE: 'Für eine Kapazität von 20+ Personen kontaktieren Sie uns bitte unter info@visitvam.com.',
        EN: 'For a capacity of 20+ people, please contact us at info@visitvam.com.',
        KU: 'Ji bo kapasîteya 20+ kesan, ji kerema xwe bi info@visitvam.com re têkilî daynin.',
        CKB: 'بۆ کاپاسیتی ٢٠+ کەس، تکایە لەگەڵ info@visitvam.com پەیوەندی بگرن.',
    },
    scroll_cue: { TR: 'Keşfet', DE: 'Entdecken', EN: 'Discover', KU: 'Vedigere', CKB: 'بڕۆ' },
    stat_years: { TR: 'Yıllık Tarih', DE: 'Jahre Geschichte', EN: 'Years of History', KU: 'Salên Dîrokê', CKB: 'ساڵانی مێژوو' },
    stat_langs: { TR: 'Dil Desteği', DE: 'Sprachen', EN: 'Languages Supported', KU: 'Piştgiriya Ziman', CKB: 'پشتگیریی زمان' },
    stat_dest: { TR: 'Destinasyon', DE: 'Destinationen', EN: 'Destinations', KU: 'Cihên Gerê', CKB: 'شوێنی گەشتیاری' },
    stat_guides: { TR: 'Yerel Rehber', DE: 'Lokale Guides', EN: 'Local Guides', KU: 'Rêberên Herêmî', CKB: 'ڕابەری هەرێمی' },
    stat_rating: { TR: 'Ortalama Puan', DE: 'Durchschnittsbewertung', EN: 'Average Rating', KU: 'Nirxa Navîn', CKB: 'نرخاندنی ناوەند' },
    dest_pick_selected: { TR: '✓ Seçili', DE: '✓ Ausgewählt', EN: '✓ Selected', KU: '✓ Hatiye Hilbijartin', CKB: '✓ هەڵبژێردراوە' },
    dest_pick_choose: { TR: '○ Bu Görseli Seç', DE: '○ Dieses Bild wählen', EN: '○ Choose This Image', KU: '○ Vê Wêneyê Hilbijêre', CKB: '○ ئەم وێنەیە هەڵبژێرە' },
    dest_hint_picked: { TR: 'hero görseli olarak seçildi', DE: 'als Titelbild ausgewählt', EN: 'selected as hero image', KU: 'wek wêneyê serekî hat hilbijartin', CKB: 'وەک وێنەی سەرەکی هەڵبژێردرا' },
    dest_hint_default: {
        TR: 'Bir görsele tıklayarak yukarıdaki hero görselini değiştirebilirsiniz',
        DE: 'Klicken Sie auf ein Bild, um das Titelbild oben zu ändern',
        EN: 'Click an image to change the hero image above',
        KU: 'Bi tikandina wêneyekî hûn dikarin wêneyê serekî yê jorîn biguherînin',
        CKB: 'بە کرتەکردن لەسەر وێنەیەک دەتوانن وێنەی سەرەکی سەرەوە بگۆڕن',
    },
    eyebrow_experiences: { TR: 'Öne Çıkan Deneyimler', DE: 'Ausgewählte Erlebnisse', EN: 'Featured Experiences', KU: 'Ezmûnên Taybet', CKB: 'ئەزموونی تایبەت' },
    exp_title_line1: { TR: 'Antik Topraklarda', DE: 'Einzigartige Momente', EN: 'Unforgettable Moments', KU: 'Kêlîyên Jibîrnekirin', CKB: 'ساتی لەبیرنەکراو' },
    exp_title_line2: { TR: 'Eşsiz Anlar', DE: 'auf antikem Boden', EN: 'on Ancient Ground', KU: 'Li Ser Axa Kevnar', CKB: 'لەسەر خاکی کۆن' },
    exp_all_btn: { TR: 'Tüm Deneyimler →', DE: 'Alle Erlebnisse →', EN: 'All Experiences →', KU: 'Hemû Ezmûn →', CKB: 'هەموو ئەزموونەکان →' },
    exp_none_yet: { TR: 'Yakında yeni paketler eklenecek.', DE: 'Neue Pakete folgen in Kürze.', EN: 'New packages coming soon.', KU: 'Pakêtên nû di demek nêz de tên zêdekirin.', CKB: 'پاکێتی نوێ لە داهاتوودا زیاد دەکرێت.' },
    exp_none_in_filter: { TR: 'Bu kategoride henüz paket yok.', DE: 'In dieser Kategorie gibt es noch keine Pakete.', EN: 'No packages in this category yet.', KU: 'Di vê kategoriyê de hîn pakêt tune.', CKB: 'هێشتا پاکێت لەم بەشەدا نییە.' },
    exp_night: { TR: 'gece', DE: 'Nächte', EN: 'nights', KU: 'şev', CKB: 'شەو' },
    exp_night_one: { TR: 'gece', DE: 'Nacht', EN: 'night', KU: 'şev', CKB: 'شەو' },
    exp_more_soon: { TR: 'Daha fazla deneyim', DE: 'Weitere Erlebnisse', EN: 'More experiences', KU: 'Ezmûnên din', CKB: 'ئەزموونی دیکە' },
    exp_more_soon2: { TR: 'yakında eklenecek', DE: 'folgen in Kürze', EN: 'coming soon', KU: 'di demek nêz de tên zêdekirin', CKB: 'بەم زووانە زیاد دەکرێت' },
    eyebrow_bundles: { TR: 'Paket Koleksiyonu', DE: 'Paketkollektion', EN: 'Package Collection', KU: 'Berhevoka Pakêtan', CKB: 'کۆمەڵەی پاکێت' },
    bundle_title_line1: { TR: 'Kültür', DE: 'Unsere', EN: 'Our', KU: 'Rêyên Me', CKB: 'ڕێگا' },
    bundle_title_line2: { TR: 'Rotalarımız', DE: 'Kulturreisen', EN: 'Cultural Routes', KU: 'yên Çandî', CKB: 'کەلتوورییەکانمان' },
    bundle_desc: {
        TR: 'Yerel operatörlerle revenue-share modeliyle hazırlanan, konaklama ve rehberlik dahil küratörlü paketler.',
        DE: 'Kuratierte Pakete mit Unterkunft und Führung, entwickelt mit lokalen Partnern im Revenue-Share-Modell.',
        EN: 'Curated packages including accommodation and guiding, developed with local partners on a revenue-share model.',
        KU: 'Bi operatorên herêmî re, di modela parvekirina dahatê de amade kirî, pakêtên hilbijartî ku cîwar û rêberî tê de ne.',
        CKB: 'لەگەڵ ئۆپەراتۆرە ناوخۆییەکان، لە مۆدێلی هاوبەشکردنی داهاتدا ئامادەکراو، پاکێتی هەڵبژێردراو کە جێگە و ڕابەرایەتی تێدایە.',
    },
    bundle_all_btn: { TR: 'Tüm Paketler →', DE: 'Alle Pakete →', EN: 'All Packages →', KU: 'Hemû Pakêt →', CKB: 'هەموو پاکێتەکان →' },
    bundle_loading: { TR: 'Paketler yükleniyor…', DE: 'Pakete werden geladen…', EN: 'Loading packages…', KU: 'Pakêt tên barkirin…', CKB: 'پاکێت باردەکرێت…' },
    bundle_none: { TR: 'Şu anda aktif paket bulunmuyor.', DE: 'Derzeit sind keine Pakete verfügbar.', EN: 'No active packages at the moment.', KU: 'Niha tu pakêta çalak tune ye.', CKB: 'ئێستا هیچ پاکێتێکی چالاک نییە.' },
    eyebrow_why: { TR: 'Neden VAM', DE: 'Warum VAM', EN: 'Why VAM', KU: 'Çima VAM', CKB: 'بۆچی VAM' },
    why_title_line1: { TR: 'Tarihi Yaşayan', DE: 'Eine Plattform,', EN: 'A Platform', KU: 'Platformek', CKB: 'پلاتفۆرمێک' },
    why_title_line2: { TR: 'Bir Platform', DE: 'die Geschichte lebt', EN: 'Where History Lives', KU: 'Ku Dîrok Tê De Dijî', CKB: 'کە مێژوو تێیدا دەژیێت' },
    why_desc: {
        TR: "Doğu Anadolu ve Mezopotamya'nın 12.000 yıllık mirasını dijital bir platforma taşıyoruz. Her rezervasyon yerel ekonomiye doğrudan katkı sağlar.",
        DE: 'Wir bringen das 12.000 Jahre alte Erbe Ostanatoliens und Mesopotamiens auf eine digitale Plattform. Jede Buchung kommt direkt der lokalen Wirtschaft zugute.',
        EN: 'We bring the 12,000-year heritage of Eastern Anatolia and Mesopotamia to a digital platform. Every booking directly benefits the local economy.',
        KU: 'Em mîrateya 12.000 salî ya Anatolya Rojhilat û Mezopotamyayê vediguherînin platformek dîjîtal. Her rezervasyon rasterast alîkariya aboriya herêmî dike.',
        CKB: 'ئێمە میراتی ١٢،٠٠٠ ساڵەی ئەناتۆلیای ڕۆژهەڵات و مێزۆپۆتامیا دەگۆڕین بۆ پلاتفۆرمێکی دیجیتاڵ. هەر ڕیزێرڤێک ڕاستەوخۆ یارمەتی ئابووریی ناوخۆیی دەدات.',
    },
    why_btn: { TR: 'Hikayemizi Keşfet', DE: 'Unsere Geschichte entdecken', EN: 'Discover Our Story', KU: 'Çîroka Me Vedigere', CKB: 'چیرۆکی ئێمە ببینە' },
    cta_eyebrow: { TR: 'Kişisel Güzergah Tasarımı', DE: 'Persönliche Routenplanung', EN: 'Personal Route Design', KU: 'Amadekirina Rêya Taybet', CKB: 'ئامادەکردنی ڕێگای تایبەت' },
    cta_title_line1: { TR: 'Sana Özel Bir Rota', DE: 'Wir gestalten deine', EN: 'Let Us Design', KU: 'Em Ji Te Re Rêyek', CKB: 'ئێمە بۆت' },
    cta_title_line2: { TR: 'Hazırlayalım', DE: 'persönliche Route', EN: 'Your Own Route', KU: 'Taybet Amade Dikin', CKB: 'ڕێگایەکی تایبەت ئامادە دەکەین' },
    cta_desc: {
        TR: 'Arkeoloji, gastronomi, doğa veya kültür — uzman rehberlerimiz senin için kişisel bir güzergah tasarlar.',
        DE: 'Archäologie, Gastronomie, Natur oder Kultur — unsere Expertenguides gestalten deine persönliche Route.',
        EN: 'Archaeology, gastronomy, nature, or culture — our expert guides design a personal route just for you.',
        KU: 'Arkeolojî, xwarinên herêmî, xwezayê an çand — rêberên me yên pispor ji te re rêyek taybet çêdikin.',
        CKB: 'ئارکیۆلۆژی، خواردنی ناوخۆیی، سروشت یان کەلتوور — ڕابەرە پسپۆڕەکانمان بۆت ڕێگایەکی تایبەت دروست دەکەن.',
    },
    cta_btn1: { TR: 'Rota Tasarla', DE: 'Route gestalten', EN: 'Design a Route', KU: 'Rê Amade Bike', CKB: 'ڕێگا ئامادە بکە' },
    cta_btn2: { TR: 'Rehberle Konuş', DE: 'Mit einem Guide sprechen', EN: 'Talk to a Guide', KU: 'Bi Rêberekî Re Biaxive', CKB: 'لەگەڵ ڕابەرێک بدوێ' },
    lang_strip_label: { TR: 'Desteklenen Diller', DE: 'Unterstützte Sprachen', EN: 'Supported Languages', KU: 'Zimanên Piştgirîkirî', CKB: 'زمانە پشتگیریکراوەکان' },
    lang_strip_title: { TR: '5 Dilde Turizm Deneyimi', DE: 'Reiseerlebnis in 5 Sprachen', EN: 'Travel Experience in 5 Languages', KU: 'Ezmûna Gerê bi 5 Zimanan', CKB: 'ئەزموونی گەشتیاری بە ٥ زمان' },
    footer_tagline: {
        TR: '12.000 yıllık topraklarda yeni çağın turizmi.',
        DE: 'Reisen einer neuen Zeit auf 12.000 Jahre altem Boden.',
        EN: 'A new era of travel across 12,000-year-old lands.',
        KU: 'Li ser axa 12.000 salî, geriyana serdemek nû.',
        CKB: 'لەسەر خاکی ١٢،٠٠٠ ساڵە، گەشتیاریی سەردەمێکی نوێ.',
    },
    footer_col_platform: { TR: 'Platform', DE: 'Platform', EN: 'Platform', KU: 'Platform', CKB: 'پلاتفۆرم' },
    footer_col_company: { TR: 'Şirket', DE: 'Unternehmen', EN: 'Company', KU: 'Şirket', CKB: 'کۆمپانیا' },
    footer_col_support: { TR: 'Destek', DE: 'Support', EN: 'Support', KU: 'Piştgirî', CKB: 'پشتگیری' },
    footer_guides: { TR: 'Rehberler', DE: 'Guides', EN: 'Guides', KU: 'Rêber', CKB: 'ڕابەرەکان' },
    footer_reviews: { TR: 'Değerlendirmeler', DE: 'Bewertungen', EN: 'Reviews', KU: 'Nirxandin', CKB: 'هەڵسەنگاندنەکان' },
    footer_about: { TR: 'Hakkımızda', DE: 'Über uns', EN: 'About Us', KU: 'Der Barê Me De', CKB: 'دەربارەی ئێمە' },
    footer_career: { TR: 'Kariyer', DE: 'Karriere', EN: 'Careers', KU: 'Kar', CKB: 'کار' },
    footer_press: { TR: 'Basın', DE: 'Presse', EN: 'Press', KU: 'Çapemenî', CKB: 'میدیا' },
    footer_contact: { TR: 'İletişim', DE: 'Kontakt', EN: 'Contact', KU: 'Têkilî', CKB: 'پەیوەندی' },
    footer_blog: { TR: 'Blog', DE: 'Blog', EN: 'Blog', KU: 'Blog', CKB: 'بلۆگ' },
    footer_faq: { TR: 'SSS', DE: 'FAQ', EN: 'FAQ', KU: 'Pirsên Gelemperî', CKB: 'پرسیارە باوەکان' },
    footer_terms_sale: { TR: 'Mesafeli Satış Sözleşmesi', DE: 'Fernabsatzvertrag', EN: 'Distance Sales Agreement', KU: 'Peymana Firotana ji Dûr', CKB: 'پەیمانی فرۆشتنی دوور' },
    footer_cancel_policy: { TR: 'İptal Politikası', DE: 'Stornierungsrichtlinie', EN: 'Cancellation Policy', KU: 'Siyaseta Betalkirinê', CKB: 'سیاسەتی هەڵوەشاندنەوە' },
    footer_privacy: { TR: 'Gizlilik', DE: 'Datenschutz', EN: 'Privacy', KU: 'Nihênî', CKB: 'تایبەتمەندی' },
    footer_impressum: { TR: 'Yasal Bilgiler', DE: 'Impressum', EN: 'Legal Notice', KU: 'Agahiyên Fermî', CKB: 'زانیاری یاسایی' },
    footer_service_terms: { TR: 'Hizmet Şartları', DE: 'Nutzungsbedingungen', EN: 'Terms of Service', KU: 'Mercên Karûbarê', CKB: 'مەرجەکانی خزمەتگوزاری' },
    footer_partner_login: { TR: 'Acente / Yönetici Girişi', DE: 'Partner-/Admin-Login', EN: 'Partner / Admin Login', KU: 'Ketina Partner / Rêvebir', CKB: 'چوونەژوورەوەی ئاژانس/بەڕێوەبەر' },
    footer_bottom_tag: { TR: '12.000 YILLIK TOPRAKLARDA', DE: 'AUF 12.000 JAHRE ALTEM BODEN', EN: 'ON 12,000-YEAR-OLD GROUND', KU: 'LI SER AXA 12.000 SALÎ', CKB: 'لەسەر خاکی ١٢،٠٠٠ ساڵە' },
    cookie_consent_text: { TR: 'Bu site, deneyiminizi iyileştirmek ve ziyaretçi istatistiklerini anlamak için çerezler kullanır.', DE: 'Diese Website verwendet Cookies, um Ihre Erfahrung zu verbessern und Besucherstatistiken zu verstehen.', EN: 'This site uses cookies to improve your experience and understand visitor statistics.', KU: 'Ev malper çerezan bikar tîne da ku ezmûna we baştir bike û îstatîstîkên mêvanan fêm bike.', CKB: 'ئەم ماڵپەڕە کووکیز بەکاردەهێنێت بۆ باشترکردنی ئەزموونت و تێگەیشتن لە ئامارەکانی سەردانکەران.' },
    cookie_consent_accept: { TR: 'Kabul Et', DE: 'Akzeptieren', EN: 'Accept', KU: 'Qebûl Bike', CKB: 'قبوڵکردن' },
    cookie_consent_reject: { TR: 'Reddet', DE: 'Ablehnen', EN: 'Reject', KU: 'Red Bike', CKB: 'ڕەتکردنەوە' },
    filter_Tümü: { TR: 'Tümü', DE: 'Alle', EN: 'All', KU: 'Hemû', CKB: 'هەموو' },
    filter_Arkeoloji: { TR: 'Arkeoloji', DE: 'Archäologie', EN: 'Archaeology', KU: 'Arkeolojî', CKB: 'ئارکیۆلۆژی' },
    filter_Doğa: { TR: 'Doğa', DE: 'Natur', EN: 'Nature', KU: 'Xwezayê', CKB: 'سروشت' },
    filter_Tarih: { TR: 'Tarih', DE: 'Geschichte', EN: 'History', KU: 'Dîrok', CKB: 'مێژوو' },
    filter_Kültür: { TR: 'Kültür', DE: 'Kultur', EN: 'Culture', KU: 'Çand', CKB: 'کەلتوور' },
    filter_Gastronomi: { TR: 'Gastronomi', DE: 'Gastronomie', EN: 'Gastronomy', KU: 'Xwarinên Herêmî', CKB: 'خواردنی ناوخۆیی' },
};
const t = (key, lang) => (T[key] && (T[key][lang] || T[key].TR)) || key;
const chip = (label, lang) => (T['filter_' + label] ? t('filter_' + label, lang) : label);
const LANG_URL_PREFIXES = { DE: 'de', EN: 'en', KU: 'ku', CKB: 'ckb' };
const PREFIX_TO_LANG = { de: 'DE', en: 'EN', ku: 'KU', ckb: 'CKB' };
function stripLangUrlPrefix(pathname) {
    const segments = pathname.split('/');
    const first = segments[1];
    if (first && PREFIX_TO_LANG[first]) {
        const rest = '/' + segments.slice(2).join('/');
        return rest.length > 1 ? rest.replace(/\/$/, '') : '/';
    }
    return pathname;
}
function langTargetUrl(next) {
    const basePath = stripLangUrlPrefix(window.location.pathname);
    const prefix = LANG_URL_PREFIXES[next];
    return !prefix ? basePath : (basePath === '/' ? '/' + prefix : '/' + prefix + basePath);
}
function initialLang() {
    const m = document.cookie.match(/(?:^|;\s*)vam_lang=([^;]+)/);
    const saved = m ? decodeURIComponent(m[1]) : null;
    const fromUrl = PREFIX_TO_LANG[window.location.pathname.split('/')[1]];
    if (fromUrl) {
        if (saved !== fromUrl)
            document.cookie = `vam_lang=${fromUrl};path=/;max-age=31536000;samesite=lax`;
        return fromUrl;
    }
    return ['TR', 'DE', 'EN', 'KU', 'CKB'].includes(saved) ? saved : 'TR';
}
function useScrolled(threshold = 60) {
    const [scrolled, setScrolled] = React.useState(false);
    React.useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > threshold);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [threshold]);
    return scrolled;
}
function Nav({ activeLang, setActiveLang, hasAnnouncement }) {
    const scrolled = useScrolled(60);
    const [active, setActive] = React.useState('Destinations');
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const chooseNavLang = (next) => {
        document.cookie = `vam_lang=${next};path=/;max-age=31536000`;
        window.location.href = langTargetUrl(next);
    };
    return (React.createElement("nav", { className: `vam-nav${scrolled ? ' scrolled' : ''}`, style: { top: hasAnnouncement ? 40 : 0 } },
        React.createElement("div", { className: "nav-inner" },
            React.createElement("a", { href: "/", className: "nav-logo", style: { display: 'flex', alignItems: 'center' } },
                React.createElement("img", { src: "data:image/png;base64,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YEdwAAAAAAAAO4IDAAAAAADYERwAAAAAAMCO4AAAAAAAAHYEBwAAAAAAsCM4AAAAAACAHcEBAAAAAADsCA4AAAAAAGBHcAAAAAAAADuCAwAAAAAA2BEcAAAAAADAjuAAAAAAAAB2BAcAAAAAALAjOAAAAAAAgB3BAQAAAAAA7AgOAAAAAABgR3AAAAAAAAA7ggMAAAAAANgRHAAAAAAAwI7gAAAAAAAAdgQHAAAAAACwIzgAAAAAAIAdwQEAAAAAAOwIDgAAAAAAYEdwAAAAAAAAO4IDAAAAAADYERwAAAAAAMCO4AAAAAAAAHYEBwAAAAAAsCM4AAAAAACAHcEBAAAAAADsCA4AAAAAAGBHcAAAAAAAADuCAwAAAAAA2BEcAAAAAADAjuAAAAAAAAB2BAcAAAAAALAjOAAAAAAAgB3BAQAAAAAA7AgOAAAAAABgR3AAAAAAAAA7ggMAAAAAANgRHAAAAAAAwI7gAAAAAAAAdgQHAAAAAACwIzgAAAAAAIAdwQEAAAAAAOwIDgAAAAAAYEdwAAAAAAAAO4IDAAAAAADYERwAAAAAAMCO4AAAAAAAAHYEBwAAAAAAsCM4AAAAAACAHcEBAAAAAADsCA4AAAAAAGBHcAAAAAAAADuCAwAAAAAA2BEcAAAAAADAjuAAAAAAAAB2BAcAAAAAALAjOAAAAAAAgB3BAQAAAAAA7AgOAAAAAABgR3AAAAAAAAA7ggMAAAAAANgRHAAAAAAAwI7gAAAAAAAAdgQHAAAAAACwIzgAAAAAAIAdwQEAAAAAAOwIDgAAAAAAYEdwAAAAAAAAO4IDAAAAAADYERwAAAAAAMCO4AAAAAAAAHYEBwAAAAAAsCM4AAAAAACAHcEBAAAAAADsCA4AAAAAAGBHcAAAAAAAADuCAwAAAAAA2BEcAAAAAADAjuAAAAAAAAB2BAcAAAAAALAjOAAAAAAAgB3BAQAAAAAA7AgOAAAAAABgR3AAAAAAAAA7ggMAAAAAANgRHAAAAAAAwI7gAAAAAAAAdgQHAAAAAACwIzgAAAAAAIAdwQEAAAAAAOwIDgAAAAAAYEdwAAAAAAAAO4IDAAAAAADYERwAAAAAAMCO4AAAAAAAAHYEBwAAAAAAsCM4AAAAAACAHcEBAAAAAADsCA4AAAAAAGBHcAAAAAAAADuCAwAAAAAA2BEcAAAAAADAjuAAAAAAAAB2BAcAAAAAALAjOAAAAAAAgB3BAQAAAAAA7AgOAAAAAABgR3AAAAAAAAA7ggMAAAAAANgRHAAAAAAAwI7gAAAAAAAAdgQHAAAAAACwIzgAAAAAAIAdwQEAAAAAAOwIDgAAAAAAYEdwAAAAAAAAO4IDAAAAAADYERwAAAAAAMCO4AAAAAAAAHYEBwAAAAAAsCM4AAAAAACAHcEBAAAAAADsCA4AAAAAAGBHcAAAAAAAADuCAwAAAAAA2BEcAAAAAADAjuAAAAAAAAB2BAcAAAAAALAjOAAAAAAAgB3BAQAAAAAA7AgOAAAAAABgR3AAAAAAAAA7ggMAAAAAANgRHAAAAAAAwI7gAAAAAAAAdgQHAAAAAACwIzgAAAAAAIAdwQEAAAAAAOwIDgAAAAAAYEdwAAAAAAAAO4IDAAAAAADYERwAAAAAAMCO4AAAAAAAAHYEBwAAAAAAsCM4AAAAAACAHcEBAAAAAADsCA4AAAAAAGBHcAAAAAAAADuCAwAAAAAA2BEcAAAAAADAjuAAAAAAAAB2BAcAAAAAALAjOAAAAAAAgB3BAQAAAAAA7AgOAAAAAABgR3AAAAAAAAA7ggMAAAAAANgJt69gIsvuHvkAAAAASUVORK5CYII=", alt: "VAM", style: { height: 62, display: 'block' } })),
            React.createElement("div", { className: "nav-links" }, NAV_LINKS.map(([l, href, active]) => (React.createElement("a", { key: l, href: href, className: `nav-link${active ? ' active' : ''}` }, t(l, activeLang))))),
            React.createElement("div", { className: "nav-right" },
                React.createElement("div", { className: "nav-lang-group" }, ['TR', 'DE', 'EN', 'KU', 'CKB'].map(l => React.createElement("button", { key: l, className: `nav-lang${l === activeLang ? ' active' : ''}`, onClick: () => chooseNavLang(l) }, l))),
                React.createElement("a", { className: "nav-cta", href: "/bundles" }, t('nav_cta', activeLang))),
            React.createElement("button", { className: `nav-toggle${mobileOpen ? ' open' : ''}`, onClick: () => setMobileOpen(o => !o), "aria-label": "Menu", "aria-expanded": mobileOpen },
                React.createElement("span", null),
                React.createElement("span", null),
                React.createElement("span", null)),
            React.createElement("div", { className: `nav-mobile-panel${mobileOpen ? ' open' : ''}`, onClick: () => setMobileOpen(false) },
                NAV_LINKS.map(([l, href, active]) => (React.createElement("a", { key: l, href: href, className: `nav-link${active ? ' active' : ''}` }, t(l, activeLang)))),
                React.createElement("div", { className: "nav-lang-row" }, ['TR', 'DE', 'EN', 'KU', 'CKB'].map(l => React.createElement("button", { key: l, className: `nav-lang${l === activeLang ? ' active' : ''}`, onClick: (e) => { e.stopPropagation(); chooseNavLang(l); } }, l))),
                React.createElement("a", { className: "nav-cta", href: "/bundles" }, t('nav_cta', activeLang))))));
}
function HeroBg({ src }) {
    const [layers, setLayers] = React.useState(() => [{ src, key: 0, shown: true }]);
    const keyRef = React.useRef(0);
    React.useEffect(() => {
        if (layers[layers.length - 1].src === src)
            return;
        let cancelled = false;
        let added = false;
        const img = new Image();
        const add = () => {
            if (cancelled || added)
                return;
            added = true;
            keyRef.current += 1;
            const key = keyRef.current;
            setLayers(ls => [...ls, { src, key, shown: false }]);
            setTimeout(() => {
                if (cancelled)
                    return;
                setLayers(ls => ls.map(l => l.key === key ? { ...l, shown: true } : l));
            }, 60);
        };
        img.onload = add;
        img.onerror = add;
        img.src = src;
        if (img.complete && img.naturalWidth)
            add();
        return () => { cancelled = true; };
    }, [src]);
    const handleEnd = (key) => {
        setLayers(ls => {
            const idx = ls.findIndex(l => l.key === key);
            if (idx === ls.length - 1 && ls[idx].shown && ls.length > 1)
                return ls.slice(idx);
            return ls;
        });
    };
    return (React.createElement("div", { className: "hero-bg" }, layers.map(l => (React.createElement("div", { key: l.key, className: `hero-bg-layer${l.shown ? ' shown' : ''}`, style: { backgroundImage: `url('${l.src}')` }, onTransitionEnd: () => handleEnd(l.key) })))));
}
function CookieBanner({ lang }) {
    const [consent, setConsent] = React.useState(() => {
        if (typeof document === 'undefined')
            return null;
        const m = document.cookie.match(/(?:^|;\s*)vam_consent=([^;]+)/);
        return m ? decodeURIComponent(m[1]) : null;
    });
    if (consent)
        return null;
    const respond = (choice) => {
        document.cookie = `vam_consent=${choice};path=/;max-age=31536000;SameSite=Lax`;
        setConsent(choice);
    };
    return (React.createElement("div", { style: { position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 10001, background: '#0d0c0a', borderTop: '1px solid rgba(232,188,68,0.25)', padding: '16px 20px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: "'Outfit', system-ui, sans-serif" } },
        React.createElement("p", { style: { margin: 0, color: '#f3ede1', fontSize: 13, lineHeight: 1.6, maxWidth: 560, flex: '1 1 320px' } },
            t('cookie_consent_text', lang),
            ' ',
            React.createElement("a", { href: "/gizlilik-politikasi", style: { color: '#e8bc44', textDecoration: 'underline' } }, t('footer_privacy', lang))),
        React.createElement("div", { style: { display: 'flex', gap: 10, flexShrink: 0 } },
            React.createElement("button", { type: "button", onClick: () => respond('rejected'), style: { padding: '9px 18px', background: 'transparent', border: '1px solid rgba(243,237,225,0.3)', color: 'rgba(243,237,225,0.85)', borderRadius: 4, fontSize: 13, fontWeight: 600, cursor: 'pointer' } }, t('cookie_consent_reject', lang)),
            React.createElement("button", { type: "button", onClick: () => respond('accepted'), style: { padding: '9px 18px', background: '#c4522a', border: 'none', color: '#fff', borderRadius: 4, fontSize: 13, fontWeight: 600, cursor: 'pointer' } }, t('cookie_consent_accept', lang)))));
}
function App() {
    const [activeDest, setActiveDest] = React.useState('Tümü');
    const [activeFilter, setActiveFilter] = React.useState('Tümü');
    const [activeLang, setActiveLang] = React.useState(initialLang);
    React.useEffect(() => { document.documentElement.lang = activeLang === 'DE' ? 'de' : activeLang === 'EN' ? 'en' : activeLang === 'KU' ? 'ku' : activeLang === 'CKB' ? 'ckb' : 'tr'; document.documentElement.dir = activeLang === 'CKB' ? 'rtl' : 'ltr'; }, [activeLang]);
    const [activeCurrency, setActiveCurrency] = React.useState(() => {
        if (typeof document === 'undefined')
            return 'TRY';
        const m = document.cookie.match(/(?:^|;\s*)vam_currency=([^;]+)/);
        const v = m ? decodeURIComponent(m[1]) : null;
        if (v === 'TRY' || v === 'EUR' || v === 'USD')
            return v;
        if (activeLang === 'DE' || activeLang === 'KU' || activeLang === 'CKB')
            return 'EUR';
        if (activeLang === 'EN')
            return 'USD';
        return 'TRY';
    });
    function formatBundlePrice(amountTry) {
        if (activeCurrency === 'EUR') {
            const eur = Math.round(amountTry / 55 / 5) * 5;
            return { symbol: '€', amount: eur };
        }
        if (activeCurrency === 'USD') {
            const usd = Math.round(amountTry / 48 / 5) * 5;
            return { symbol: '$', amount: usd };
        }
        return { symbol: '₺', amount: amountTry };
    }
    const [openField, setOpenField] = React.useState(null);
    const [srchDest, setSrchDest] = React.useState('Tümü');
    const [srchGuests, setSrchGuests] = React.useState(2);
    const [srchExp, setSrchExp] = React.useState('Tümü');
    const [srchDate, setSrchDate] = React.useState('');
    const quickMonths = React.useMemo(() => {
        const now = new Date();
        return [1, 2, 3, 4].map(n => {
            const date = new Date(now.getFullYear(), now.getMonth() + n, 1);
            return { date, value: date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') };
        });
    }, []);
    const handleSearch = () => {
        if (srchExp === 'Match Weekends') {
            window.location.href = '/match-weekends';
            return;
        }
        const params = new URLSearchParams();
        if (srchDest && srchDest !== 'Tümü')
            params.set('dest', srchDest);
        if (srchExp && srchExp !== 'Tümü')
            params.set('exp', srchExp);
        if (srchGuests && srchGuests !== 2)
            params.set('guests', srchGuests);
        if (srchDate)
            params.set('date', srchDate);
        const qs = params.toString();
        window.location.href = '/paketler' + (qs ? '?' + qs : '');
    };
    const closeDropdown = () => setOpenField(null);
    const chooseLang = (l) => {
        document.cookie = `vam_lang=${l};path=/;max-age=31536000`;
        window.location.href = langTargetUrl(l);
    };
    const [heroImg, setHeroImg] = React.useState(PHOTOS.diyarbakir);
    const [pickedDest, setPickedDest] = React.useState(null);
    const pickDestination = (d) => {
        setHeroImg(d.img);
        setPickedDest(d.name);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const [livePackages, setLivePackages] = React.useState([]);
    React.useEffect(() => {
        fetch('/api/packages/public')
            .then(r => r.json())
            .then(d => setLivePackages(d.packages || []))
            .catch(() => { });
    }, []);
    const [liveBundles, setLiveBundles] = React.useState(null);
    React.useEffect(() => {
        fetch('/api/bundles/public')
            .then(r => r.json())
            .then(d => setLiveBundles(d.bundles || []))
            .catch(() => setLiveBundles([]));
    }, []);
    const destNames = React.useMemo(() => {
        const set = new Set();
        livePackages.forEach(p => { if (p.destination)
            set.add(p.destination.trim()); });
        if (livePackages.length === 0) {
            (liveBundles || []).forEach(b => (b.destinations || []).forEach(d => set.add(d)));
        }
        return ['Tümü', ...Array.from(set).sort()];
    }, [livePackages, liveBundles]);
    const expTypes = React.useMemo(() => {
        const available = new Set(livePackages.length > 0
            ? livePackages.map(p => p.category)
            : (liveBundles || []).flatMap(b => b.experience_types || []));
        return ['Tümü', ...['Arkeoloji', 'Tarih', 'Doğa', 'Kültür', 'Gastronomi'].filter(e => available.has(e)), 'Match Weekends'];
    }, [livePackages, liveBundles]);
    const filteredPackages = React.useMemo(() => (activeFilter === 'Tümü'
        ? livePackages
        : livePackages.filter(p => p.category === activeFilter)), [livePackages, activeFilter]);
    const [liveStats, setLiveStats] = React.useState(null);
    React.useEffect(() => {
        fetch('/api/site-stats')
            .then(r => r.json())
            .then(d => setLiveStats(d.stats && d.stats.length ? d.stats : DEFAULT_STATS))
            .catch(() => setLiveStats(DEFAULT_STATS));
    }, []);
    const [liveSections, setLiveSections] = React.useState(null);
    React.useEffect(() => {
        fetch('/api/page-sections?page=platform')
            .then(r => r.json())
            .then(d => setLiveSections(d.sections && d.sections.length ? d.sections : DEFAULT_SECTIONS))
            .catch(() => setLiveSections(DEFAULT_SECTIONS));
    }, []);
    const [liveAnnouncement, setLiveAnnouncement] = React.useState(null);
    React.useEffect(() => {
        fetch('/api/announcement')
            .then(r => r.json())
            .then(d => setLiveAnnouncement(d.announcement || null))
            .catch(() => setLiveAnnouncement(null));
    }, []);
    React.useEffect(() => {
        DEST_STRIP.forEach(d => { const im = new Image(); im.src = d.img; });
    }, []);
    return (React.createElement("div", null,
        React.createElement(Nav, { activeLang: activeLang, setActiveLang: setActiveLang, hasAnnouncement: !!(liveAnnouncement && liveAnnouncement.active && (liveAnnouncement.body_tr || liveAnnouncement.body_de || liveAnnouncement.body_en || liveAnnouncement.body_ku || liveAnnouncement.body_ckb)) }),
        liveAnnouncement && liveAnnouncement.active && (liveAnnouncement.body_tr || liveAnnouncement.body_de || liveAnnouncement.body_en || liveAnnouncement.body_ku || liveAnnouncement.body_ckb) && (React.createElement("div", { className: "vam-announce-banner", style: { position: 'fixed', top: 0, left: 0, right: 0, height: '40px', zIndex: 601, background: '#1a1410', color: '#e8bc44', padding: '0 20px', textAlign: 'center', fontSize: '12px', letterSpacing: '0.01em', display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', whiteSpace: 'nowrap', borderBottom: '1px solid rgba(232,188,68,0.15)' } },
            React.createElement("span", { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, activeLang === 'DE' ? (liveAnnouncement.body_de || liveAnnouncement.body_tr) : activeLang === 'EN' ? (liveAnnouncement.body_en || liveAnnouncement.body_tr) : activeLang === 'KU' ? (liveAnnouncement.body_ku || liveAnnouncement.body_tr) : activeLang === 'CKB' ? (liveAnnouncement.body_ckb || liveAnnouncement.body_tr) : (liveAnnouncement.body_tr || liveAnnouncement.body_de)),
            liveAnnouncement.link_url && (React.createElement("a", { href: liveAnnouncement.link_url, style: { color: '#e8bc44', textDecoration: 'underline', fontWeight: 600, whiteSpace: 'nowrap', flexShrink: 0 } },
                (activeLang === 'DE' ? liveAnnouncement.link_label_de : activeLang === 'EN' ? liveAnnouncement.link_label_en : activeLang === 'KU' ? liveAnnouncement.link_label_ku : activeLang === 'CKB' ? liveAnnouncement.link_label_ckb : liveAnnouncement.link_label_tr) || (activeLang === 'DE' ? 'Mehr' : activeLang === 'EN' ? 'Details' : activeLang === 'KU' ? 'Hûrgilî' : activeLang === 'CKB' ? 'وردەکارییەکان' : 'Detaylar'),
                " ",
                activeLang === 'CKB' ? '←' : '→')))),
        React.createElement("section", { className: "hero" },
            React.createElement(HeroBg, { src: heroImg }),
            React.createElement("div", { className: "hero-content" },
                React.createElement("div", { className: "hero-kicker" }, "Visit Anatolia and Mesopotamia"),
                React.createElement("h1", { style: { fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,5vw,80px)', fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.02em', color: '#fff', maxWidth: '820px', marginBottom: '16px' } }, activeLang === 'DE'
                    ? React.createElement(React.Fragment, null,
                        "12.000 Jahre",
                        React.createElement("br", null),
                        "Altes Land",
                        React.createElement("br", null),
                        React.createElement("em", null, "Neue \u00C4ra"),
                        " des Reisens")
                    : activeLang === 'EN'
                        ? React.createElement(React.Fragment, null,
                            "12,000 Years",
                            React.createElement("br", null),
                            "of Ancient Land",
                            React.createElement("br", null),
                            React.createElement("em", null, "A New Era"),
                            " of Travel")
                        : activeLang === 'KU'
                            ? React.createElement(React.Fragment, null,
                                "12.000 Sal\u00EE",
                                React.createElement("br", null),
                                "Li Ser Axa Kevnar",
                                React.createElement("br", null),
                                React.createElement("em", null, "Serdemek N\u00FB"),
                                " ya R\u00EAw\u00EEtiy\u00EA")
                            : activeLang === 'CKB'
                                ? React.createElement(React.Fragment, null,
                                    "\u0661\u0662\u060C\u0660\u0660\u0660 \u0633\u0627\u06B5",
                                    React.createElement("br", null),
                                    "\u0644\u06D5\u0633\u06D5\u0631 \u062E\u0627\u06A9\u06CE\u06A9\u06CC \u06A9\u06C6\u0646",
                                    React.createElement("br", null),
                                    React.createElement("em", null, "\u0633\u06D5\u0631\u062F\u06D5\u0645\u06CE\u06A9\u06CC \u0646\u0648\u06CE"),
                                    "\u06CC \u06AF\u06D5\u0634\u062A\u06CC\u0627\u0631\u06CC")
                                : React.createElement(React.Fragment, null,
                                    "12.000 Y\u0131ll\u0131k",
                                    React.createElement("br", null),
                                    "Topraklarda",
                                    React.createElement("br", null),
                                    React.createElement("em", null, "Yeni \u00C7a\u011F\u0131n"),
                                    " Turizmi")),
                React.createElement("p", { className: "hero-sub", style: { marginBottom: '26px' } }, t('hero_sub', activeLang)),
                openField && React.createElement("div", { onClick: closeDropdown, style: { position: 'fixed', inset: 0, zIndex: 150 } }),
                React.createElement("div", { className: "search-bar" },
                    React.createElement("div", { className: `search-field${openField === 'dest' ? ' open' : ''}`, onClick: e => { e.stopPropagation(); setOpenField(openField === 'dest' ? null : 'dest'); } },
                        React.createElement("div", { className: "search-field-label" }, t('sf_destination', activeLang)),
                        React.createElement("div", { className: "search-field-val" }, chip(srchDest, activeLang)),
                        openField === 'dest' && (React.createElement("div", { className: "sf-dropdown", onClick: e => e.stopPropagation() }, destNames.map(n => (React.createElement("div", { key: n, className: `sf-option${srchDest === n ? ' selected' : ''}`, onClick: () => { setSrchDest(n); closeDropdown(); } }, chip(n, activeLang))))))),
                    React.createElement("div", { className: `search-field${openField === 'date' ? ' open' : ''}`, onClick: e => { e.stopPropagation(); setOpenField(openField === 'date' ? null : 'date'); } },
                        React.createElement("div", { className: "search-field-label" }, t('sf_date', activeLang)),
                        React.createElement("div", { className: "search-field-val" }, srchDate || t('sf_date_choose', activeLang)),
                        openField === 'date' && (React.createElement("div", { className: "sf-dropdown", onClick: e => e.stopPropagation(), style: { padding: '12px 16px', minWidth: '200px' } },
                            React.createElement("div", { style: { fontSize: '11px', color: 'rgba(246,240,228,0.5)', marginBottom: '8px', fontFamily: 'var(--font-label)', letterSpacing: '0.1em' } }, t('sf_date_est', activeLang)),
                            React.createElement("input", { type: "month", value: srchDate, onChange: e => { setSrchDate(e.target.value); closeDropdown(); }, min: new Date().toISOString().slice(0, 7), style: { background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px', padding: '8px 10px', color: 'rgba(246,240,228,0.9)', fontSize: '13px', width: '100%', colorScheme: 'dark' } }),
                            React.createElement("div", { style: { marginTop: '10px', display: 'flex', gap: '8px', flexWrap: 'wrap' } }, quickMonths.map(({ date, value: m }) => (React.createElement("button", { key: m, onClick: () => { setSrchDate(m); closeDropdown(); }, style: { padding: '5px 10px', borderRadius: '14px', fontSize: '11.5px', background: srchDate === m ? 'var(--color-primary)' : 'rgba(255,255,255,0.08)', color: 'rgba(246,240,228,0.85)', border: 'none', cursor: 'pointer' } }, date.toLocaleDateString(activeLang === 'DE' ? 'de-DE' : activeLang === 'EN' ? 'en-US' : activeLang === 'KU' ? 'ku' : activeLang === 'CKB' ? 'ckb' : 'tr-TR', { month: 'long' })))))))),
                    React.createElement("div", { className: `search-field${openField === 'guests' ? ' open' : ''}`, onClick: e => { e.stopPropagation(); setOpenField(openField === 'guests' ? null : 'guests'); } },
                        React.createElement("div", { className: "search-field-label" }, t('sf_guests', activeLang)),
                        React.createElement("div", { className: "search-field-val" },
                            srchGuests,
                            " ",
                            t('sf_guests_unit', activeLang)),
                        openField === 'guests' && (React.createElement("div", { className: "sf-dropdown", onClick: e => e.stopPropagation() },
                            React.createElement("div", { className: "sf-counter" },
                                React.createElement("div", { className: "sf-counter-label" }, t('sf_guests_unit', activeLang)),
                                React.createElement("div", { className: "sf-counter-ctrl" },
                                    React.createElement("button", { className: "sf-counter-btn", disabled: srchGuests <= 1, onClick: () => setSrchGuests(g => Math.max(1, g - 1)) }, "\u2212"),
                                    React.createElement("span", { className: "sf-counter-val" }, srchGuests),
                                    React.createElement("button", { className: "sf-counter-btn", disabled: srchGuests >= 20, onClick: () => setSrchGuests(g => Math.min(20, g + 1)) }, "+"))),
                            React.createElement("div", { className: "sf-divider" }),
                            React.createElement("div", { style: { padding: '8px 16px' } },
                                React.createElement("div", { style: { fontSize: '11px', color: 'rgba(246,240,228,0.4)', lineHeight: 1.5 } }, t('sf_capacity_note', activeLang)))))),
                    React.createElement("div", { className: `search-field${openField === 'exp' ? ' open' : ''}`, style: { borderRight: 'none' }, onClick: e => { e.stopPropagation(); setOpenField(openField === 'exp' ? null : 'exp'); } },
                        React.createElement("div", { className: "search-field-label" }, t('sf_experience', activeLang)),
                        React.createElement("div", { className: "search-field-val" }, chip(srchExp, activeLang)),
                        openField === 'exp' && (React.createElement("div", { className: "sf-dropdown right", onClick: e => e.stopPropagation() }, expTypes.map(et => (React.createElement("div", { key: et, className: `sf-option${srchExp === et ? ' selected' : ''}`, onClick: () => { setSrchExp(et); closeDropdown(); } }, chip(et, activeLang))))))),
                    React.createElement("button", { className: "search-btn", onClick: handleSearch }, t('sf_search_btn', activeLang))),
                React.createElement("div", { className: "hero-chips" },
                    DESTS.map(d => (React.createElement("button", { key: d, className: `dest-chip${activeDest === d ? ' active' : ''}`, onClick: () => {
                            setActiveDest(d);
                            if (DEST_CHIP_IMG[d]) {
                                setHeroImg(DEST_CHIP_IMG[d]);
                                setPickedDest(d);
                            }
                        } }, chip(d, activeLang)))),
                    React.createElement("button", { className: "dest-chip dest-chip-mw", onClick: () => { window.location.href = '/match-weekends'; } }, "\u26BD Match Weekends"))),
            React.createElement("div", { className: "scroll-cue" },
                React.createElement("span", null, t('scroll_cue', activeLang)))),
        (() => {
            const SECTION_RENDERERS = {
                stats: () => (React.createElement(React.Fragment, null,
                    React.createElement("div", { className: "stats-band" }, (liveStats || DEFAULT_STATS).map((s, i) => (React.createElement("div", { key: i, className: "stat" },
                        React.createElement("div", { className: "stat-num" }, s.num),
                        React.createElement("div", { className: "stat-label" }, activeLang === 'DE' ? s.label_de : activeLang === 'EN' ? (s.label_en || s.label_tr) : activeLang === 'KU' ? (s.label_ku || s.label_tr) : activeLang === 'CKB' ? (s.label_ckb || s.label_tr) : s.label_tr))))))),
                dest_strip: () => (React.createElement(React.Fragment, null,
                    React.createElement("div", { className: "dest-strip" }, DEST_STRIP.map((d, i) => (React.createElement("div", { key: i, className: `dest-strip-item${pickedDest === d.name ? ' selected' : ''}`, onClick: () => pickDestination(d), role: "button", tabIndex: 0, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            pickDestination(d);
                        } } },
                        React.createElement("img", { src: d.img, alt: d.name, loading: "lazy", decoding: "async" }),
                        React.createElement("div", { className: "dest-overlay" }),
                        React.createElement("div", { className: "dest-era" }, activeLang === 'DE' ? d.eraDE : activeLang === 'EN' ? d.eraEN : activeLang === 'KU' ? d.eraKU : activeLang === 'CKB' ? d.eraCKB : d.era),
                        React.createElement("div", { className: "dest-name" }, d.name),
                        React.createElement("div", { className: "dest-pick" }, pickedDest === d.name ? t('dest_pick_selected', activeLang) : t('dest_pick_choose', activeLang)))))),
                    React.createElement("div", { className: "dest-strip-hint" }, pickedDest
                        ? React.createElement("span", null,
                            React.createElement("b", null, pickedDest),
                            " \u00A0",
                            t('dest_hint_picked', activeLang))
                        : React.createElement("span", null, t('dest_hint_default', activeLang))))),
                experiences: () => (React.createElement(React.Fragment, null,
                    React.createElement("section", { className: "section section-stone" },
                        React.createElement("div", { className: "section-header" },
                            React.createElement("div", null,
                                React.createElement("div", { className: "eyebrow eyebrow-light" }, t('eyebrow_experiences', activeLang)),
                                React.createElement("h2", { className: "section-title" },
                                    t('exp_title_line1', activeLang),
                                    React.createElement("br", null),
                                    t('exp_title_line2', activeLang))),
                            React.createElement(Button, { variant: "outline", size: "md", href: "/experiences" }, t('exp_all_btn', activeLang))),
                        React.createElement("div", { className: "filter-chips" }, FILTERS.map(f => (React.createElement("button", { key: f, className: `filter-chip${activeFilter === f ? ' active' : ''}`, onClick: () => setActiveFilter(f) }, chip(f, activeLang))))),
                        React.createElement("div", { className: "exp-grid" },
                            filteredPackages.length === 0 && (React.createElement("div", { style: { gridColumn: '1/-1', textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: '13px' } }, livePackages.length === 0 ? t('exp_none_yet', activeLang) : t('exp_none_in_filter', activeLang))),
                            filteredPackages.map(pkg => {
                                const pkgPriceConv = formatBundlePrice(Number(pkg.price_try));
                                return (React.createElement("a", { key: pkg.id, href: `/rezervasyon/${pkg.id}`, style: { textDecoration: 'none', color: 'inherit', display: 'block', background: '#fff', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', transition: 'box-shadow 200ms ease, transform 200ms ease' }, onMouseEnter: (e) => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.transform = 'translateY(-2px)'; }, onMouseLeave: (e) => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'none'; } },
                                    React.createElement("div", { style: { width: '100%', height: '170px', background: 'var(--sand-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' } }, pkg.image_url
                                        ? React.createElement("img", { src: pkg.image_url, alt: pkg.title, loading: "lazy", decoding: "async", width: "380", height: "170", style: { width: '100%', height: '100%', objectFit: 'cover' } })
                                        : React.createElement("span", { style: { fontFamily: 'var(--font-label)', fontSize: '11px', letterSpacing: '0.12em', color: 'var(--sand-400)', textTransform: 'uppercase' } }, pkg.destination)),
                                    React.createElement("div", { style: { padding: '16px' } },
                                        React.createElement("div", { style: { fontSize: '14px', fontWeight: 600, marginBottom: '4px' } }, pkg.title),
                                        React.createElement("div", { style: { fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '10px' } },
                                            pkg.destination,
                                            " \u00B7 ",
                                            pkg.nights,
                                            " ",
                                            t(Number(pkg.nights) === 1 ? 'exp_night_one' : 'exp_night', activeLang)),
                                        React.createElement("div", { style: { fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, color: 'var(--color-primary)' } },
                                            pkgPriceConv.symbol,
                                            pkgPriceConv.amount.toLocaleString('tr-TR')))));
                            }),
                            filteredPackages.length > 0 && filteredPackages.length < 4 && (React.createElement("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '170px', border: '1px dashed var(--sand-300)', borderRadius: 'var(--radius-md)', color: 'var(--text-muted)', fontSize: '13px', padding: '16px', textAlign: 'center' } },
                                t('exp_more_soon', activeLang),
                                React.createElement("br", null),
                                t('exp_more_soon2', activeLang))))))),
                bundles: () => (React.createElement(React.Fragment, null,
                    React.createElement("section", { className: "section section-dark" },
                        React.createElement("div", { className: "section-header" },
                            React.createElement("div", null,
                                React.createElement("div", { className: "eyebrow eyebrow-dark" }, t('eyebrow_bundles', activeLang)),
                                React.createElement("h2", { className: "section-title", style: { color: 'rgba(246,240,228,0.92)' } },
                                    t('bundle_title_line1', activeLang),
                                    React.createElement("br", null),
                                    t('bundle_title_line2', activeLang)),
                                React.createElement("p", { style: { fontSize: '13px', color: 'rgba(140,130,117,0.7)', lineHeight: 1.7, marginTop: '10px', maxWidth: '400px' } }, t('bundle_desc', activeLang))),
                            React.createElement(Button, { variant: "outline", href: "/bundles", style: { borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(246,240,228,0.7)' } }, t('bundle_all_btn', activeLang))),
                        React.createElement("div", { className: "bundle-grid" },
                            liveBundles === null && (React.createElement("div", { style: { gridColumn: '1/-1', textAlign: 'center', padding: '30px 0', color: 'rgba(246,240,228,0.5)', fontSize: '13px' } }, t('bundle_loading', activeLang))),
                            liveBundles && liveBundles.length === 0 && (React.createElement("div", { style: { gridColumn: '1/-1', textAlign: 'center', padding: '30px 0', color: 'rgba(246,240,228,0.5)', fontSize: '13px' } }, t('bundle_none', activeLang))),
                            (liveBundles || []).slice(0, 3).map((b, i) => {
                                const tr = activeLang !== 'TR' ? (b.translations && b.translations[activeLang]) : null;
                                const bTitle = (tr && tr.title) || b.title;
                                const bDesc = (tr && tr.description) || b.description;
                                const trIncludes = (tr && tr.includes) || [];
                                const bIncludes = (b.includes || []).map((item, n) => (trIncludes[n] && trIncludes[n].trim()) ? trIncludes[n] : item);
                                const bBadge = (tr && tr.badge) || b.badge || undefined;
                                const priceConv = formatBundlePrice(Number(b.price));
                                const origConv = b.original_price ? formatBundlePrice(Number(b.original_price)) : null;
                                return (React.createElement(BundleCard, { key: b.id, lang: activeLang, title: bTitle, image: b.image_url, imageAlt: bTitle, description: bDesc, nights: b.nights, destinations: b.destinations || [], price: priceConv.amount, currency: priceConv.symbol, originalPrice: origConv ? origConv.amount : undefined, includes: bIncludes, badge: bBadge, gradientIndex: i, onClick: () => { window.location.href = '/bundles/' + b.slug; } }));
                            }))))),
                why_vam: () => (React.createElement(React.Fragment, null,
                    React.createElement("section", { className: "section section-sand" },
                        React.createElement("div", { className: "why-layout" },
                            React.createElement("div", null,
                                React.createElement("div", { className: "eyebrow eyebrow-light" }, t('eyebrow_why', activeLang)),
                                React.createElement("h2", { className: "section-title", style: { marginBottom: '18px' } },
                                    t('why_title_line1', activeLang),
                                    React.createElement("br", null),
                                    t('why_title_line2', activeLang)),
                                React.createElement("p", { style: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '32px' } }, t('why_desc', activeLang)),
                                React.createElement(Button, { variant: "primary", size: "lg", href: "/about" }, t('why_btn', activeLang))),
                            React.createElement("div", { className: "why-grid" }, (PILLARS_TXT[activeLang] || PILLARS_TXT.TR).map(p => (React.createElement("div", { key: p.num, className: "pillar-card" },
                                React.createElement("div", { className: "pillar-num" }, p.num),
                                React.createElement("div", { className: "pillar-title" }, p.title),
                                React.createElement("div", { className: "pillar-body" }, p.body))))))))),
                cta: () => (React.createElement(React.Fragment, null,
                    React.createElement("section", { className: "cta-section" },
                        React.createElement("div", { className: "cta-bg" }),
                        React.createElement("div", { className: "cta-content" },
                            React.createElement("div", { className: "ancient-divider dark", style: { maxWidth: '480px', margin: '0 auto 24px' } },
                                React.createElement("div", { className: "ancient-divider-text" }, t('cta_eyebrow', activeLang))),
                            React.createElement("h2", { style: { fontFamily: 'var(--font-display)', fontSize: 'clamp(30px,4.5vw,58px)', fontWeight: 700, color: '#fff', lineHeight: 1.05, marginBottom: '18px' } },
                                t('cta_title_line1', activeLang),
                                React.createElement("br", null),
                                t('cta_title_line2', activeLang)),
                            React.createElement("p", { style: { fontSize: '15px', color: 'rgba(246,240,228,0.55)', lineHeight: 1.7, maxWidth: '400px', margin: '0 auto 40px' } }, t('cta_desc', activeLang)),
                            React.createElement("div", { style: { display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' } },
                                React.createElement(Button, { variant: "gold", size: "lg", href: "/bundles" }, t('cta_btn1', activeLang)),
                                React.createElement(Button, { variant: "inverse", size: "lg", href: "mailto:info@visitvam.com" }, t('cta_btn2', activeLang))))))),
                lang_strip: () => (React.createElement(React.Fragment, null,
                    React.createElement("div", { className: "lang-strip" },
                        React.createElement("div", null,
                            React.createElement("div", { style: { fontFamily: 'var(--font-label)', fontSize: '8.5px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(140,130,117,0.35)', marginBottom: '7px' } }, t('lang_strip_label', activeLang)),
                            React.createElement("div", { style: { fontFamily: 'var(--font-display)', fontSize: 'clamp(18px,2.2vw,26px)', fontWeight: 600, color: 'rgba(246,240,228,0.85)' } }, t('lang_strip_title', activeLang))),
                        React.createElement("div", { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } }, LANGS.map(l => (React.createElement("button", { key: l, className: `lang-flag${activeLang === l ? ' active' : ''}`, onClick: () => chooseLang(l) }, l))))))),
            };
            return (liveSections || DEFAULT_SECTIONS).filter(sec => sec.enabled).map(sec => {
                const Renderer = SECTION_RENDERERS[sec.section_key];
                return Renderer ? React.createElement(React.Fragment, { key: sec.section_key }, Renderer()) : null;
            });
        })(),
        React.createElement("footer", { className: "footer" },
            React.createElement("div", { className: "footer-grid" },
                React.createElement("div", null,
                    React.createElement("div", { style: { fontFamily: 'var(--font-label)', fontSize: '18px', fontWeight: 700, letterSpacing: '0.12em', color: 'rgba(246,240,228,0.8)', marginBottom: '12px' } }, "VAM"),
                    React.createElement("p", { style: { fontSize: '12px', color: 'rgba(140,130,117,0.5)', lineHeight: 1.8, maxWidth: '220px', marginBottom: '18px' } },
                        "Visit Anatolia and Mesopotamia.",
                        React.createElement("br", null),
                        t('footer_tagline', activeLang)),
                    React.createElement("div", { style: { display: 'flex', gap: '5px', flexWrap: 'wrap' } }, LANGS.map(l => (React.createElement("span", { key: l, style: { padding: '2px 7px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '2px', fontSize: '9px', fontFamily: 'var(--font-label)', letterSpacing: '0.1em', color: 'rgba(140,130,117,0.35)' } }, l))))),
                [
                    { titleKey: 'footer_col_platform', links: [['nav_destinations', '/destinations'], ['nav_bundles', '/paketler'], ['nav_experiences', '/experiences'], ['nav_matchweekends', '/match-weekends']] },
                    { titleKey: 'footer_col_company', links: [['nav_about', '/about'], ['footer_contact', 'mailto:info@visitvam.com']] },
                    { titleKey: 'footer_col_support', links: [['footer_terms_sale', '/mesafeli-satis-sozlesmesi'], ['footer_cancel_policy', '/iptal-iade-politikasi'], ['footer_privacy', '/gizlilik-politikasi'], ['footer_impressum', '/impressum'], ['footer_service_terms', '/teslimat-hizmet-sartlari'], ['footer_partner_login', '/giris']] },
                ].map(col => (React.createElement("div", { key: col.titleKey },
                    React.createElement("div", { className: "footer-col-title" }, t(col.titleKey, activeLang)),
                    col.links.map(([labelKey, href]) => React.createElement("a", { key: labelKey, className: "footer-link", href: href }, t(labelKey, activeLang))))))),
            React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', paddingTop: '24px', fontSize: '11px', color: 'rgba(140,130,117,0.3)' } },
                React.createElement("span", null, "\u00A9 2026 VAM \u00B7 Visit Anatolia and Mesopotamia"),
                React.createElement("span", { style: { fontFamily: 'var(--font-label)', letterSpacing: '0.12em', fontSize: '8.5px' } }, t('footer_bottom_tag', activeLang)))),
        React.createElement(CookieBanner, { lang: activeLang })));
}
const __rootEl = document.getElementById('root');
if (!__rootEl.__vamReactRoot)
    __rootEl.__vamReactRoot = ReactDOM.createRoot(__rootEl);
__rootEl.__vamReactRoot.render(React.createElement(App, null));
})();
