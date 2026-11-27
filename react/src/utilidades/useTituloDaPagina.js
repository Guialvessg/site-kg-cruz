// Troca o título que aparece na aba do navegador.
// No React, funções que começam com "use" se chamam "hooks".
import { useEffect } from 'react';

export function useTituloDaPagina(titulo) {
  useEffect(() => {
    document.title = titulo;
  }, [titulo]);
}
