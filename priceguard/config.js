// PriceGuard runtime configuration (editable without rebuilding the bundle)
window.PRICEGUARD_CONFIG = {
  checkoutBaseUrl: 'https://pancake.waffo.ai/store/lightkit-tools-4la6al85',
  brandUrl: 'lightkittools.site/priceguard',
  freeSkuLimit: 50,
  supportEmail: 'support@lightkittools.site',
  tiers: {
    single: {
      id: 'single',
      name: 'Single Store',
      price: '$49',
      billing: 'One-time payment',
      checkoutUrl:
        'https://pancake.waffo.ai/store/lightkit-tools-4la6al85/product/PROD_3BCxRhLABmQqSFQqUeQIHz?type=onetime&currency=USD',
      tagline: 'For independent WooCommerce merchants auditing vendor catalogs.',
      features: [
        'Unlimited SKUs per audit (removes 50-SKU free cap)',
        'Multi-sheet XLSX & international CSV parsing',
        'Safe Price-Only WooCommerce CSV export (Stock stripped)',
        'Standard HTML management approval report',
      ],
    },
    pro: {
      id: 'pro',
      name: 'Pro',
      price: '$99',
      billing: 'One-time payment',
      recommended: true,
      checkoutUrl:
        'https://pancake.waffo.ai/store/lightkit-tools-4la6al85/product/PROD_0uyNyHUHbJtcfEmkQdmwGz?type=onetime&currency=USD',
      tagline: 'For high-volume catalogs and ops managers handling frequent vendor hikes.',
      features: [
        'Everything in Single Store',
        'Unlimited stores & custom audit rule presets',
        'Optional WooCommerce Cost-of-Goods column export',
        'Priority offline license updates & batch approval tools',
      ],
    },
    agency: {
      id: 'agency',
      name: 'Agency',
      price: '$199',
      billing: 'One-time payment',
      checkoutUrl:
        'https://pancake.waffo.ai/store/lightkit-tools-4la6al85/product/PROD_0q91dTVhIRyNmoPx7zOCVr?type=onetime&currency=USD',
      tagline: 'For WooCommerce agencies delivering client-ready margin audit sign-offs.',
      features: [
        'Everything in Pro across unlimited client stores',
        'White-label HTML approval reports (removes PriceGuard footer)',
        'Custom agency header, preparer note & client branding',
        'Commercial client-delivery license included',
      ],
    },
  },
};
