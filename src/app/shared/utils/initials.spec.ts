import { getInitials } from './initials';

describe('getInitials', () => {
  it('devuelve las iniciales de las dos primeras palabras', () => {
    expect(getInitials('tarjeta de crédito')).toBe('TD');
  });

  it('devuelve texto vacío si el nombre está vacío', () => {
    expect(getInitials('   ')).toBe('');
  });
});