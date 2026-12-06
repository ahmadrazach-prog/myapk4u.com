import { Link as RouterLink, type LinkProps } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.tsx';
import { localizePath } from '../utils/lang.ts';

/** Drop-in replacement for react-router's Link that keeps the visitor in their language. */
export function Link({ to, ...rest }: LinkProps) {
  const { lang } = useAppContext();
  const target = typeof to === 'string' ? localizePath(to, lang) : to;
  return <RouterLink to={target} {...rest} />;
}
