type FontOptions = { variable?: string };

function mockFont(family: string) {
  const slug = family.replace(/\s+/g, '-');
  return (options: FontOptions = {}) => ({
    className: `font-${slug}`,
    variable: options.variable ? `font-variable-${slug}` : '',
    style: { fontFamily: family },
  });
}

export const Roboto = mockFont('Roboto');
export const Playfair_Display = mockFont('Playfair Display');
