import { createContext, useCallback, useContext, useRef, useState } from 'react';
import ConfirmDialog from '../components/shared/ConfirmDialog.jsx';

const ConfirmContext = createContext(null);

/**
 * App-styled replacement for `window.confirm`.
 *
 *   const confirm = useConfirm();
 *   if (!(await confirm({ title: 'Delete this project?', danger: true }))) return;
 */
export function ConfirmProvider({ children }) {
  const [options, setOptions] = useState(null);
  const resolver = useRef(null);

  const confirm = useCallback(
    (opts) =>
      new Promise((resolve) => {
        resolver.current = resolve;
        setOptions(opts);
      }),
    [],
  );

  const settle = (answer) => {
    resolver.current?.(answer);
    resolver.current = null;
    setOptions(null);
  };

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <ConfirmDialog
        open={!!options}
        {...options}
        onConfirm={() => settle(true)}
        onCancel={() => settle(false)}
      />
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  return useContext(ConfirmContext);
}
