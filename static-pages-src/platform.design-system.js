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
