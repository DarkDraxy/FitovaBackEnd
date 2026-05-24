import { AuthContext } from '../../src/auth/auth.context';

describe('AuthContext', () => {
  it('delegates login to the configured strategy', async () => {
    const context = new AuthContext();
    const strategy = {
      login: jest.fn().mockResolvedValue({
        userId: 'user-1',
        role: 'usuario',
      }),
    };

    context.setStrategy(strategy);
    const result = await context.execute({ email: 'a@b.com', password: 'secret' });

    expect(strategy.login).toHaveBeenCalledWith({
      email: 'a@b.com',
      password: 'secret',
    });
    expect(result.userId).toBe('user-1');
  });

  it('throws when no strategy is configured', async () => {
    const context = new AuthContext();
    await expect(context.execute({ email: 'a@b.com' })).rejects.toThrow(
      'No se ha configurado una estrategia de autenticación',
    );
  });
});
